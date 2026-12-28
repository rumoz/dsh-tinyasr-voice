/**
 * Host half of the TinyASR voice-input bundle for DeepSeek Harness.
 *
 * Registers a host-local speech-to-text provider backed by the upstream TinyASR
 * WebAssembly runtime. The bundled UI (shipped with DSH) owns the microphone,
 * recording toolbar and insertion of the final transcript into the draft.
 *
 * Copyright (C) 2026 TinyASR voice-input bundle contributors.
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
import { existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Worker } from 'node:worker_threads';

export const name = 'tinyasr-voice';
export const inject = ['speechToText'];

// src/index.js and the built lib/index.js both sit one directory below the package root.
const PACKAGE_DIR = dirname(dirname(fileURLToPath(import.meta.url)));
const PROVIDER_ID = 'tinyasr-local';
const LANGUAGES = Object.freeze(['auto', 'ru', 'en']);
const REQUIRED_ASSETS = Object.freeze([
  'models/en-ru-uk.tzf.gz',
  'models/silero_vad.onnx.gz',
  'models/tinypar.tpar.gz',
  'models/tinylid.bin.gz',
  'runtime/tinyasr-relaxed.wasm',
  'runtime/tinyasr.wasm',
]);
const DEFAULT_IDLE_TIMEOUT_MS = 5 * 60 * 1000;
const DEFAULT_MAX_PENDING = 4;
const DEFAULT_MAX_DURATION_SECONDS = 600;

function assertAssets(root) {
  const missing = [];
  for (const relative of REQUIRED_ASSETS) {
    const path = join(root, relative);
    try {
      if (!existsSync(path) || statSync(path).size === 0) missing.push(relative);
    } catch {
      missing.push(relative);
    }
  }
  if (missing.length > 0) {
    throw new Error(`TinyASR: отсутствуют файлы модели или среды: ${missing.join(', ')}`);
  }
}

function cancellationError(signal, fallback) {
  return signal.reason instanceof Error ? signal.reason : new Error(fallback);
}

/**
 * Own one lazily started WebAssembly worker, one inference at a time, with
 * cancellation by worker termination (a synchronous WASM pass cannot be
 * interrupted cooperatively) and idle resource release.
 */
export class TinyASREngine {
  constructor(options) {
    this.packageDir = options.packageDir;
    this.idleTimeoutMs = options.idleTimeoutMs ?? DEFAULT_IDLE_TIMEOUT_MS;
    this.maxPending = options.maxPending ?? DEFAULT_MAX_PENDING;
    this.maxDurationSeconds = options.maxDurationSeconds ?? DEFAULT_MAX_DURATION_SECONDS;
    if (!Number.isFinite(this.maxDurationSeconds) || this.maxDurationSeconds <= 0) {
      throw new Error('TinyASR: maxDurationSeconds должен быть положительным числом');
    }
    this.logger = options.logger;
    this.lifetime = new AbortController();
    this.worker = undefined;
    this.pending = new Map();
    this.pendingCount = 0;
    this.sequence = 0;
    this.tail = Promise.resolve();
    this.idleTimer = undefined;
  }

  /** Admit one complete WAV recording. The caller keeps ownership of the original bytes. */
  transcribe(input, signal) {
    const combined = AbortSignal.any([signal, this.lifetime.signal]);
    combined.throwIfAborted();
    if (!LANGUAGES.includes(input.language)) throw new Error(`TinyASR: неподдерживаемый язык ${String(input.language)}`);
    const audio = Uint8Array.from(input.audio);
    const language = input.language;
    return this.enqueue(async () => await this.execute({ audio, language }, combined), combined);
  }

  enqueue(run, signal) {
    signal.throwIfAborted();
    if (this.pendingCount >= this.maxPending) throw new Error('TinyASR: очередь распознавания переполнена');
    this.pendingCount++;
    if (this.idleTimer !== undefined) {
      clearTimeout(this.idleTimer);
      this.idleTimer = undefined;
    }
    const job = this.tail.then(async () => {
      signal.throwIfAborted();
      return await run();
    });
    this.tail = job.then(() => undefined, () => undefined).finally(() => {
      this.pendingCount--;
      if (this.pendingCount === 0 && !this.lifetime.signal.aborted && this.idleTimeoutMs > 0) {
        this.idleTimer = setTimeout(() => {
          this.idleTimer = undefined;
          void this.stop().catch(error => this.logger?.warn?.('TinyASR idle cleanup failed', error));
        }, this.idleTimeoutMs);
      }
    });
    return job;
  }

