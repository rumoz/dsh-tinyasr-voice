#!/usr/bin/env node
/**
 * Diagnostic entry point: transcribe one canonical 16 kHz mono PCM16 WAV with the
 * same TinyASR WebAssembly worker used by the DSH provider.
 *
 * Usage: node scripts/transcribe.mjs <audio.wav> [auto|ru|en]
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Worker } from 'node:worker_threads';

const packageDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const [file, language = 'auto'] = process.argv.slice(2);
if (!file) {
  console.error('Usage: node scripts/transcribe.mjs <audio.wav> [auto|ru|en]');
  process.exit(2);
}
const audio = readFileSync(resolve(process.cwd(), file));
const worker = new Worker(new URL('../lib/worker.js', import.meta.url), {
  workerData: { packageDir },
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
    worker.postMessage({ type: 'transcribe', id: 1, audio: copy, language }, [copy.buffer]);
    return;
  }
  if (message.type === 'result') {
    clearTimeout(timer);
    settled = true;
    const { type, id, ...result } = message;
    console.log(JSON.stringify(result, null, 2));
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
