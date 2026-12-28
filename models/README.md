# Установленные модели TinyASR

Источник: [TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR), ревизия **`7a22af6ecb5b28aab96afb92be6b528b079a4d7d`**. Скачаны только русский/английский языковой пакет и общие вспомогательные модели; распознавание ограничено подсказками `ru`, `en` и `auto`.

| Файл | Назначение | Размер, байт | SHA-256 |
|---|---|---:|---|
| `en-ru-uk.tzf.gz` | INT4-модель распознавания речи (TinyASR TZF), русский и английский | 33 400 935 | `5215d4e6c90b9c119f1267862d83833ba5b6ea9c28c5df4ebefe4265e26f2f53` |
| `silero_vad.onnx.gz` | Silero VAD v5/v6 для определения речи | 1 936 861 | `4f4fd094f7d05a852d037c5c190c91fd2c0b87047f4f788da63ad7322e7fbc13` |
| `tinypar.tpar.gz` | TinyASR tinypar: пунктуация и абзацы | 714 826 | `cc84c450dd4e4fd84932e09f1e4154cced22ce2026a2e949d26ceeca072a4d50` |
| `tinylid.bin.gz` | TinyASR tinylid: определение разговорного языка | 3 877 996 | `40237963d6012b31ac8a62a3efe887f0a1a1a07ed6dd99bf0b3e48b739029876` |

Файлы хранятся в исходном gzip-виде из репозитория Hugging Face и распаковываются в памяти при запуске. SHA-256 совпадают с `lfs.oid` в API Hugging Face на указанной ревизии. Проверка: `node scripts/verify-assets.mjs`.

Лицензия TinyASR и его моделей — GPL-3.0-or-later; см. `../LICENSE` и `../THIRD_PARTY_NOTICES.md`. Атрибуция обучающих данных (преимущественно YODAS v3, CC BY 3.0) приведена в карточке модели.
