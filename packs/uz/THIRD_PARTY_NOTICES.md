# Third-party notices

## TinyASR

- Project: https://github.com/dkaraush/tinyasr
- Model: https://huggingface.co/TelegramMessenger/TinyASR
- Source revision used for the WASM runtime: `8fe38ebb62eb4a3e20956a19eebe41331d333bcf`
- Model revision used for the language pack and auxiliary models: `cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98`
- Upstream license: Apache License 2.0 (Apache-2.0) for the runtime, models and language packs. See `LICENSE.tinyasr`.
- The plugin's own integration code in `src/index.js` and `src/worker.js` is licensed under GPL-3.0-or-later; see `LICENSE`.

Included TinyASR assets:

- `models/tinypar.tpar.gz` — paragraph/punctuation model.
- `models/tinylid.bin.gz` — spoken-language identification model.
- `runtime/tinyasr-relaxed.wasm`, `runtime/tinyasr.wasm` — unmodified upstream WebAssembly builds.

TinyASR language packs (`*.tzf.gz`) are **not stored in this repository**. `packs.json` pins 38 current packs from the same TinyASR revision; each pack is downloaded on demand from Hugging Face / HF-Mirror, verified by exact size and SHA-256, and cached under `$DSH_HOME/cache/tinyasr-voice/packs`. The upstream repository also contains a 39th legacy `en-fa.tzf.gz` file that is not offered by its current web client and is not listed by this plugin.

The model card states that the models were trained primarily on YODAS v3 (ESPnet, CC BY 3.0), a corpus of Creative Commons-licensed YouTube audio. See the model card for per-source attribution.

## Silero VAD

- Project: https://github.com/snakers4/silero-vad
- Asset: `models/silero_vad.onnx.gz`
- License: MIT. Copyright (c) 2020-present Silero Team. The full license text is in `LICENSE.silero-vad`.

## DeepSeek Harness speech packages

The bundle wires the speech service and Remote already shipped with DeepSeek Harness:

- `@deepseek-ai/dsh-experimental-speech-to-text`
- `@deepseek-ai/dsh-experimental-api-speech-to-text`

Those packages remain the property of their respective authors and are not copied into this bundle.

`lib/voice-ui.client.js` is a modified copy of the compiled browser module from `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.1-alpha.2:

- Copyright (c) 2026 DeepSeek.
- License: MIT; the full upstream license is in `LICENSE.dsh-client-ui-voice-input`.
- Modifications for TinyASR: own module id and settings key (`dsh-tinyasr-voice`), visible elapsed/limit timer, 30-second auto-stop warning, explicit auto-stop notice that preserves the inserted transcript, recording-duration selector, readable language names, eight-language interface strings, and a settings action that opens this plugin's card. `mountVoiceInput` uses `fiber.settle()` when the host Cordis provides it (DSH 0.4.1-alpha.2+) and falls back to awaiting the fiber on 0.4.0-rc.x Cordis runtimes, keeping the declared `engines.dsh` range working. The upstream microphone capture, waveform, resampling and draft insertion logic are unchanged.

The small microphone icon (`icon.svg`) and the remaining plugin code were created for this integration.
