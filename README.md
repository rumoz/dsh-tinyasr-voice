# dsh-tinyasr-voice

**Free, fast and accurate local speech recognition for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), powered by the [75-language TinyASR library](https://github.com/dkaraush/tinyasr). Choose a language pack before installation in Discover or add more packs in the plugin card; the interface and documentation are available in 8 DSH languages.**

[![CI](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml/badge.svg)](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/rumoz/dsh-tinyasr-voice)](https://github.com/rumoz/dsh-tinyasr-voice/releases)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or-later-blue.svg)](LICENSE)
[![DSH 0.4.1-alpha.2](https://img.shields.io/badge/DSH-0.4.1--alpha.2-6f7cf6.svg)](#compatibility)

English | [Русский](README.ru.md) | [中文](README.zh.md) | [日本語](README.ja.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt.md)

![TinyASR Voice Input preview: dictated text and highlighted microphone beside Send in the DeepSeek Harness composer](docs/preview.webp)

`dsh-tinyasr-voice` is a free, open-source plugin that adds a microphone button to the DSH message composer. **All 38 current TinyASR language packs — 75 languages and script variants — are supported.** Pick a language-pack edition in Discover before installing, or install any edition and add more packs later in the plugin card. Dictate in an installed language, press Stop, review the editable transcript in the draft, and send it yourself.

**A preselected pack never removes or disables languages.** It only decides which pack is downloaded first. Every language in that pack stays available and selectable in the plugin card. For example, `en-ru-uk` exposes Russian and Ukrainian, while English lives in its dedicated `en` pack; once the packs are cached, switching between languages needs no additional download. Any edition can add every other pack in the same way.

> Community plugin. Not affiliated with or endorsed by DeepSeek or Telegram Messenger.

## Why TinyASR voice input?

- **75 languages, one plugin.** Upstream TinyASR provides 38 current INT4 language packs (~30–38 MiB each) covering 75 languages and script variants. This DSH plugin offers every one of those packs: choose an edition before installation or switch languages and download additional packs in the plugin card.
- **Free and open source.** The plugin is licensed under GPL-3.0-or-later. No account, API key, subscription or per-minute cloud fee is required.
- **Fast on-device recognition.** Upstream reports up to ~155× realtime on Apple Silicon M5 Pro (4 threads) and ~65× with single-threaded WebAssembly in full-context mode. Measured locally on an Apple M1 Pro, loading a pack takes about 0.4 seconds, a 3.5-second phrase is then transcribed in about 0.7 seconds, and a 125-second recording in about 7.5 seconds.
- **Clear, accurate text.** TinyASR adds punctuation and capitalization through `tinypar`. The upstream model card reports WER of 5.1% on FLEURS Russian, 7.6% on Common Voice 17 Russian, 5.8% on FLEURS English and 9.9% on Common Voice 17 English; the upstream [benchmark](https://dkaraush.github.io/tinyasr/benchmark.html) covers every language pack.
- **Choose any supported language.** The plugin card lists all 75 languages and variants. Selecting a language whose pack is not cached yet shows **Download and prepare** in the provider card, with source selection (Hugging Face / HF-Mirror), measured progress and cancellation. Packs are SHA-256 verified, cached and reused.
- **Interface and documentation in 8 languages.** The plugin card and UI follow DSH's language selection and are localized in English, Russian, Simplified Chinese, Japanese, Spanish, French, German and Portuguese. Use the language switcher above to open the corresponding README.
- **Private by design.** Audio is processed locally on the machine running DSH and is never uploaded. Only model packs are downloaded, from the pinned Hugging Face revision, before recognition; after that the selected pack works offline.

## TinyASR upstream vs this plugin

The comparison is based on the [upstream TinyASR README](https://github.com/dkaraush/tinyasr#readme) and this repository. Upstream stores 39 `.tzf.gz` files; its current web client exposes 38 packs covering 75 languages and variants, which is the set this plugin supports.

| Capability | TinyASR upstream | This DSH plugin |
|---|---|---|
| Speech recognition languages | 38 current packs covering **75 languages and script variants** (39 `.tzf.gz` files in the repository, including the legacy `en-fa` pack not listed by the current web client) | **All 38 current packs** via 38 Discover editions and in-card downloads. Choose one pack before installation, then add any other packs by selecting a language in the plugin card. |
| Language identification | `tinylid`: 78 spoken languages, filtered by Silero VAD | `tinylid` chooses among the languages in the active pack, with a raw-audio probability fallback for very short clips. |
| Recognition mode | Live streaming with partial text, end-of-turn detection and a full-context second pass | Records in the browser, then transcribes the complete recording after Stop with the full-context pass. Timer and auto-stop: 1, 2, 3, 5 or 10 minutes. |
| Output | Punctuation, capitalization, word timestamps, paragraph splitting | Punctuation, capitalization and paragraph splitting via `tinypar`; word timestamps are not shown in the DSH UI. |
| Voice activity detection | Built-in Silero VAD | Silero VAD is bundled and used by TinyASR and `tinylid`. |
| Speed | Upstream benchmarks: ~155× realtime on Apple M5 Pro (4 threads), ~65× single-threaded WASM | Measured on Apple M1 Pro: ~0.4 s pack load, ~0.7 s for a 3.5-second phrase, ~7.5 s for a 125-second recording. |
| Runtime | Rust library with C API, native multi-threading, WebAssembly SIMD and relaxed SIMD | Official single-thread WebAssembly build in a Node.js worker; no Python, Rust or compiler is needed at install time. |
| Pack delivery | Language packs live in the repository / Hugging Face | 38 self-contained Discover editions carry the shared plugin code and assets; the selected `~30–38 MiB` pack is downloaded on activation or when chosen in the plugin card, SHA-256 verified and cached. |
| License and cost | Apache-2.0, free and open source | GPL-3.0-or-later; no account, API key, subscription or per-minute cloud fee. |

**Remaining differences:** this DSH integration does not yet surface TinyASR's live partial streaming, end-of-turn events or word timestamps, and it uses the single-threaded WebAssembly runtime rather than native multi-threading. Those are UI/runtime enhancements, not missing language coverage.

## Compatibility

| Component | Supported |
|---|---|
| **Speech recognition** | **All 38 current TinyASR packs — 75 languages and script variants**; selected language and automatic detection inside the active pack |
| **Interface and documentation** | **8 DSH languages:** English, Russian, Simplified Chinese, Japanese, Spanish, French, German, Portuguese |
| **DeepSeek Harness** | **0.4.1-alpha.2** — built and tested against this exact version |
| Declared range | `engines.dsh: ^0.4.0-rc.1` (DSH checks it on installation) |
| Older DSH releases | Not supported: they lack the experimental speech service and voice UI used by this bundle |
| Future DSH 0.5+ | Not declared; the bundle wires experimental 0.4.1-alpha.2 client packages and may need an update |
| Node.js | `>=22`; tested on Node `24.22.1` |
| Host platforms | macOS (tested on Apple Silicon); Node.js worker and WebAssembly are platform-independent |

The installed plugin card shows **TinyASR voice input** / **Голосовой ввод TinyASR**. If DSH rejects the bundle for incompatibility, do not bypass the check: the experimental client API is version-sensitive.

## Installation

The repository is both the shared core package, a set of language-pack editions under [`packs/`](packs/), and a DSH plugin-market index (`index.json` at the repository root).

### Option A — Choose a language pack in Discover (recommended)

1. Open **Plugins** in the DSH sidebar.
2. Under **Experimental plugins**, enable **Custom plugin indexes**.
3. Open **Discover → Add index source** and enter:

   ```text
   git+https://github.com/rumoz/dsh-tinyasr-voice.git
   ```

   DSH reads `index.json` from the default branch.
4. Search for **TinyASR**. Discover shows **38 language-pack editions**, each titled with its languages, for example **TinyASR voice input — English** or **TinyASR voice input — Chinese**.
5. Select the edition for the languages you need and click **Install**. The confirmation pins that edition's commit and `packs/<pack-id>` source directory.

Each edition is a self-contained package with the shared plugin code and assets and a preselected pack. After activation, the chosen pack is downloaded automatically from the pinned Hugging Face revision (or HF-Mirror), checked against its SHA-256 and cached. Progress and cancellation are shown in the plugin card. No manual download is needed.

**Install one edition.** Additional language packs are added inside that installed plugin's card, so there is no need to install another edition alongside it.

### Option B — Add the core bundle manually

Clone the repository (or extract the release archive) and select its root directory in **Plugins → Add plugin**:

```bash
git clone https://github.com/rumoz/dsh-tinyasr-voice.git
```

The root package installs the shared core and defaults to the `en-ru-uk` pack, which downloads automatically on activation. The core installation is about 8 MiB; the selected language pack (~30–38 MiB) is downloaded after activation and cached outside the package. To start with another pack from a local clone, add the corresponding directory under [`packs/`](packs/) instead. English is provided by the dedicated `en` pack.

The latest packaged core archive is attached to [GitHub Releases](https://github.com/rumoz/dsh-tinyasr-voice/releases). Verify it with the published `SHA256SUMS.txt`.

## How to use

1. Click the **microphone** between the model selector and Send. On first use, allow microphone access in macOS and DSH. If the selected pack is still downloading, the plugin card shows progress and the microphone becomes available when it is ready.
2. Choose the **speech language** in the plugin card. All 75 TinyASR languages and script variants are listed; keep `auto` to detect the language inside the active pack, or pick a specific language to use that pack directly.
3. If the selected language's pack is not cached yet, open the plugin card and click **Download and prepare** on the TinyASR provider card. You can choose Hugging Face, HF-Mirror, or automatic source selection; progress, retry and cancel are handled by DSH's speech preparation controls.
4. Speak. Clips shorter than 1.8 seconds are padded with silence so one-word commands are recognized; mixed-language speech is handled within the limits of the active pack.
5. While recording, a waveform and a live timer such as `0:05 / 10:00` are shown. In the last 30 seconds the timer turns into a warning, **“Auto-stop in 0:30”** / **“Автостоп через 0:30”**, updated every second.
6. Click the square **Stop and transcribe** button to finish early. At the chosen limit the recording stops automatically and is transcribed: the transcript up to the limit is inserted into the draft, and the recording row keeps a notice that the limit was reached. The cutoff is visible in advance and never silent.
7. Use the cross or `Esc` to cancel and discard the audio. You can edit the inserted text before sending; DSH never submits it automatically. If the draft changes during recognition, the transcript is preserved and can be inserted at the cursor.

The first recognition after a pack starts loads the WebAssembly runtime and that pack (about 0.4 seconds on an Apple M1 Pro); then a 3.5-second phrase is transcribed in about 0.7 seconds. A 125-second recording was accepted and transcribed end to end in about 7.5 seconds. A German pack (`fr-de`) was downloaded on demand and recognized German speech both explicitly and automatically.

### Settings

Open **Plugins → TinyASR voice input** to choose the speech language (all 75 languages and variants plus `auto`), the recording duration (`1`, `2`, `3`, `5` or `10` minutes), the input device with a live level preview, and to inspect the provider's download/readiness status. Language and microphone are saved through DSH's speech settings into the active profile. The duration is saved in the current browser profile and applies to the next recording.

The default language is `auto`. To pin a language without the UI, set `language` on the `speech-to-text` row in `cordis.patch.yml` (any supported language code, or `auto`) and reconnect/reload the row. When adding a profile override, include the complete config; a partial override replaces the whole `config` and drops required fields:

```yaml
- id: speech-to-text
  name: "@deepseek-ai/dsh-experimental-speech-to-text"
  config:
    defaultProvider: tinyasr-local
    autoOrder: [tinyasr-local]
    language: en
```

### Language-pack cache

Pack metadata is pinned in [`packs.json`](packs.json): 38 current packs from `TelegramMessenger/TinyASR`, revision `cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98`, with exact byte sizes and SHA-256 digests. A pack is written only after the full download matches both size and SHA-256.

Cached packs live under `$DSH_HOME/cache/tinyasr-voice/packs` (usually `~/.dsh/cache/tinyasr-voice/packs`) and are shared by every installed TinyASR edition. To add a pack, select any of its languages in the plugin card; after it is downloaded, all languages in that pack become available without another download. The `modelOrigins` provider config can restrict or extend the download origins; both `https://huggingface.co` and `https://hf-mirror.com` are accepted by default.

### Recording duration

By default a recording may last **10 minutes**. Choose **Recording duration** in the plugin card: **1, 2, 3, 5 or 10 minutes**. No configuration files need editing for normal use. The choice is stored in the browser profile (`localStorage`, key `dsh.tinyasr-voice.maxDurationSeconds`), applies to the next recording, and immediately drives the visible timer, the auto-stop warning, the auto-stop cutoff and the allowed WAV size.

Deployers can change the maximum available duration by keeping these values in sync:

- `api-speech-to-text.config.maxDurationSeconds` — remote and UI timer limit (default `600`);
- `tinyasr-voice.config.maxDurationSeconds` — worker limit (default `600`);
- `api-speech-to-text.config.maxAudioBytes` — must be at least `maxDurationSeconds * 32000 + 44` (default `20971520`, 20 MiB).

The timer and warning read the Remote catalog automatically, and the worker reads its own configured limit. If the browser preference exceeds the configured maximum, the effective limit is clamped to the catalog maximum. Longer recordings stay in browser and Host memory and travel as one base64 request, so raise the hardware limit with care.

### Updating

Install the newer version from the same Discover source, or pull the repository/release and replace the local bundle. The compatibility range is checked again. Cached language packs are shared across versions and are not removed by updates; the shared plugin code lives in the installed package.

## Privacy and security

- Microphone capture, resampling to 16 kHz, and WAV encoding happen in the DSH client.
- The WAV recording is sent only to the local authenticated DSH Remote and the host-local `tinyasr-local` provider. Recognition code makes no network requests.
- The only network access is the on-demand language-pack download from the configured Hugging Face origins. No language model is downloaded until an edition is activated or a language pack is prepared in the plugin card; after a pack is cached, recognition works offline. Audio is never sent anywhere.
- Audio is not written to the DSH session log or any file; only text you choose to send becomes part of the conversation. Temporary audio stays in memory and the worker exits after five minutes of idle time, on plugin deactivation, or immediately when recognition is cancelled.
- The plugin runs trusted Host code inside DSH, as every DSH bundle does. Review the source in [src/](src/) or install from the commit pinned in the index.
- To report a vulnerability, follow [SECURITY.md](SECURITY.md); do not attach private audio or credentials to a public issue.

## Architecture and repository layout

The layout follows DSH package conventions: authored runtime files in `src/`, built package exports in `lib/`, tests and fixtures in `tests/`, localized display metadata in `locale/`, generated language-pack editions in `packs/`, and a static plugin-market index at the repository root.

| Path | Purpose |
|---|---|
| [`src/index.js`](src/index.js) | Host provider `tinyasr-local` for `ctx.speechToText`: pack-aware worker lifecycle, queue, cancellation, preparation/download state, idle release and configured duration. |
| [`src/packs.js`](src/packs.js) | Pinned pack catalog validation, persistent cache checks, HTTP download with progress, origin fallback, size and SHA-256 verification. |
| [`src/worker.js`](src/worker.js) | Node.js `worker_threads` bridge to TinyASR C/WebAssembly API for the selected pack: model loading, `tinylid` within the pack, `tinyasr_file_*`, WAV validation, silence padding. |
| [`src/voice-ui.client.js`](src/voice-ui.client.js) | Modified MIT fork of DSH's `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.1-alpha.2 client: timer, 30-second warning, auto-stop notice, duration selector, human-readable names for all 75 languages, eight-language strings, settings keyed to this plugin. |
| [`lib/`](lib/) | Build output of `npm run build`; committed so Git/npm installations work without a build step. Package exports point here. |
| [`cordis.patch.yml`](cordis.patch.yml) | Root/core registration: provider config `defaultPack: en-ru-uk`, `autoDownload: true`, the shipped `speech-to-text` and `api-speech-to-text` hosts, and the shared client row. |
| [`packs.json`](packs.json) | Pinned catalog of 38 current upstream language packs: IDs, files, language codes, sizes, SHA-256 digests, Hugging Face revision and origins. |
| [`packs/<id>/`](packs/) | 38 generated self-contained Discover editions. Each carries the shared plugin code and assets plus localized metadata, preview, icon and a patch selecting `defaultPack` for automatic download. |
| [`models/`](models/) | Shared TinyASR assets bundled in the core: Silero VAD, `tinypar` and `tinylid` (gzip, verified SHA-256). Language packs are not stored in Git. |
| [`runtime/`](runtime/) | Unmodified upstream TinyASR 10 WebAssembly builds (SIMD relaxed and SIMD fallback). |
| [`locale/*.json`](locale/) | Plugin Manager title and description in all eight DSH languages: `en`, `ru`, `zh`, `ja`, `es`, `fr`, `de`, `pt`. |
| [`docs/`](docs/) | Plugin preview image (`preview.webp`) and localized one-image detail documents referenced by `meta.detail`. |
| [`scripts/build.mjs`](scripts/build.mjs) | Copies `src/*.js` to `lib/*.js` and checks client identity. |
| [`scripts/build-variants.mjs`](scripts/build-variants.mjs) | Regenerates all 38 `packs/<id>/` editions from `packs.json`. |
| [`scripts/build-index.mjs`](scripts/build-index.mjs) | Builds the Discover `index.json` from the generated editions and a pinned commit. |
| [`scripts/check-client.mjs`](scripts/check-client.mjs) | Static contract checks for the client fork markers and built artifact freshness. |
| [`scripts/check-packs.mjs`](scripts/check-packs.mjs) | Validates the 38-pack catalog, generated editions, shared core assets and 38-entry index. |
| [`scripts/check-localization.mjs`](scripts/check-localization.mjs) | Validates the eight locale files, eight README translations, language switchers and single-image detail documents. |
| [`scripts/verify-assets.mjs`](scripts/verify-assets.mjs) | Verifies SHA-256 of shared model and WASM files. |
| [`scripts/transcribe.mjs`](scripts/transcribe.mjs) | CLI diagnostic using the same `lib/worker.js` and pack cache as the provider. |
| [`tests/provider-smoke.mjs`](tests/provider-smoke.mjs) | Reproducible RU/EN tests, pack routing/unprepared state, queueing, idle release and cancellation. |
| [`tests/pack-download-smoke.mjs`](tests/pack-download-smoke.mjs) | Local HTTP tests for progress, origin fallback, SHA-256 rejection and cache reuse. |
| [`index.json`](index.json) | DSH plugin-market index format 1 for Discover: 38 language-pack editions pinned to a commit and `engines.dsh`. |
| [`.github/workflows/`](.github/workflows/) | CI on pushes/PRs and tag-driven release assets (`.tgz` + `SHA256SUMS.txt`). |

### Build and test

Requirements: Node.js 22 or newer and npm. The shared core has no npm runtime dependencies. The test suite needs the `en-ru-uk` and `en` packs; it uses cached copies if present or downloads them from the pinned revision.

```bash
npm ci
npm run build
npm run check
npm pack
```

`npm run check` runs the build, client fork contract checks, localization/preview checks, pack catalog/edition checks, shared-asset checksum verification, provider smoke tests and pack-download tests. To diagnose a recording directly:

```bash
node scripts/transcribe.mjs /absolute/path/recording.wav auto en-ru-uk
node scripts/transcribe.mjs /absolute/path/recording.wav de fr-de
```

The input must be canonical 16 kHz mono PCM16 WAV. The tests verify: RU/EN auto-detection; short commands “Привет!” and “Hello!”; pack routing and unprepared state; queueing, cancellation, idle worker release; pack download progress, origin fallback, SHA-256 rejection and cache reuse. A manual integration check on Apple M1 Pro also downloaded the `fr-de` pack, switched workers between `en-ru-uk` and `fr-de`, and recognized German speech in ~0.6 seconds.

Maintainers regenerate the Discover editions and index when adding packs or releasing:

```bash
npm run build:variants
git add packs && git commit -m "chore: regenerate pack editions"
npm run build:index -- --commit "$(git rev-parse HEAD)"
git add index.json && git commit -m "chore: publish pack index"
```

## Limitations

- **TinyASR is ASR, not TTS.** Neither the model nor `dkaraush/tinyasr` can read text aloud. DSH has a separate **Read aloud** feature using DeepSeek TTS, unrelated to this plugin.
- **One Discover edition per installation.** Install one language-pack edition; add more packs in its plugin card rather than installing a second edition. All 38 current upstream packs are available. The repository's 39th legacy `en-fa.tzf.gz` file is not listed by upstream's current web client and is not offered.
- **First use of a new pack needs a download.** The shared core is small; each pack is ~30–38 MiB and downloads on activation or when selected in the card. A network connection to Hugging Face or HF-Mirror is required until the pack is cached; cached packs work offline. All downloads are pinned to a revision and verified by size and SHA-256.
- A single recording uses the duration selected in the plugin card (**1, 2, 3, 5 or 10 minutes; default 10**). At the chosen limit the current recording stops with a prior warning and a post-stop notice; to continue, record another fragment and it will be inserted at the cursor. The server-side maximum is configurable as described above.
- Switching away from the DSH window or hiding the tab cancels an active recording without a message. Finish dictation before switching apps.
- Live partial streaming, end-of-turn auto-stop and word timestamps from upstream TinyASR are not surfaced in this DSH UI yet. Recording stops manually or at the selected duration.
- Timer, warning, notice, settings and plugin-card strings are localized for all eight DSH UI languages: English, Russian, Simplified Chinese, Japanese, Spanish, French, German and Portuguese. Host error diagnostics from the TinyASR provider are written in Russian and appear under the localized failure prefix.
- The plugin uses experimental DSH 0.4.1-alpha.2 packages and a compiled client fork. A DSH upgrade requires updating the fork and re-running the checks; `engines.dsh` deliberately prevents an unverified 0.5+ install.
- Do not enable the stock **Voice Input** bundle (`@deepseek-ai/dsh-experimental-voice-input-bundle`) together with this plugin: both register `speech-to-text` and `api-speech-to-text` rows. If Voice Input is enabled, disable it first.
- No official DeepSeek or Telegram support is implied. TinyASR and its models are Apache-2.0; the plugin is GPL-3.0-or-later.

## License

The plugin is distributed under **GPL-3.0-or-later**. TinyASR and its models/runtime are distributed under **Apache-2.0**. See [LICENSE](LICENSE) and [LICENSE.tinyasr](LICENSE.tinyasr). Silero VAD is MIT ([LICENSE.silero-vad](LICENSE.silero-vad)). The browser half is a modified fork of DSH's MIT-licensed voice-input client ([LICENSE.dsh-client-ui-voice-input](LICENSE.dsh-client-ui-voice-input)); the modifications are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Model source: [TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR), revision `cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98`. Runtime source: [dkaraush/tinyasr](https://github.com/dkaraush/tinyasr), commit `8fe38ebb62eb4a3e20956a19eebe41331d333bcf`. Pack digests are in [`packs.json`](packs.json); shared asset digests are in [`models/README.md`](models/README.md) and [`runtime/README.md`](runtime/README.md).

See [CHANGELOG.md](CHANGELOG.md) for release history, [CONTRIBUTING.md](CONTRIBUTING.md) for development workflow, and [SECURITY.md](SECURITY.md) for private vulnerability reporting.
