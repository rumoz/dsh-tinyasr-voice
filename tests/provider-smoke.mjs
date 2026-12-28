#!/usr/bin/env node
/** Reproducible provider checks using synthetic Russian and English speech fixtures. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TinyASREngine } from '../lib/index.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ru = new Uint8Array(readFileSync(join(root, 'tests/fixtures/ru.wav')));
const en = new Uint8Array(readFileSync(join(root, 'tests/fixtures/en.wav')));
const shortRu = new Uint8Array(readFileSync(join(root, 'tests/fixtures/short_ru.wav')));
const shortEn = new Uint8Array(readFileSync(join(root, 'tests/fixtures/short_en.wav')));
const engine = new TinyASREngine({ packageDir: root, idleTimeoutMs: 100 });
const signal = new AbortController().signal;

try {
  const [russian, english] = await Promise.all([
    engine.transcribe({ audio: ru, language: 'auto' }, signal),
    engine.transcribe({ audio: en, language: 'auto' }, signal),
  ]);
  assert.equal(russian.text, 'Создай файл отчёт и добавь в него результаты тестирования.');
  assert.ok(english.text.toLowerCase().includes('create a file called'));
  assert.ok(english.text.toLowerCase().includes('test results'));
  assert.ok(russian.inferenceSeconds > 0 && russian.audioSeconds > 3);
  console.log('PASS auto RU:', russian.text);
  console.log('PASS auto EN:', english.text);

  const [shortRussian, shortEnglish] = await Promise.all([
    engine.transcribe({ audio: shortRu, language: 'auto' }, signal),
    engine.transcribe({ audio: shortEn, language: 'auto' }, signal),
  ]);
  assert.equal(shortRussian.text, 'Привет!');
  assert.equal(shortEnglish.text, 'Hello!');
  console.log('PASS short RU:', shortRussian.text, '(audio', shortRussian.audioSeconds.toFixed(2), 's)');
  console.log('PASS short EN:', shortEnglish.text, '(audio', shortEnglish.audioSeconds.toFixed(2), 's)');

  await new Promise(resolveDelay => setTimeout(resolveDelay, 300));
  assert.equal(engine.worker, undefined, 'idle worker must release resources');
  console.log('PASS idle worker release');

  const abort = new AbortController();
  const reason = new Error('smoke-test cancellation');
  const pending = engine.transcribe({ audio: ru, language: 'ru' }, abort.signal);
  setTimeout(() => abort.abort(reason), 20);
  await assert.rejects(pending, error => error === reason);
  assert.equal(engine.worker, undefined, 'cancelled worker must be terminated');
  console.log('PASS cancellation and worker termination');
} finally {
  await engine.dispose();
}
console.log('All TinyASR provider smoke tests passed.');
