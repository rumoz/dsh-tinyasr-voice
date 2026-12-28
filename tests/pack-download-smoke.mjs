#!/usr/bin/env node
/** Verify on-demand pack download, SHA-256 checks, origin fallback and cache reuse with local HTTP servers. */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { downloadPack, packInstalled } from '../lib/packs.js';

const bytes = Buffer.from('tinyasr-pack-fixture\n');
const digest = createHash('sha256').update(bytes).digest('hex');
const requests = [];

function serve(status, body) {
  return createServer((request, response) => {
    requests.push(`${status}:${request.url}`);
    response.writeHead(status, { 'content-length': body.length, 'content-type': 'application/octet-stream' });
    response.end(body);
  });
}

const bad = serve(503, Buffer.from('unavailable'));
const good = serve(200, bytes);
await new Promise(resolve => bad.listen(0, '127.0.0.1', resolve));
await new Promise(resolve => good.listen(0, '127.0.0.1', resolve));
const badOrigin = `http://127.0.0.1:${bad.address().port}`;
const goodOrigin = `http://127.0.0.1:${good.address().port}`;
const dataDir = await mkdtemp(join(tmpdir(), 'tinyasr-pack-test-'));
const pack = { id: 'fixture', file: 'fixture.tzf.gz', name: 'Fixture', languages: ['xx'], size: bytes.length, sha256: digest };
const catalog = { schema: 1, source: { revision: 'test', path: 'models' }, origins: [badOrigin, goodOrigin], packs: [pack] };

try {
  const progress = [];
  const installed = await downloadPack(catalog, pack, {
    dataDir,
    onProgress: (done, total) => progress.push([done, total]),
  });
  assert.equal(installed, join(dataDir, 'fixture.tzf.gz'));
  assert.deepEqual(await readFile(installed), bytes);
  assert.equal(await readFile(`${installed}.sha256`, 'utf8'), `${digest}\n`);
  assert.equal(packInstalled(catalog, pack, dataDir), true);
  assert.ok(progress.some(([done, total]) => done === bytes.length && total === bytes.length));
  assert.equal(requests.filter(value => value.startsWith('503:')).length, 1, 'first origin should fail over');
  assert.equal(requests.filter(value => value.startsWith('200:')).length, 1, 'second origin should serve the pack');
  console.log('PASS download, progress, SHA-256 marker and origin fallback');

  const before = requests.length;
  const cached = await downloadPack(catalog, pack, { dataDir });
  assert.equal(cached, installed);
  assert.equal(requests.length, before, 'verified cached pack must not hit the network again');
  console.log('PASS verified cache reuse');

  const corruptCatalog = {
    ...catalog,
    origins: [goodOrigin],
    packs: [{ ...pack, id: 'corrupt', file: 'corrupt.tzf.gz', sha256: '0'.repeat(64) }],
  };
  await assert.rejects(downloadPack(corruptCatalog, corruptCatalog.packs[0], { dataDir }), /SHA-256 mismatch/);
  assert.equal(packInstalled(corruptCatalog, corruptCatalog.packs[0], dataDir), false);
  console.log('PASS corrupted pack rejection');

  const abort = new AbortController();
  abort.abort(new Error('test abort'));
  await assert.rejects(downloadPack(corruptCatalog, corruptCatalog.packs[0], { dataDir, signal: abort.signal }));
  console.log('PASS pre-aborted download rejection');
} finally {
  await new Promise(resolve => bad.close(resolve));
  await new Promise(resolve => good.close(resolve));
  await rm(dataDir, { recursive: true, force: true });
}
console.log('All TinyASR pack-download smoke tests passed.');
