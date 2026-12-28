#!/usr/bin/env node
/** Reproducible provider/pack-manager checks using synthetic Russian and English speech fixtures. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PackRuntime, TinyASREngine } from '../lib/index.js';
import {
  defaultPackDataDir,
  downloadPack,
  loadPackCatalog,
  packFilePath,
  packInstalled,
} from '../lib/packs.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ru = new Uint8Array(readFileSync(join(root, 'tests/fixtures/ru.wav')));
const en = new Uint8Array(readFileSync(join(root, 'tests/fixtures/en.wav')));
const shortRu = new Uint8Array(readFileSync(join(root, 'tests/fixtures/short_ru.wav')));
const shortEn = new Uint8Array(readFileSync(join(root, 'tests/fixtures/short_en.wav')));
const catalog = loadPackCatalog(root);
const dataDir = defaultPackDataDir();
const pack = catalog.packs.find(item => item.id === 'en-ru-uk');

assert.equal(catalog.packs.length, 37, 'catalog must list the 37 current upstream language packs');
assert.ok(catalog.packs.flatMap(item => item.languages).length >= 94, 'all upstream language variants must be exposed');

if (!packInstalled(catalog, pack, dataDir)) {
  console.log('Downloading en-ru-uk test pack into', dataDir);
  await downloadPack(catalog, pack, { dataDir });
}

let currentLanguage = 'auto';
const ctx = { speechToText: { config: { language: { get: () => currentLanguage } } } };
const engine = new TinyASREngine({ packageDir: root, idleTimeoutMs: 100 });
const runtime = new PackRuntime({ ctx, config: { dataDir, autoDownload: false }, catalog, engine });
const signal = new AbortController().signal;

try {
  assert.equal(runtime.snapshot().phase, 'standby');
  assert.ok(runtime.languages.includes('auto') && runtime.languages.includes('uk') && runtime.languages.includes('ja-Hira'));
  assert.equal(packFilePath(catalog, pack, dataDir), join(dataDir, 'en-ru-uk.tzf.gz'));

  const [russian, english] = await Promise.all([
    runtime.transcribe({ audio: ru, language: 'auto' }, signal),
    runtime.transcribe({ audio: en, language: 'auto' }, signal),
  ]);
  assert.equal(russian.text, 'Создай файл отчёт и добавь в него результаты тестирования.');
  assert.ok(english.text.toLowerCase().includes('create a file called'));
  assert.ok(english.text.toLowerCase().includes('test results'));
  assert.ok(russian.inferenceSeconds > 0 && russian.audioSeconds > 3);
  console.log('PASS auto RU:', russian.text);
  console.log('PASS auto EN:', english.text);

  const [shortRussian, shortEnglish] = await Promise.all([
    runtime.transcribe({ audio: shortRu, language: 'auto' }, signal),
    runtime.transcribe({ audio: shortEn, language: 'auto' }, signal),
  ]);
  assert.equal(shortRussian.text, 'Привет!');
  assert.equal(shortEnglish.text, 'Hello!');
  console.log('PASS short RU:', shortRussian.text, '(audio', shortRussian.audioSeconds.toFixed(2), 's)');
  console.log('PASS short EN:', shortEnglish.text, '(audio', shortEnglish.audioSeconds.toFixed(2), 's)');

  assert.equal(engine.workerPackId, 'en-ru-uk');
  await new Promise(resolveDelay => setTimeout(resolveDelay, 300));
  assert.equal(engine.worker, undefined, 'idle worker must release resources');
  console.log('PASS idle worker release');

  // Selecting an uninstalled pack's language makes readiness unprepared without downloading it implicitly.
  const missingPack = catalog.packs.find(item => !packInstalled(catalog, item, dataDir));
  assert.ok(missingPack, 'test cache unexpectedly contains every language pack');
  currentLanguage = missingPack.languages[0];
  assert.equal(runtime.snapshot().phase, 'unprepared');
  assert.equal(runtime.desiredPack().id, missingPack.id);
  assert.throws(() => runtime.prepare({ downloadSource: 'https://invalid.example' }), /источник загрузки недоступен/);
  currentLanguage = 'auto';
  assert.equal(runtime.snapshot().phase, 'standby');
  console.log(`PASS pack routing and unprepared readiness (${missingPack.languages[0]} -> ${missingPack.id})`);

  const abort = new AbortController();
  const reason = new Error('smoke-test cancellation');
  const pending = runtime.transcribe({ audio: ru, language: 'ru' }, abort.signal);
  setTimeout(() => abort.abort(reason), 20);
  await assert.rejects(pending, error => error === reason);
  assert.equal(engine.worker, undefined, 'cancelled worker must be terminated');
  console.log('PASS cancellation and worker termination');
} finally {
  await runtime.dispose();
  await engine.dispose();
}
console.log('All TinyASR provider smoke tests passed.');
