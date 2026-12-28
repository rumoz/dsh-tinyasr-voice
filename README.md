# dsh-tinyasr-voice

**Free, fast and accurate local speech recognition for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), powered by the [75-language TinyASR library](https://github.com/dkaraush/tinyasr). This bundle recognizes Russian and English; the interface and documentation are available in 8 DSH languages.**

[![CI](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml/badge.svg)](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/rumoz/dsh-tinyasr-voice)](https://github.com/rumoz/dsh-tinyasr-voice/releases)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or-later-blue.svg)](LICENSE)
[![DSH 0.4.0-rc.1](https://img.shields.io/badge/DSH-0.4.0--rc.1-6f7cf6.svg)](#compatibility)

English | [Русский](README.ru.md) | [中文](README.zh.md) | [日本語](README.ja.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt.md)

![TinyASR Voice Input preview: dictated text and highlighted microphone beside Send in the DeepSeek Harness composer](docs/preview.webp)

`dsh-tinyasr-voice` is a free, open-source plugin that adds a microphone button to the DSH message composer. Dictate a task in Russian or English, press Stop, review the editable transcript in the draft, and send it yourself. Audio is processed on your computer and never sent to a cloud service.

> Community plugin. Not affiliated with or endorsed by DeepSeek or Telegram Messenger.

## Why TinyASR voice input?

- **Built on a serious multilingual engine.** Upstream TinyASR covers **75 languages and script variants** across **38 compact INT4 language packs** (~30–38 MiB each), with a zero-dependency Rust/WASM runtime and competitive accuracy. This DSH bundle ships one pack — `en-ru-uk` — and exposes Russian and English recognition today.
- **Free and open source.** The plugin is licensed under GPL-3.0-or-later. No account, API key, subscription or per-minute cloud fee is required.
- **Fast on-device recognition.** Upstream reports up to ~155× realtime on Apple Silicon M5 Pro (4 threads) and ~65× with single-threaded WebAssembly in full-context mode. Measured locally on an Apple M1 Pro, loading the bundled models takes about 0.4 seconds, a 3.5-second phrase is then transcribed in about 0.7 seconds, and a 125-second recording in about 7.5 seconds.
- **Clear, accurate text.** TinyASR adds punctuation and capitalization through `tinypar`. The upstream model card reports WER of 5.1% on FLEURS Russian, 7.6% on Common Voice 17 Russian, 7.8% on FLEURS English and 13.5% on Common Voice 17 English. Our reproducible smoke fixtures are transcribed with exact wording.
- **Choose the speech language.** Recognition supports **Russian and English**, either automatically (`auto`) or explicitly (`ru` / `en`) in the plugin card. The bundled `en-ru-uk` model also contains Ukrainian weights, but this plugin deliberately exposes only Russian and English for recognition.
- **Interface and documentation in 8 languages.** The plugin card and UI follow DSH's language selection and are localized in English, Russian, Simplified Chinese, Japanese, Spanish, French, German and Portuguese. Use the language switcher above to open the corresponding README.
- **Private by design.** Audio is processed locally on the machine running DSH and is never uploaded to a cloud service.

## TinyASR upstream vs this plugin

The comparison below is based on the [upstream TinyASR README](https://github.com/dkaraush/tinyasr#readme) and the code in this repository. It makes the scope of this DSH bundle explicit.

| Capability | TinyASR upstream | This DSH plugin |
|---|---|---|
| Speech recognition languages | **75 languages and script variants** in 38 INT4 packs (~30–38 MiB each) | **Russian and English** via the bundled `en-ru-uk` pack. Ukrainian weights are present in that pack but are not exposed; the other 37 packs are not bundled or downloaded. |
| Language identification | `tinylid`: 78 spoken languages, filtered by Silero VAD | `tinylid` selects between Russian and English (plus a short-clip probability fallback). |
| Recognition mode | Live streaming with partial text, end-of-turn detection and a full-context second pass | Records in the browser, then transcribes the complete recording after Stop with the full-context pass. Timer and auto-stop: 1, 2, 3, 5 or 10 minutes. |
| Output | Punctuation, capitalization, word timestamps, paragraph splitting | Punctuation, capitalization and paragraph splitting via `tinypar`; word timestamps are not shown in the DSH UI. |
| Voice activity detection | Built-in Silero VAD | Silero VAD is used by TinyASR and `tinylid`. |
| Speed | Upstream benchmarks: ~155× realtime on Apple M5 Pro (4 threads), ~65× single-threaded WASM | Measured on Apple M1 Pro: ~0.4 s model load, ~0.7 s for a 3.5-second phrase, ~7.5 s for a 125-second recording. |
| Runtime | Rust library with C API, native multi-threading, WebAssembly SIMD and relaxed SIMD | Official single-thread WebAssembly build in a Node.js worker; no Python, Rust or compiler is needed at install time. |
| License and cost | GPL-3.0-or-later, free and open source | GPL-3.0-or-later; no account, API key, subscription or per-minute cloud fee. |

**What this means:** TinyASR as a project is multilingual, but this bundle currently includes only `en-ru-uk` and deliberately exposes only Russian and English. Adding more TinyASR language packs is the natural next step for this plugin; the table keeps the current scope explicit.

## Compatibility

| Component | Supported |
|---|---|
| **Speech recognition** | **Russian and English** (`auto`, `ru`, `en`); bundled TinyASR `en-ru-uk` model. Upstream TinyASR supports 75 languages through additional packs. |
| **Interface and documentation** | **8 DSH languages:** English, Russian, Simplified Chinese, Japanese, Spanish, French, German, Portuguese |
| **DeepSeek Harness** | **0.4.0-rc.1** — built and tested against this exact version |
| Declared range | `engines.dsh: ^0.4.0-rc.1` (DSH checks it on installation) |
| Older DSH releases | Not supported: they lack the experimental speech service and voice UI used by this bundle |
| Future DSH 0.5+ | Not declared; the bundle wires experimental 0.4.0-rc.1 client packages and may need an update |
| Node.js | `>=22`; tested on Node `24.22.1` |
| Host platforms | macOS (tested on Apple Silicon); Node.js worker and WebAssembly are platform-independent |

The installed plugin card shows **TinyASR voice input** / **Голосовой ввод TinyASR**. If DSH rejects the bundle for incompatibility, do not bypass the check: the experimental client API is version-sensitive.

## Installation

The repository is both a DSH bundle and a plugin-market index (`index.json` at the repository root).

### Option A — Install from the DSH Discover tab (recommended)

1. Open **Plugins** in the DSH sidebar.
2. Under **Experimental plugins**, enable **Custom plugin indexes**.
3. Open **Discover → Add index source** and enter:

   ```text
   git+https://github.com/rumoz/dsh-tinyasr-voice.git
   ```

   DSH reads `index.json` from the default branch.
4. Select **TinyASR voice input** and click **Install**. The confirmation shows the pinned Git commit; confirm it.

DSH checks `engines.dsh` before installing. The Git package includes the model files, so there is no separate model-download step.

### Option B — Add the bundle manually

Clone the repository (or extract the release tarball) and select its root directory in **Plugins → Add plugin**:

```bash
git clone https://github.com/rumoz/dsh-tinyasr-voice.git
```

The root directory is the bundle: `cordis.patch.yml`, `lib/`, `models/`, `runtime/` and `locale/` are all inside it. No Python, Rust or compiler is required. The installation is about 41 MiB, mostly the bundled TinyASR models.

The latest packaged archive is attached to [GitHub Releases](https://github.com/rumoz/dsh-tinyasr-voice/releases). Verify it with the published `SHA256SUMS.txt`.

## How to use

1. Click the **microphone** between the model selector and Send. On first use, allow microphone access in macOS and DSH.
2. Speak Russian or English. The spoken language is detected automatically by `tinylid` (with a raw-audio probability fallback for very short clips); clips shorter than 1.8 seconds are padded with silence so one-word commands are recognized. Mixed Russian-English speech is recognized in the dominant language.
3. While recording, a waveform and a live timer such as `0:05 / 10:00` are shown. In the last 30 seconds the timer turns into a warning, **“Auto-stop in 0:30”** / **“Автостоп через 0:30”**, updated every second.
4. Click the square **Stop and transcribe** button to finish early. At the 10-minute limit the recording stops automatically and is transcribed: the transcript up to the limit is inserted into the draft, and the recording row keeps the notice **“Recording limit reached. The transcript up to the limit was inserted into the draft; record again to continue.”** (Russian translation is included). The cutoff is therefore visible in advance and never silent.
5. Use the cross or `Esc` to cancel and discard the audio. You can edit the inserted text before sending; DSH never submits it automatically. If the draft changes during recognition, the transcript is preserved and can be inserted at the cursor.

Silence or noise without speech reports **“No speech recognized”**. The first recognition after the worker starts loads the WebAssembly runtime and models (about 0.4 seconds on an Apple M1 Pro); then a 3.5-second phrase is transcribed in about 0.7 seconds. A 125-second recording was accepted and transcribed end to end in about 7.5 seconds.

### Settings

Open **Plugins → TinyASR voice input** to choose the recognition language (`auto`, Russian or English), the recording duration (`1`, `2`, `3`, `5` or `10` minutes), the input device with a live level preview, and to inspect the current provider status. Language and microphone are saved through DSH's speech settings into the active profile. The duration is saved in the current browser profile and applies to the next recording.

The default language is `auto`. To pin a language without the UI, set `language` on the `speech-to-text` row in `cordis.patch.yml` (values `auto`, `ru`, `en`) and reconnect/reload the row. When adding a profile override, include the complete config; a partial override replaces the whole `config` and drops required fields:

```yaml
- id: speech-to-text
  name: "@deepseek-ai/dsh-experimental-speech-to-text"
  config:
    defaultProvider: tinyasr-local
    autoOrder: [tinyasr-local]
    language: ru
```

### Recording duration

By default a recording may last **10 minutes**. Choose **Recording duration** in the plugin card: **1, 2, 3, 5 or 10 minutes**. No configuration files need editing for normal use. The choice is stored in the browser profile (`localStorage`, key `dsh.tinyasr-voice.maxDurationSeconds`), applies to the next recording, and immediately drives the visible timer, the auto-stop warning, the auto-stop cutoff and the allowed WAV size.

Deployers can change the maximum available duration by keeping these values in sync:

- `api-speech-to-text.config.maxDurationSeconds` — remote and UI timer limit (default `600`);
- `tinyasr-voice.config.maxDurationSeconds` — worker limit (default `600`);
- `api-speech-to-text.config.maxAudioBytes` — must be at least `maxDurationSeconds * 32000 + 44` (default `20971520`, 20 MiB).

The timer and warning read the Remote catalog automatically, and the worker reads its own configured limit. If the browser preference exceeds the configured maximum, the effective limit is clamped to the catalog maximum. Longer recordings stay in browser and Host memory and travel as one base64 request, so raise the hardware limit with care.

### Updating

Install the newer version from the same Discover source, or pull the repository/release and replace the local bundle. The compatibility range is checked again. Cached profiles are not modified by updates; the models live inside the installed package.

## Privacy and security

- Microphone capture, resampling to 16 kHz, and WAV encoding happen in the DSH client.
- The WAV recording is sent only to the local authenticated DSH Remote and the host-local `tinyasr-local` provider. The provider and worker (`src/index.js`, `src/worker.js`) make no network requests.
- Audio is not written to the DSH session log or any file; only text you choose to send becomes part of the conversation. Temporary audio stays in memory and the worker exits after five minutes of idle time, on plugin deactivation, or immediately when recognition is cancelled.
- The plugin runs trusted Host code inside DSH, as every DSH bundle does. Review the source in [src/](src/) or install from the commit pinned in the index.
- To report a vulnerability, follow [SECURITY.md](SECURITY.md); do not attach private audio or credentials to a public issue.

## Architecture and repository layout

The layout follows DSH package conventions: authored runtime files in `src/`, built package exports in `lib/`, tests and fixtures in `tests/`, localized display metadata in `locale/`, and a static plugin-market index at the repository root.

| Path | Purpose |
|---|---|
| [`src/index.js`](src/index.js) | Host provider `tinyasr-local` for `ctx.speechToText`: provider registration, queue, cancellation, idle release, configured duration. |
| [`src/worker.js`](src/worker.js) | Node.js `worker_threads` bridge to the TinyASR C/WebAssembly API: model loading, `tinylid_detect`/`tinylid_predict`, `tinyasr_file_*`, WAV validation, silence padding. |
| [`src/voice-ui.client.js`](src/voice-ui.client.js) | Modified MIT fork of DSH's `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.0-rc.1 client: timer, 30-second warning, auto-stop notice, recording-duration selector (1/2/3/5/10 min, persisted per browser profile), eight-language strings, settings keyed to this plugin. |
| [`lib/`](lib/) | Build output of `npm run build`; committed so Git/npm installations work without a build step. Package exports point here. |
| [`cordis.patch.yml`](cordis.patch.yml) | Registers the provider and wires the shipped `speech-to-text`, `api-speech-to-text` hosts plus this bundle's client. The stock `ui-voice-input` row is replaced by this plugin's timer-aware client. |
| [`models/`](models/) | Pinned TinyASR `en-ru-uk` INT4 pack, Silero VAD, `tinypar`, `tinylid` (gzip files, verified SHA-256). |
| [`runtime/`](runtime/) | Unmodified upstream TinyASR 10 WebAssembly builds (SIMD relaxed and SIMD fallback). |
| [`locale/*.json`](locale/) | Plugin Manager title and description in all eight DSH languages: `en`, `ru`, `zh`, `ja`, `es`, `fr`, `de`, `pt`. |
| [`docs/`](docs/) | Plugin preview image (`preview.webp`) and localized one-image detail documents referenced by `meta.detail`. |
| [`scripts/build.mjs`](scripts/build.mjs) | Copies `src/*` to `lib/*` and checks that the client module id matches the package name. |
| [`scripts/check-client.mjs`](scripts/check-client.mjs) | Static contract checks for the client fork markers and built artifact freshness. |
| [`scripts/check-localization.mjs`](scripts/check-localization.mjs) | Validates the eight locale files, eight README translations, language switchers and single-image detail documents. |
| [`scripts/verify-assets.mjs`](scripts/verify-assets.mjs) | Verifies SHA-256 of all model and WASM files. |
| [`scripts/transcribe.mjs`](scripts/transcribe.mjs) | CLI diagnostic using the same `lib/worker.js` as the provider. |
| [`tests/provider-smoke.mjs`](tests/provider-smoke.mjs) | Reproducible tests with synthetic RU/EN fixtures (long and short phrases), queueing, idle release and cancellation. |
| [`index.json`](index.json) | DSH plugin-market index format 1 for Discover; version pinned to a commit and `engines.dsh`. |
| [`.github/workflows/`](.github/workflows/) | CI on pushes/PRs and tag-driven release assets (`.tgz` + `SHA256SUMS.txt`). |

### Build and test

Requirements: Node.js 22 or newer and npm. No dependencies are needed at runtime; the models and WASM ships with the package.

```bash
npm ci
npm run build
npm run check
npm pack
```

`npm run check` runs the build, client fork contract checks, localization/preview checks, asset checksum verification and provider smoke tests. To diagnose a recording directly:

```bash
node scripts/transcribe.mjs /absolute/path/recording.wav auto
```

The input must be canonical 16 kHz mono PCM16 WAV. The tests verify: Russian and English auto-detection; short commands “Привет!” and “Hello!”; 125-second audio accepted and transcribed; queueing, cancellation, idle worker release and configured limit propagation.

## Limitations

- **TinyASR is ASR, not TTS.** Neither the model nor `dkaraush/tinyasr` can read text aloud. DSH has a separate **Read aloud** feature using DeepSeek TTS, unrelated to this plugin.
- **Not all upstream TinyASR languages are bundled.** The plugin ships only `en-ru-uk` and recognizes Russian and English; upstream supports 75 languages through 37 other packs. Adding them would require bundling or on-demand downloading and verification of those packs plus a wider language selector. Live partial streaming and word timestamps are also not surfaced in this DSH UI yet.
- A single recording uses the duration selected in the plugin card (**1, 2, 3, 5 or 10 minutes; default 10**). At the chosen limit the current recording stops with a prior warning and a post-stop notice; to continue, record another fragment and it will be inserted at the cursor. The server-side maximum is configurable as described above.
- Switching away from the DSH window or hiding the tab cancels an active recording without a message. Finish dictation before switching apps.
- Timer, warning, notice, settings and plugin-card strings are localized for all eight DSH UI languages: English, Russian, Simplified Chinese, Japanese, Spanish, French, German and Portuguese. These are interface languages; speech recognition itself is available for Russian and English only. Host error diagnostics from the TinyASR provider are written in Russian and appear under the localized failure prefix.
- The plugin uses experimental DSH 0.4.0-rc.1 packages and a compiled client fork. A DSH upgrade requires updating the fork and re-running the checks; `engines.dsh` deliberately prevents an unverified 0.5+ install.
- Do not enable the stock **Voice Input** bundle (`@deepseek-ai/dsh-experimental-voice-input-bundle`) together with this plugin: both register `speech-to-text` and `api-speech-to-text` rows. If Voice Input is enabled, disable it first.
- No official DeepSeek or Telegram support is implied. TinyASR and its models are GPL-3.0-or-later; the plugin is also GPL-3.0-or-later.

## License

The plugin and the TinyASR models/runtime are distributed under **GPL-3.0-or-later**. See [LICENSE](LICENSE) and [LICENSE.tinyasr](LICENSE.tinyasr). Silero VAD is MIT ([LICENSE.silero-vad](LICENSE.silero-vad)). The browser half is a modified fork of DSH's MIT-licensed voice-input client ([LICENSE.dsh-client-ui-voice-input](LICENSE.dsh-client-ui-voice-input)); the modifications are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Model source: [TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR), revision `7a22af6ecb5b28aab96afb92be6b528b079a4d7d`. Runtime source: [dkaraush/tinyasr](https://github.com/dkaraush/tinyasr), commit `39021c5372df3d311c9968583c60331e03ab097b`. Exact digests are in [`models/README.md`](models/README.md) and [`runtime/README.md`](runtime/README.md).

See [CHANGELOG.md](CHANGELOG.md) for release history, [CONTRIBUTING.md](CONTRIBUTING.md) for development workflow, and [SECURITY.md](SECURITY.md) for private vulnerability reporting.
