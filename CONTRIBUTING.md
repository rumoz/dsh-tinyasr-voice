# Contributing to dsh-tinyasr-voice

Thanks for helping improve local voice input for DeepSeek Harness.

## Development setup

Requirements: Node.js 22 or newer, npm, Git. Python/Rust are not needed: models and WebAssembly builds are committed and verified by checksum.

```bash
npm ci
npm run build
npm run check
npm pack --dry-run
```

- `src/index.js` and `src/worker.js` are the Host runtime sources.
- `src/voice-ui.client.js` is a modified MIT fork of DSH's compiled `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.0-rc.1 client. Treat it as a vendored generated artifact; preserve the upstream header and license notice. Runtime edits belong in this file, then run `npm run build` to copy all sources into `lib/`.
- `lib/` is committed because Git and npm installations must work without a build step. `npm run check:client` fails when `lib/voice-ui.client.js` differs from `src/`.
- Models and WASM live in `models/` and `runtime/`. Do not replace them without updating sizes, SHA-256 values, `models/README.md` or `runtime/README.md`, and `scripts/verify-assets.mjs`.

## Pull requests

- Keep changes scoped and describe the user-visible effect.
- Run `npm run check` and `npm pack --dry-run`.
- Update `CHANGELOG.md` under the next version heading.
- Keep English `README.md` and Russian `README.ru.md` in sync when changing behavior, installation or limitations.
- Maintain compatibility with the declared DSH range or update `engines.dsh` together with evidence of testing. Do not widen compatibility without testing the experimental client against that DSH release.
- Add tests for provider or timer behavior where it can be tested without a live desktop UI.

## Updating the DSH client fork

When a newer DSH release changes the voice-input client:

1. Read `@deepseek-ai/dsh-experimental-client-ui-voice-input` from the installed DSH release.
2. Start from that release's `lib/client.js` and re-apply: package module id/settings key, timer helper and elapsed state, 30-second warning, auto-stop flag and notice, EN/RU strings, and settings keyed to `dsh-tinyasr-voice`.
3. Update `scripts/check-client.mjs`, run `npm run check`, and verify the composer in a real DSH session before changing `engines.dsh`.

## Licensing

The plugin and TinyASR integration are GPL-3.0-or-later. By contributing you agree that your changes are provided under the same license. Third-party MIT components keep their notices in `THIRD_PARTY_NOTICES.md` and the `LICENSE.*` files.
