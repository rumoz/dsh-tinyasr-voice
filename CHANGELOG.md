# Changelog

All notable changes to `dsh-tinyasr-voice` are documented here. This project follows [Semantic Versioning](https://semver.org/).

> **Current releases are universal.** Since 1.5.0, all 38 current TinyASR language packs (75 languages and script variants) are supported, and every language inside a selected pack is available — a preselected pack only decides what is downloaded first. Earlier 1.4.x and 1.3.x notes below describe historical pack counts and limitations that have been removed.

## [1.5.0] — 2027-01-02

### Added

- **Dedicated English language pack `en`** (35 370 459 bytes, `en-US`, `en-CA`, `en-GB`, `en-AU`) from the new TinyASR model version 11. It is the upstream TZF8 model with an embedded punctuation and capitalization transformer; the upstream model card reports English WER of 5.8% on FLEURS and 9.9% on Common Voice 17. The catalog now contains **38 current packs** and 97 unique upstream language tags (plus a compatibility alias for bare `en`). Existing 37 packs are byte-identical; `en-ru-uk` now lists Russian and Ukrainian, and saved `en` selections are routed to the dedicated pack as `en-US`.
- **38 self-contained Discover editions**, one per current pack, with localized titles and descriptions, refreshed `index.json`, READMEs in all 8 languages, `check-packs`/`check-localization`, and the CI test-pack cache key.

### Changed

- Updated the TinyASR pins to Hugging Face revision `cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98` and runtime commit `8fe38ebb62eb4a3e20956a19eebe41331d333bcf`. Both official single-thread WebAssembly builds now report API **11** and read TZF8 models alongside the existing version 10 packs; their sizes, SHA-256 digests and `verify-assets` expectations are updated.
- Updated `packs.json`, `models/README.md`, `runtime/README.md`, third-party notices, package metadata and the versioned download user agent. Cached language packs remain valid because their sizes and SHA-256 values did not change.
- Provider smoke tests now exercise both packs: Russian auto-detection on `en-ru-uk`, English explicit and auto-detection on the new v11 `en` pack (including the legacy `en` alias), short commands, pack switching, idle release, unprepared state and cancellation. The new English model transcribes the short fixture as “Hello.” (period) instead of “Hello!”; the expected punctuation was updated and the other fixture texts are unchanged.
- Version bumped to `1.5.0`; declared DeepSeek Harness compatibility remains `engines.dsh: ^0.4.0-rc.1`. No DSH runtime or profile was changed.

## [1.4.3] — 2027-01-01

### Changed

- Updated the TinyASR source pins to Hugging Face revision `688bb321efd4609a4ff1378647faba0a6ce4e48e` and runtime commit `82df8aaa266baacd80f54f80459028dd24e55b31`. All 41 files under Hugging Face `models/` and both WebAssembly builds are byte-identical to 1.4.2, so asset sizes, SHA-256 digests and cached language packs remain valid; upstream changes since the previous pin touched only training code and native Rust sources.
- Rebased the browser client fork onto `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.1-alpha.2, whose `mountVoiceInput` now uses `fiber.settle()` and `FIBER_FAILED` instead of awaiting the fiber. The fork keeps the `fiber.settle()` path for DSH 0.4.1-alpha.2+ and falls back to the previous `try { await fiber }` cleanup when the host Cordis has no `settle()` (DSH 0.4.0-rc.x), so the declared `engines.dsh: ^0.4.0-rc.1` range stays valid.
- Updated all 8 READMEs, badges, compatibility notes, `check:i18n`, `check:client` and third-party notices to DSH 0.4.1-alpha.2 and the new TinyASR pins. The bundle was loaded in an isolated DSH 0.4.1-alpha.2 web profile and transcribed a real Russian fixture through the DSH speech service.

## [1.4.2] — 2027-01-01

### Changed

- Updated the TinyASR source pins to Hugging Face revision `e536ec4abc61625b162a37275b9bdb6b23c1cc5d` and runtime commit `caecfc07cc1ebc5cc13337642ae7641c56455a6d`. All 41 files under Hugging Face `models/` (the 37 current packs, the legacy `en-fa` pack and three helper models) and both WebAssembly builds are byte-identical to 1.4.1, so asset sizes, SHA-256 digests and cached packs remain valid.
- Updated TinyASR licensing references to Apache-2.0 after upstream relicensed its runtime, models and language packs. The plugin's own code remains GPL-3.0-or-later.
- Rebased the browser client fork onto `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.1-alpha.1 (CSS radius tokens only) and verified the bundle with DSH 0.4.1-alpha.1 in an isolated profile. The declared `engines.dsh: ^0.4.0-rc.1` range is retained: DSH's prerelease matching accepts 0.4.1-alpha.1 and 0.4.0-rc.2 without dropping 0.4.0 support.
- Clarified in all 8 READMEs, this changelog and the GitHub release notes that a preselected pack never removes or disables languages: `en-ru-uk` exposes all three of its languages (`en`, `ru`, `uk`), and every edition can add any other current TinyASR pack.
- Each README's `cordis.patch.yml` example now pins the language of that document (`en`, `ru`, `zh-Hans`, `ja`, `es`, `fr`, `de`, `pt`); `check:i18n` enforces the match and uses the supported TinyASR code `zh-Hans` for Simplified Chinese.
- Reworded the 1.3.2 and 1.3.3 history entries so the earlier Russian/English-only scope is explicitly historical and marked as superseded by the universal 1.4.0+ support.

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

- Added a direct, honest comparison **“TinyASR upstream vs this plugin”** to all 8 READMEs. At that release, the bundle included only `en-ru-uk` and exposed Russian and English; 1.4.0 replaced that limitation with support for all 37 current packs and all 75 languages and script variants.
- Upgraded the tagline and descriptions to lead with local speech recognition powered by the 75-language TinyASR library, describing the scope available at that release.
- Expanded the benefits with upstream speed figures (~155× realtime on Apple M5 Pro with 4 threads, ~65× single-threaded WASM) alongside our measured M1 Pro timings.
- Listed upstream features not yet surfaced in the DSH UI at that release: additional language packs, Ukrainian support from `en-ru-uk`, live partial streaming, end-of-turn detection and word timestamps. Additional packs and Ukrainian support were enabled in 1.4.0; streaming, end-of-turn detection and timestamps remain unimplemented.

## [1.3.2] — 2026-12-28

### Changed

- Clarified the language scope of that earlier release: speech recognition exposed **Russian and English** with a selectable language (`auto`, `ru`, `en`), while the plugin card, UI and documentation were localized in **8 DSH languages** (English, Russian, Simplified Chinese, Japanese, Spanish, French, German, Portuguese). The bundled `en-ru-uk` pack already contained Ukrainian weights, but 1.3.2 did not yet expose them; 1.4.0+ exposes every language in each installed pack, including `uk` in `en-ru-uk`.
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

- At that release, the local speech recognition provider `tinyasr-local` exposed Russian and English, backed by TinyASR `en-ru-uk` INT4, Silero VAD, `tinypar` and `tinylid` in WebAssembly. Since 1.4.0, every language in each installed pack is exposed, including `uk` in `en-ru-uk`.
- Microphone control in the DSH composer, editable transcript insertion into the draft, cancellation and idle worker release.
- Pinned model/WASM checksums and provider smoke tests.