  ensureWorker() {
    if (this.worker) return this.worker;
    this.lifetime.signal.throwIfAborted();
    const worker = new Worker(new URL('./worker.js', import.meta.url), {
      workerData: { packageDir: this.packageDir, maxDurationSeconds: this.maxDurationSeconds },
      name: 'tinyasr-voice',
    });
    this.worker = worker;
    worker.on('message', message => this.onMessage(worker, message));
    worker.on('error', error => this.onWorkerFailure(worker, error));
    worker.on('exit', code => {
      if (this.worker !== worker) return;
      this.onWorkerFailure(worker, new Error(`TinyASR: рабочий процесс завершился с кодом ${code}`));
    });
    return worker;
  }

  onMessage(worker, message) {
    if (!message || message.type !== 'result' && message.type !== 'error') return;
    const pending = this.pending.get(message.id);
    if (!pending || pending.worker !== worker) return;
    this.pending.delete(message.id);
    if (message.type === 'error') {
      pending.reject(new Error(message.message || 'TinyASR: ошибка распознавания'));
      return;
    }
    pending.resolve({
      text: message.text,
      audioSeconds: message.audioSeconds,
      inferenceSeconds: message.inferenceSeconds,
    });
  }

  onWorkerFailure(worker, error) {
    if (this.worker === worker) this.worker = undefined;
    for (const [id, pending] of this.pending) {
      if (pending.worker !== worker) continue;
      this.pending.delete(id);
      pending.reject(error);
    }
  }

  execute(input, signal) {
    const worker = this.ensureWorker();
    const id = ++this.sequence;
    return new Promise((resolve, reject) => {
      const entry = { worker, resolve: undefined, reject: undefined };
      const finishResolve = value => {
        if (this.pending.get(id) === entry) this.pending.delete(id);
        signal.removeEventListener('abort', onAbort);
        resolve(value);
      };
      const finishReject = error => {
        if (this.pending.get(id) === entry) this.pending.delete(id);
        signal.removeEventListener('abort', onAbort);
        reject(error);
      };
      const onAbort = () => {
        const reason = cancellationError(signal, 'TinyASR: распознавание отменено');
        if (this.pending.get(id) === entry) this.pending.delete(id);
        if (this.worker === worker) this.worker = undefined;
        signal.removeEventListener('abort', onAbort);
        void worker.terminate().catch(() => undefined).finally(() => reject(reason));
      };
      entry.resolve = finishResolve;
      entry.reject = finishReject;
      this.pending.set(id, entry);
      if (signal.aborted) {
        onAbort();
        return;
      }
      signal.addEventListener('abort', onAbort, { once: true });
      try {
        const audio = input.audio;
        worker.postMessage({ type: 'transcribe', id, audio, language: input.language }, [audio.buffer]);
      } catch (error) {
        finishReject(error);
      }
    });
  }

  async stop() {
    if (this.idleTimer !== undefined) {
      clearTimeout(this.idleTimer);
      this.idleTimer = undefined;
    }
    const worker = this.worker;
    if (!worker) return;
    this.worker = undefined;
    await worker.terminate();
  }

  async dispose() {
    if (!this.lifetime.signal.aborted) this.lifetime.abort(new Error('TinyASR: провайдер выгружен'));
    await this.tail;
    await this.stop();
  }
}

/**
 * Register the TinyASR provider with DSH's speech-to-text service.
 * @param ctx Host plugin context with the injected speechToText service.
 * @param config Optional providerId, idleTimeoutMs and maxPending overrides.
 */
export function apply(ctx, config = {}) {
  assertAssets(PACKAGE_DIR);
  const providerId = config.providerId || PROVIDER_ID;
  if (config.maxDurationSeconds !== undefined
    && (!Number.isFinite(config.maxDurationSeconds) || config.maxDurationSeconds <= 0)) {
    throw new Error('TinyASR: maxDurationSeconds должен быть положительным числом');
  }
  const engine = new TinyASREngine({
    packageDir: PACKAGE_DIR,
    idleTimeoutMs: config.idleTimeoutMs,
    maxPending: config.maxPending,
    maxDurationSeconds: config.maxDurationSeconds,
    logger: ctx.logger,
  });
  ctx.effect(() => {
    const unregister = ctx.speechToText.register({
      info: {
        id: providerId,
        name: 'TinyASR (RU/EN)',
        location: 'host-local',
        languages: LANGUAGES,
      },
      transcribe: async (input, signal) => await engine.transcribe(input, signal),
    });
    return async () => {
      const removing = unregister();
      await engine.dispose();
      await removing;
    };
  });
}
