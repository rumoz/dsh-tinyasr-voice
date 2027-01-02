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
const russianPack = catalog.packs.find(item => item.id === 'en-ru-uk');
const englishPack = catalog.packs.find(item => item.id === 'en');

assert.equal(catalog.packs.length, 38, 'catalog must list the 38 current upstream language packs');
const uniqueTags = new Set(catalog.packs.flatMap(item => item.languages.map(code => code.toLowerCase())));
assert.equal(uniqueTags.size, 97, 'catalog must expose all 97 unique upstream language tags');
assert.ok(russianPack, 'en-ru-uk pack must exist');
assert.ok(englishPack, 'dedicated English pack must exist');
assert.deepEqual(russianPack.languages, ['ru', 'uk'], 'English must move to its dedicated v11 pack');
assert.deepEqual(englishPack.languages, ['en-US', 'en-CA', 'en-GB', 'en-AU']);

for (const needed of [russianPack, englishPack]) {
  if (!packInstalled(catalog, needed, dataDir)) {
    console.log(`Downloading ${needed.id} test pack into`, dataDir);
    await downloadPack(catalog, needed, { dataDir });
  }
}

let currentLanguage = 'ru';
const ctx = { speechToText: { config: { language: { get: () => currentLanguage } } } };
const engine = new TinyASREngine({ packageDir: root, idleTimeoutMs: 100 });
const runtime = new PackRuntime({ ctx, config: { dataDir, autoDownload: false }, catalog, engine });
const signal = new AbortController().signal;

try {
  assert.equal(runtime.snapshot().phase, 'standby');
  assert.ok(runtime.languages.includes('auto') && runtime.languages.includes('ru') && runtime.languages.includes('uk'));
  assert.ok(runtime.languages.includes('en-US') && runtime.languages.includes('ja-Hira'));
  assert.equal(runtime.desiredPack().id, 'en-ru-uk');
  assert.equal(packFilePath(catalog, russianPack, dataDir), join(dataDir, 'en-ru-uk.tzf.gz'));

  const [russian, english] = await Promise.all([
    runtime.transcribe({ audio: ru, language: 'auto' }, signal),
    runtime.transcribe({ audio: en, language: 'en' }, signal),
  ]);
  assert.equal(russian.text, 'Создай файл отчёт и добавь в него результаты тестирования.');
  assert.ok(english.text.toLowerCase().includes('create a file called'));
  assert.ok(english.text.toLowerCase().includes('test results'));
  assert.ok(russian.inferenceSeconds > 0 && russian.audioSeconds > 3);
  console.log('PASS auto RU:', russian.text);
  console.log('PASS explicit EN (legacy alias en -> en-US):', english.text);
  assert.equal(engine.workerPackId, 'en');

  assert.equal(runtime.desiredPack().id, 'en-ru-uk');
  currentLanguage = 'en-US';
  assert.equal(runtime.desiredPack().id, 'en');
  const autoEnglish = await runtime.transcribe({ audio: en, language: 'auto' }, signal);
  assert.ok(autoEnglish.text.toLowerCase().includes('create a file called'));
  assert.ok(autoEnglish.text.toLowerCase().includes('test results'));
  console.log('PASS auto EN:', autoEnglish.text);

  currentLanguage = 'ru';
  const shortRussian = await runtime.transcribe({ audio: shortRu, language: 'auto' }, signal);
  assert.equal(shortRussian.text, 'Привет!');
  currentLanguage = 'en';
  assert.equal(runtime.desiredPack().id, 'en');
  const shortEnglish = await runtime.transcribe({ audio: shortEn, language: 'auto' }, signal);
  assert.equal(shortEnglish.text, 'Hello.');
  console.log('PASS short RU:', shortRussian.text, '(audio', shortRussian.audioSeconds.toFixed(2), 's)');
  console.log('PASS short EN:', shortEnglish.text, '(audio', shortEnglish.audioSeconds.toFixed(2), 's)');

  assert.equal(engine.workerPackId, 'en');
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
