#!/usr/bin/env node
/** Validate the pinned pack catalog, generated Discover editions and repository index. */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPackCatalog } from '../lib/packs.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const catalog = loadPackCatalog(root);
if (catalog.packs.length !== 38) throw new Error(`Expected 38 current upstream language packs, got ${catalog.packs.length}`);

const expectedIds = catalog.packs.map(pack => pack.id).sort();
const actualIds = readdirSync(join(root, 'packs')).sort();
if (JSON.stringify(expectedIds) !== JSON.stringify(actualIds)) throw new Error('packs/ does not match packs.json');
for (const pack of catalog.packs) {
  const dir = join(root, 'packs', pack.id);
  const manifest = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
  if (manifest.name !== `dsh-tinyasr-voice-${pack.id}`) throw new Error(`${pack.id}: wrong package name`);
  if (manifest.version !== pkg.version) throw new Error(`${pack.id}: version ${manifest.version} differs from ${pkg.version}`);
  if (manifest.dependencies !== undefined) throw new Error(`${pack.id}: edition must be self-contained without runtime dependencies`);
  if (manifest.dsh?.bundle?.patch !== './cordis.patch.yml') throw new Error(`${pack.id}: missing bundle patch`);
  if (manifest.dsh?.client === undefined) throw new Error(`${pack.id}: missing client contribution metadata`);
  const patch = readFileSync(join(dir, 'cordis.patch.yml'), 'utf8');
  if (!patch.includes(`name: '${manifest.name}'`) || !patch.includes(`defaultPack: '${pack.id}'`) || !patch.includes('autoDownload: true')) {
    throw new Error(`${pack.id}: patch does not preselect the pack for automatic download`);
  }
  for (const file of ['lib/index.js', 'lib/packs.js', 'lib/worker.js', 'lib/voice-ui.client.js', 'src/index.js', 'packs.json', 'models/silero_vad.onnx.gz', 'runtime/tinyasr-relaxed.wasm']) {
    if (!existsSync(join(dir, file))) throw new Error(`${pack.id}: missing ${file}`);
  }
  const client = readFileSync(join(dir, 'lib/voice-ui.client.js'), 'utf8');
  if (!client.includes(`id:\`${manifest.name}\``) || !client.includes(`openBundle(\`${manifest.name}\`)`)) {
    throw new Error(`${pack.id}: client module id/settings key do not match the edition package`);
  }
  for (const locale of ['en', 'ru', 'zh', 'ja', 'es', 'fr', 'de', 'pt']) {
    const meta = JSON.parse(readFileSync(join(dir, 'locale', `${locale}.json`), 'utf8')).meta;
    if (!meta.title || !meta.description || meta.detail !== 'docs/DETAIL.md') {
      throw new Error(`${pack.id}: incomplete locale ${locale}`);
    }
  }
  if (!existsSync(join(dir, 'docs', 'preview.webp'))) throw new Error(`${pack.id}: missing preview`);
}

const sharedModels = readdirSync(join(root, 'models')).filter(name => name.endsWith('.tzf.gz'));
if (sharedModels.length !== 0) throw new Error(`Language packs must not be committed in models/: ${sharedModels.join(', ')}`);

const index = JSON.parse(readFileSync(join(root, 'index.json'), 'utf8'));
if (index.plugins.length !== 38) throw new Error(`Expected 38 Discover editions, got ${index.plugins.length}`);
const names = new Set();
for (const plugin of index.plugins) {
  if (names.has(plugin.name)) throw new Error(`Duplicate index plugin ${plugin.name}`);
  names.add(plugin.name);
  const packId = plugin.name.replace(/^dsh-tinyasr-voice-/, '');
  if (!expectedIds.includes(packId)) throw new Error(`Unknown language-pack entry ${plugin.name}`);
  const version = plugin.versions[0];
  if (version.source.path !== `packs/${packId}`) throw new Error(`${plugin.name}: wrong source path`);
  if (!/^[0-9a-f]{40}$/.test(version.source.commit)) throw new Error(`${plugin.name}: source commit is not pinned`);
  if (version.version !== pkg.version || version.engines.dsh !== pkg.engines.dsh) throw new Error(`${plugin.name}: version/engines mismatch`);
}
if (statSync(join(root, 'index.json')).size === 0) throw new Error('index.json is empty');
console.log(`PASS pack catalog: ${catalog.packs.length} packs, ${catalog.packs.reduce((n, p) => n + p.languages.length, 0)} language tags, ${index.plugins.length} Discover editions`);
