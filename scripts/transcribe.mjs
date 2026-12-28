#!/usr/bin/env node
/**
 * Diagnostic entry point: transcribe one canonical 16 kHz mono PCM16 WAV with the
 * same TinyASR WebAssembly worker and language-pack cache used by the DSH provider.
 *
 * Usage: node scripts/transcribe.mjs <audio.wav> [auto|language] [pack-id]
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Worker } from 'node:worker_threads';
import {
  defaultPackDataDir,
  downloadPack,
  languageBase,
  loadPackCatalog,
  packFilePath,
  packInstalled,
} from '../lib/packs.js';

const packageDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const [file, rawLanguage = 'auto', rawPack] = process.argv.slice(2);
if (!file) {
  console.error('Usage: node scripts/transcribe.mjs <audio.wav> [auto|language] [pack-id]');
  process.exit(2);
}
const catalog = loadPackCatalog(packageDir);
const language = rawLanguage === 'auto' ? 'auto' : catalog.packs.flatMap(p => p.languages).find(c => c.toLowerCase() === rawLanguage.toLowerCase());
if (rawLanguage !== 'auto' && !language) {
  console.error(`Unknown TinyASR language: ${rawLanguage}`);
  process.exit(2);
}
let pack;
if (rawPack) pack = catalog.packs.find(p => p.id === rawPack);
else if (language) pack = catalog.packs.find(p => p.languages.includes(language));
else pack = catalog.packs.find(p => p.id === 'en-ru-uk');
if (!pack) {
  console.error(`Unknown TinyASR language pack: ${rawPack}`);
  process.exit(2);
}
if (language && language !== 'auto' && !pack.languages.includes(language)) {
  console.error(`Language ${language} is not part of pack ${pack.id}`);
  process.exit(2);
}
const dataDir = defaultPackDataDir();
if (!packInstalled(catalog, pack, dataDir)) {
  console.error(`Downloading language pack ${pack.file} (${(pack.size / 1_000_000).toFixed(1)} MB)…`);
  let lastProgress = 0;
  await downloadPack(catalog, pack, {
    dataDir,
    onProgress: (done, total) => {
      const now = Date.now();
      if (now - lastProgress < 150 && done < total) return;
      lastProgress = now;
      process.stderr.write(`\r${(done / 1_000_000).toFixed(1)} / ${(total / 1_000_000).toFixed(1)} MB`);
    },
  });
  console.error('\nLanguage pack verified.');
}
const audio = readFileSync(resolve(process.cwd(), file));
const worker = new Worker(new URL('../lib/worker.js', import.meta.url), {
  workerData: {
    packageDir,
    packPath: packFilePath(catalog, pack, dataDir),
    packId: pack.id,
    languages: pack.languages,
    candidates: [...new Set(pack.languages.map(languageBase))].join(','),
  },
  stdout: true,
  stderr: true,
});
worker.stdout.pipe(process.stderr);
worker.stderr.pipe(process.stderr);
const timer = setTimeout(() => {
  console.error('TinyASR transcription timed out');
  void worker.terminate();
  process.exitCode = 1;
}, 120_000);
let settled = false;

worker.on('message', message => {
  if (message.type === 'boot') {
    const copy = new Uint8Array(audio);
    worker.postMessage({ type: 'transcribe', id: 1, audio: copy, language: language ?? 'auto' }, [copy.buffer]);
    return;
  }
  if (message.type === 'result') {
    clearTimeout(timer);
    settled = true;
    const { type, id, ...result } = message;
    console.log(JSON.stringify({ ...result, pack: pack.id }, null, 2));
    void worker.terminate();
  } else if (message.type === 'error') {
    clearTimeout(timer);
    settled = true;
    console.error(`TinyASR error: ${message.message}`);
    process.exitCode = 1;
    void worker.terminate();
  }
});
worker.on('error', error => {
  clearTimeout(timer);
  console.error(error);
  process.exitCode = 1;
});
worker.on('exit', code => {
  clearTimeout(timer);
  if (!settled && code !== 0 && process.exitCode === undefined) process.exitCode = code;
});
