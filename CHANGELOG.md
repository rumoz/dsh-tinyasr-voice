# Changelog

All notable changes to `dsh-tinyasr-voice` are documented here. This project follows [Semantic Versioning](https://semver.org/).

## [1.4.1] — 2026-12-28

### Fixed

- Discover language-pack editions are now self-contained packages carrying the shared plugin code and assets instead of using a nested Git dependency; pnpm's `ERR_PNPM_EXOTIC_SUBDEP` policy is avoided and installation from Discover works normally.
- Shared assets in the generated editions are identical Git blobs, so repository object storage is not multiplied by the 37 editions.

## [1.4.0] — 2026-12-28

### Added

- **All 37 current TinyASR language packs** (75 languages and script variants) are now supported. Each pack is about 30–38 MiB and is downloaded on demand from the pinned Hugging Face revision or HF-Mirror, verified by exact size and SHA-256 and cached in `$DSH_HOME/cache/tinyasr-voice/packs`.
- **37 Discover editions** under `packs/<id>/`, one per language pack. Choose an edition before installation; each is self-contained with the shared plugin code/assets and preselects that pack for automatic download on activation.
- **In-card pack switching:** the plugin card lists all 75 languages and variants. Selecting a language whose pack is not cached shows DSH's native **Download and prepare** control with source choice, measured progress, retry and cancel; other packs can be added later to the same installation.
- Pack-aware worker lifecycle: switching packs restarts the WASM worker with the selected `.tzf` and language set; `tinylid` now detects languages within the active pack, including German verified end-to-end with the downloaded `fr-de` pack.
- New `packs.json` pinned catalog, `src/packs.js` downloader/cache, `scripts/build-variants.mjs`, `scripts/build-index.mjs`, `scripts/check-packs.mjs`, and `tests/pack-download-smoke.mjs`.
- README and plugin descriptions updated in all 8 languages; installable variants include localized metadata, preview image and icon.

### Changed

- The ASR model is no longer committed in Git or bundled in the core package; the core is about 8 MiB, shared assets remain bundled, and language packs are cached outside the package. `en-ru-uk` is the default pack for the root core package.

## [1.3.3] — 2026-12-28

### Changed

- Added a direct, honest comparison **“TinyASR upstream vs this plugin”** to all 8 READMEs: upstream covers 75 languages and script variants in 38 INT4 packs (~30–38 MiB each), while this bundle contains only `en-ru-uk` and exposes Russian and English today.
- Upgraded the tagline and descriptions to lead with local speech recognition powered by the 75-language TinyASR library, while clearly stating the current bundle scope.
- Expanded the benefits with upstream speed figures (~155× realtime on Apple M5 Pro with 4 threads, ~65× single-threaded WASM) alongside our measured M1 Pro timings.
- Explicitly listed upstream features not yet surfaced in the DSH UI: the other 37 language packs, Ukrainian weights already in `en-ru-uk`, live partial streaming, end-of-turn detection and word timestamps.

## [1.3.2] — 2026-12-28

### Changed

- Clarified the language model everywhere: speech recognition supports **Russian and English** with a selectable language (`auto`, `ru`, `en`), while the plugin card, UI and documentation are localized in **8 DSH languages** (English, Russian, Simplified Chinese, Japanese, Spanish, French, German, Portuguese).
- Added clear benefits to all 8 READMEs: free and open source (no account, API key or cloud fees), fast measured on-device recognition, WER benchmarks and exact smoke-test wording, language choice, interface languages and local privacy.
- Updated plugin-card descriptions, `package.json`, Discover metadata and GitHub repository description/topics to match the same wording.

## [1.3.1] — 2026-12-28

### Fixed

- Show the plugin preview image at the top of all eight localized README files, so the GitHub repository landing page displays it without opening the DSH plugin card.
- `npm run check:i18n` now requires the README preview embed in every locale.

## [1.3.0] — 2026-12-28

### Added

- Plugin preview image `docs/preview.webp` with single-image localized detail documents (`meta.detail`) for all eight DSH languages.
- **Recording duration selector in the plugin card:** choose 1, 2, 3, 5 or 10 minutes without editing configuration files. The choice is stored in the browser profile and applied to the next recording; timer, warning, auto-stop and WAV size follow the selected limit.
- `npm run check:i18n` validates all eight locales, README translations, language switchers and one-image detail documents in CI.

### Changed

- Version bumped to `1.3.0`; DeepSeek Harness compatibility remains `0.4.0-rc.1` (`engines.dsh: ^0.4.0-rc.1`).

## [1.2.0] — 2026-12-28

### Added

- Full localization for all eight DSH UI languages: English, Russian, Simplified Chinese, Japanese, Spanish, French, German and Portuguese.
- Plugin Manager metadata in `locale/{de,en,es,fr,ja,pt,ru,zh}.json`.
- Localized timer, 30-second warning and auto-stop notice strings in the client fork for all eight languages.
- Localized README translations (`README.de.md`, `README.es.md`, `README.fr.md`, `README.ja.md`, `README.pt.md`, `README.ru.md`, `README.zh.md`) with a shared language switcher.
- Localized Discover index metadata in all eight languages.

### Changed

- Version bumped to `1.2.0`; package compatibility remains DeepSeek Harness 0.4.0-rc.1.

## [1.1.0] — 2026-12-28

### Added

- Visible recording timer (`elapsed / limit`) in the composer.
- 30-second warning before auto-stop, with English and Russian strings.
- Explicit post-auto-stop notice while the transcript up to the limit stays inserted in the draft.
- In-app language and microphone settings in the plugin card.
- Public package metadata, bilingual README, GitHub Actions CI/release workflows and DSH plugin-market index.

### Changed

- Recording limit raised from 120 seconds to **600 seconds (10 minutes)**; Remote accepts up to 20 MiB WAV and the worker receives the configured limit.
- Browser voice UI is now a maintained fork bundled with the plugin instead of relying on the stock Voice Input bundle row.
- Failed language detection for very short clips falls back to raw-audio probabilities; clips under 1.8 seconds are padded with silence.
- Package layout follows DSH conventions: authored files in `src/`, built exports in `lib/`, tests in `tests/`.

### Compatibility

- Built and tested with **DeepSeek Harness 0.4.0-rc.1**.
- `engines.dsh: ^0.4.0-rc.1`, Node.js `>=22`, tested with Node.js 24.22.1.

## [1.0.0] — 2026-12-28

### Added

- Local Russian/English speech recognition provider `tinyasr-local` backed by TinyASR `en-ru-uk` INT4, Silero VAD, `tinypar` and `tinylid` in WebAssembly.
- Microphone control in the DSH composer, editable transcript insertion into the draft, cancellation and idle worker release.
- Pinned model/WASM checksums and provider smoke tests.
