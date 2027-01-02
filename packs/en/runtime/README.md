# Среда выполнения TinyASR

Официальные неизменённые WebAssembly-сборки из [dkaraush/tinyasr](https://github.com/dkaraush/tinyasr), коммит **`8fe38ebb62eb4a3e20956a19eebe41331d333bcf`**, каталог `web/`. Сборка содержит C API распознавания (`tinyasr_*`) и определения языка (`tinylid_*`); TinyASR сообщает версию API **11**. Версия 11 читает новые модели TZF8, включая отдельный английский пакет `en`; используемые плагином экспорты C API сохранены, прежние модели версии 10 поддерживаются.

| Файл | Назначение | Размер, байт | SHA-256 |
|---|---|---:|---|
| `tinyasr-relaxed.wasm` | SIMD + relaxed SIMD, используется при поддержке Node.js | 1 012 675 | `e153915b0398af07b7c86c4335186bb874a1e2923022d00ced53fc6175411074` |
| `tinyasr.wasm` | Запасная сборка только с SIMD128 | 1 017 517 | `db364aff66b3dfee701b678f1e87f44bdf838897ad719aa4cbd183fc2509cbeb` |

Точные размеры печатает `node scripts/verify-assets.mjs`. `lib/worker.js` проверяет `WebAssembly.validate()` для relaxed-сборки и при необходимости переключается на запасную. Исходный код и лицензия Apache-2.0 доступны в репозитории TinyASR; копия лицензии — `../LICENSE.tinyasr`.
