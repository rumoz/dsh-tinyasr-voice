# Third-party notices

## TinyASR

- Project: https://github.com/dkaraush/tinyasr
- Model: https://huggingface.co/TelegramMessenger/TinyASR
- Source revision used for the WASM runtime: `39021c5372df3d311c9968583c60331e03ab097b`
- Model revision used for the language pack and auxiliary models: `7a22af6ecb5b28aab96afb92be6b528b079a4d7d`
- License: GNU General Public License v3.0 or later (GPL-3.0-or-later). See `LICENSE` and `LICENSE.tinyasr`.
- The integration in `src/index.js` and `src/worker.js` is also licensed under GPL-3.0-or-later.

Included TinyASR assets:

- `models/tinypar.tpar.gz` — paragraph/punctuation model.
- `models/tinylid.bin.gz` — spoken-language identification model.
- `runtime/tinyasr-relaxed.wasm`, `runtime/tinyasr.wasm` — unmodified upstream WebAssembly builds.

TinyASR language packs (`*.tzf.gz`) are **not stored in this repository**. `packs.json` pins 37 current packs from the same TinyASR revision; each pack is downloaded on demand from Hugging Face / HF-Mirror, verified by exact size and SHA-256, and cached under `$DSH_HOME/cache/tinyasr-voice/packs`. The upstream repository also contains a 38th legacy `en-fa.tzf.gz` file that is not offered by its current web client and is not listed by this plugin.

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

`lib/voice-ui.client.js` is a modified copy of the compiled browser module from `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.0-rc.1:

- Copyright (c) 2026 DeepSeek.
- License: MIT; the full upstream license is in `LICENSE.dsh-client-ui-voice-input`.
- Modifications for TinyASR: own module id and settings key (`dsh-tinyasr-voice`), visible elapsed/limit timer, 30-second auto-stop warning, explicit auto-stop notice that preserves the inserted transcript, and new Russian/English strings for those states. The upstream microphone capture, waveform, resampling and draft insertion logic are unchanged.

The small microphone icon (`icon.svg`) and the remaining plugin code were created for this integration.
