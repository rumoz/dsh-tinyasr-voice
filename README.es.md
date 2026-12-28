# dsh-tinyasr-voice

**Reconocimiento de voz local gratuito, rápido y preciso para [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), impulsado por la [biblioteca TinyASR de 75 idiomas](https://github.com/dkaraush/tinyasr). Este bundle reconoce ruso e inglés; la interfaz y la documentación están disponibles en los 8 idiomas de DSH.**

[![CI](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml/badge.svg)](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/rumoz/dsh-tinyasr-voice)](https://github.com/rumoz/dsh-tinyasr-voice/releases)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or-later-blue.svg)](LICENSE)
[![DSH 0.4.0-rc.1](https://img.shields.io/badge/DSH-0.4.0--rc.1-6f7cf6.svg)](#compatibilidad)

[English](README.md) | [Русский](README.ru.md) | [中文](README.zh.md) | [日本語](README.ja.md) | Español | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt.md)

![Vista previa de Entrada de voz TinyASR: texto dictado y micrófono resaltado junto a Enviar en el campo de mensaje de DeepSeek Harness](docs/preview.webp)

`dsh-tinyasr-voice` es un plugin gratuito y de código abierto que añade un botón de micrófono al campo de redacción de mensajes de DSH. Dicta una tarea en ruso o inglés, pulsa Detener, revisa la transcripción editable en el borrador y envíala tú mismo. El audio se procesa en tu ordenador y nunca se envía a un servicio en la nube.

> Plugin comunitario. No está afiliado a DeepSeek ni a Telegram Messenger ni cuenta con el respaldo de ninguno de los dos.

## ¿Por qué TinyASR voice input?

- **Basado en un motor multilingüe serio.** TinyASR upstream cubre **75 idiomas y variantes de escritura** en **38 compactos paquetes INT4** (~30–38 MiB cada uno), con un entorno de ejecución Rust/WASM sin dependencias y una precisión competitiva. Este bundle de DSH incluye un solo paquete —`en-ru-uk`— y hoy expone el reconocimiento de ruso e inglés.
- **Gratuito y de código abierto.** El plugin tiene licencia GPL-3.0-or-later. No se necesita cuenta, clave de API, suscripción ni tarifa cloud por minuto.
- **Reconocimiento rápido en el dispositivo.** Upstream informa de hasta ~155× en tiempo real en un Apple Silicon M5 Pro (4 hilos) y ~65× con WebAssembly de un solo hilo en modo de contexto completo. Medido localmente en un Apple M1 Pro, cargar los modelos incluidos tarda unos 0,4 segundos, una frase de 3,5 segundos se transcribe después en unos 0,7 segundos y una grabación de 125 segundos en unos 7,5 segundos.
- **Texto claro y preciso.** TinyASR añade puntuación y mayúsculas mediante `tinypar`. La ficha del modelo original informa de un WER del 5,1 % en FLEURS ruso, 7,6 % en Common Voice 17 ruso, 7,8 % en FLEURS inglés y 13,5 % en Common Voice 17 inglés. Nuestros fixtures de humo reproducibles se transcriben con la redacción exacta.
- **Elige el idioma de reconocimiento.** El reconocimiento admite **ruso e inglés**, ya sea automáticamente (`auto`) o de forma explícita (`ru` / `en`) en la tarjeta del plugin. El modelo `en-ru-uk` incluido también contiene pesos de ucraniano, pero este plugin expone deliberadamente solo ruso e inglés para el reconocimiento.
- **Interfaz y documentación en 8 idiomas.** La tarjeta del plugin y la interfaz siguen la selección de idioma de DSH y están localizadas en inglés, ruso, chino simplificado, japonés, español, francés, alemán y portugués. Usa el selector de idioma de arriba para abrir el README correspondiente.
- **Privado por diseño.** El audio se procesa localmente en el equipo que ejecuta DSH y nunca se sube a un servicio en la nube.

## TinyASR upstream frente a este plugin

La comparación siguiente se basa en el [README de TinyASR upstream](https://github.com/dkaraush/tinyasr#readme) y en el código de este repositorio. Deja explícito el alcance de este bundle de DSH.

| Capacidad | TinyASR upstream | Este plugin de DSH |
|---|---|---|
| Idiomas de reconocimiento de voz | **75 idiomas y variantes de escritura** en 38 paquetes INT4 (~30–38 MiB cada uno) | **Ruso e inglés** mediante el paquete `en-ru-uk` incluido. Los pesos de ucraniano están presentes en ese paquete pero no se exponen; los otros 37 paquetes no se incluyen ni se descargan. |
| Identificación de idioma | `tinylid`: 78 idiomas hablados, filtrados por Silero VAD | `tinylid` elige entre ruso e inglés (además de un respaldo por probabilidad para clips cortos). |
| Modo de reconocimiento | Streaming en vivo con texto parcial, detección de fin de turno y una segunda pasada de contexto completo | Graba en el navegador y luego transcribe la grabación completa tras pulsar Detener con la pasada de contexto completo. Temporizador y detención automática: 1, 2, 3, 5 o 10 minutos. |
| Salida | Puntuación, mayúsculas, marcas de tiempo por palabra, división en párrafos | Puntuación, mayúsculas y división en párrafos mediante `tinypar`; las marcas de tiempo por palabra no se muestran en la interfaz de DSH. |
| Detección de actividad de voz | Silero VAD integrado | TinyASR y `tinylid` usan Silero VAD. |
| Velocidad | Benchmarks upstream: ~155× en tiempo real en Apple M5 Pro (4 hilos), ~65× con WASM de un solo hilo | Medido en Apple M1 Pro: ~0,4 s de carga de modelos, ~0,7 s para una frase de 3,5 segundos, ~7,5 s para una grabación de 125 segundos. |
| Entorno de ejecución | Biblioteca Rust con API C, multihilo nativo, WebAssembly SIMD y SIMD relajado | Compilación WebAssembly oficial de un solo hilo en un worker de Node.js; no se necesita Python, Rust ni compilador en el momento de la instalación. |
| Licencia y coste | GPL-3.0-or-later, gratuito y de código abierto | GPL-3.0-or-later; sin cuenta, clave de API, suscripción ni tarifa cloud por minuto. |

**Qué significa esto:** TinyASR como proyecto es multilingüe, pero este bundle actualmente incluye solo `en-ru-uk` y expone deliberadamente solo ruso e inglés. Añadir más paquetes de idioma de TinyASR es el siguiente paso natural para este plugin; la tabla mantiene explícito el alcance actual.

## Compatibilidad

| Componente | Compatible |
|---|---|
| **Reconocimiento de voz** | **Ruso e inglés** (`auto`, `ru`, `en`); modelo `en-ru-uk` de TinyASR incluido. TinyASR upstream admite 75 idiomas mediante paquetes adicionales. |
| **Interfaz y documentación** | **8 idiomas de DSH:** inglés, ruso, chino simplificado, japonés, español, francés, alemán y portugués |
| **DeepSeek Harness** | **0.4.0-rc.1** — compilado y probado con esta versión exacta |
| Rango declarado | `engines.dsh: ^0.4.0-rc.1` (DSH lo comprueba al instalar) |
| Versiones anteriores de DSH | No compatibles: no incluyen el servicio experimental de voz ni la interfaz de voz que utiliza este bundle |
| Futuras versiones de DSH 0.5+ | No declaradas; el bundle conecta paquetes de cliente experimentales de 0.4.0-rc.1 y puede necesitar una actualización |
| Node.js | `>=22`; probado en Node `24.22.1` |
| Plataformas del host | macOS (probado en Apple Silicon); el worker de Node.js y WebAssembly son independientes de la plataforma |

La tarjeta del plugin instalado muestra **TinyASR voice input** / **Голосовой ввод TinyASR**. Si DSH rechaza el bundle por incompatibilidad, no omitas la comprobación: la API experimental del cliente es sensible a la versión.

## Instalación

El repositorio es a la vez un bundle de DSH y un índice de mercado de plugins (`index.json` en la raíz del repositorio).

### Opción A — Instalar desde la pestaña Discover de DSH (recomendada)

1. Abre **Plugins** en la barra lateral de DSH.
2. En **Experimental plugins**, activa **Custom plugin indexes**.
3. Abre **Discover → Add index source** e introduce:

   ```text
   git+https://github.com/rumoz/dsh-tinyasr-voice.git
   ```

   DSH lee `index.json` de la rama predeterminada.
4. Selecciona **TinyASR voice input** y haz clic en **Install**. La confirmación muestra el commit de Git fijado; confírmalo.

DSH comprueba `engines.dsh` antes de instalar. El paquete de Git incluye los archivos del modelo, así que no hay un paso independiente de descarga del modelo.

### Opción B — Añadir el bundle manualmente

Clona el repositorio (o descomprime el tarball de la versión) y selecciona su directorio raíz en **Plugins → Add plugin**:

```bash
git clone https://github.com/rumoz/dsh-tinyasr-voice.git
```

El directorio raíz es el bundle: `cordis.patch.yml`, `lib/`, `models/`, `runtime/` y `locale/` están todos dentro. No se necesita Python, Rust ni compilador. La instalación ocupa unos 41 MiB, en su mayoría modelos TinyASR incluidos.

El archivo empaquetado más reciente está adjunto a [GitHub Releases](https://github.com/rumoz/dsh-tinyasr-voice/releases). Verifícalo con el `SHA256SUMS.txt` publicado.

## Cómo se usa

1. Haz clic en el **micrófono** situado entre el selector de modelo y el botón Enviar. En el primer uso, permite el acceso al micrófono en macOS y en DSH.
2. Habla en ruso o inglés. El idioma hablado se detecta automáticamente con `tinylid` (con un respaldo por probabilidad del audio bruto para clips muy cortos); los clips de menos de 1,8 segundos se rellenan con silencio para que se reconozcan comandos de una sola palabra. El habla mixta ruso-inglés se reconoce en el idioma dominante.
3. Durante la grabación se muestran una forma de onda y un temporizador en vivo como `0:05 / 10:00`. En los últimos 30 segundos, el temporizador se convierte en una advertencia, **“Detención automática en 0:30”** / **“Auto-stop in 0:30”**, actualizada cada segundo.
4. Haz clic en el botón cuadrado **Detener y transcribir** para terminar antes. Al alcanzar el límite de 10 minutos, la grabación se detiene automáticamente y se transcribe: la transcripción hasta el límite se inserta en el borrador y la fila de grabación conserva el aviso **“Se alcanzó el límite de grabación. La transcripción hasta el límite se insertó en el borrador; graba de nuevo para continuar.”** (se incluye la traducción al inglés). Así, el corte se ve de antemano y nunca es silencioso.
5. Usa la cruz o `Esc` para cancelar y descartar el audio. Puedes editar el texto insertado antes de enviarlo; DSH nunca lo envía automáticamente. Si el borrador cambia durante el reconocimiento, la transcripción se conserva y se puede insertar en la posición del cursor.

El silencio o el ruido sin habla muestra **“No se reconoce ningún discurso”**. El primer reconocimiento tras iniciar el worker carga el entorno de ejecución WebAssembly y los modelos (unos 0,4 segundos en un Apple M1 Pro); después, una frase de 3,5 segundos se transcribe en unos 0,7 segundos. Una grabación de 125 segundos se aceptó y se transcribió de principio a fin en unos 7,5 segundos.

### Ajustes

Abre **Plugins → TinyASR voice input** para elegir el idioma de reconocimiento (`auto`, ruso o inglés), la duración de la grabación (`1`, `2`, `3`, `5` o `10` minutos), el dispositivo de entrada con una vista previa del nivel en vivo y consultar el estado actual del proveedor. El idioma y el micrófono se guardan mediante los ajustes de voz de DSH en el perfil activo. La duración se guarda en el perfil actual del navegador y se aplica a la siguiente grabación.

El idioma predeterminado es `auto`. Para fijar un idioma sin la interfaz, establece `language` en la fila `speech-to-text` de `cordis.patch.yml` (valores `auto`, `ru`, `en`) y vuelve a conectar o recargar la fila. Al añadir una anulación del perfil, incluye la configuración completa; una anulación parcial reemplaza todo el `config` y elimina campos obligatorios:

```yaml
- id: speech-to-text
  name: "@deepseek-ai/dsh-experimental-speech-to-text"
  config:
    defaultProvider: tinyasr-local
    autoOrder: [tinyasr-local]
    language: ru
```

### Duración de la grabación

De forma predeterminada, una grabación puede durar **10 minutos**. Elige **Duración de grabación** en la tarjeta del plugin: **1, 2, 3, 5 o 10 minutos**. No es necesario editar archivos de configuración para el uso normal. La elección se guarda en el perfil del navegador (`localStorage`, clave `dsh.tinyasr-voice.maxDurationSeconds`), se aplica a la siguiente grabación y controla de inmediato el temporizador visible, la advertencia de detención automática, el corte por detención automática y el tamaño de WAV permitido.

Quienes despliegan el plugin pueden cambiar la duración máxima disponible manteniendo estos valores sincronizados:

- `api-speech-to-text.config.maxDurationSeconds` — límite del temporizador remoto y de la interfaz (predeterminado `600`);
- `tinyasr-voice.config.maxDurationSeconds` — límite del worker (predeterminado `600`);
- `api-speech-to-text.config.maxAudioBytes` — debe ser al menos `maxDurationSeconds * 32000 + 44` (predeterminado `20971520`, 20 MiB).

El temporizador y la advertencia leen automáticamente el catálogo de Remote, y el worker lee su propio límite configurado. Si la preferencia del navegador supera el máximo configurado, el límite efectivo se ajusta al máximo del catálogo. Las grabaciones más largas permanecen en la memoria del navegador y del Host y viajan como una sola solicitud base64, así que aumenta el límite de hardware con cuidado.

### Actualización

Instala la versión más reciente desde la misma fuente de Discover, o actualiza el repositorio o la versión y reemplaza el bundle local. El rango de compatibilidad se vuelve a comprobar. Las actualizaciones no modifican los perfiles en caché; los modelos están dentro del paquete instalado.

## Privacidad y seguridad

- La captura del micrófono, el remuestreo a 16 kHz y la codificación WAV se realizan en el cliente de DSH.
- La grabación WAV se envía solo al Remote local autenticado de DSH y al proveedor `tinyasr-local` local del host. El proveedor y el worker (`src/index.js`, `src/worker.js`) no realizan ninguna solicitud de red.
- El audio no se escribe en el registro de sesión de DSH ni en ningún archivo; solo el texto que decidas enviar forma parte de la conversación. El audio temporal permanece en memoria y el worker se cierra tras cinco minutos de inactividad, al desactivar el plugin o inmediatamente cuando se cancela el reconocimiento.
- El plugin ejecuta código Host de confianza dentro de DSH, igual que todos los bundles de DSH. Revisa el código fuente en [src/](src/) o instálalo desde el commit fijado en el índice.
- Para informar de una vulnerabilidad, sigue [SECURITY.md](SECURITY.md); no adjuntes audio privado ni credenciales a una issue pública.

## Arquitectura y estructura del repositorio

La estructura sigue las convenciones de paquetes de DSH: archivos de tiempo de ejecución de origen en `src/`, exportaciones de paquetes compilados en `lib/`, pruebas y fixtures en `tests/`, metadatos de visualización localizados en `locale/` y un índice estático del mercado de plugins en la raíz del repositorio.

| Ruta | Propósito |
|---|---|
| [`src/index.js`](src/index.js) | Proveedor de host `tinyasr-local` para `ctx.speechToText`: registro del proveedor, cola, cancelación, liberación por inactividad, duración configurada. |
| [`src/worker.js`](src/worker.js) | Puente de `worker_threads` de Node.js a la API C/WebAssembly de TinyASR: carga de modelos, `tinylid_detect`/`tinylid_predict`, `tinyasr_file_*`, validación de WAV, relleno con silencio. |
| [`src/voice-ui.client.js`](src/voice-ui.client.js) | Fork modificado, bajo licencia MIT, del cliente `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.0-rc.1 de DSH: temporizador, advertencia de 30 segundos, aviso de detención automática, selector de duración de grabación (1/2/3/5/10 min, guardado por perfil de navegador), cadenas en ocho idiomas, ajustes vinculados a este plugin. |
| [`lib/`](lib/) | Salida de compilación de `npm run build`; incluida en el repositorio para que las instalaciones desde Git/npm funcionen sin un paso de compilación. Las exportaciones del paquete apuntan aquí. |
| [`cordis.patch.yml`](cordis.patch.yml) | Registra el proveedor y conecta los hosts `speech-to-text` y `api-speech-to-text` incluidos, además del cliente de este bundle. La fila `ui-voice-input` original se sustituye por el cliente con temporizador de este plugin. |
| [`models/`](models/) | Paquete INT4 `en-ru-uk` de TinyASR fijado, Silero VAD, `tinypar`, `tinylid` (archivos gzip, SHA-256 verificado). |
| [`runtime/`](runtime/) | 10 compilaciones WebAssembly de TinyASR sin modificar del upstream (SIMD relajado y respaldo SIMD). |
| [`locale/*.json`](locale/) | Título y descripción del Plugin Manager en los ocho idiomas de DSH: `en`, `ru`, `zh`, `ja`, `es`, `fr`, `de`, `pt`. |
| [`docs/`](docs/) | Imagen de vista previa del plugin (`preview.webp`) y documentos de detalle localizados de una sola imagen a los que hace referencia `meta.detail`. |
| [`scripts/build.mjs`](scripts/build.mjs) | Copia `src/*` a `lib/*` y comprueba que el id del módulo de cliente coincide con el nombre del paquete. |
| [`scripts/check-client.mjs`](scripts/check-client.mjs) | Comprobaciones estáticas del contrato para los marcadores del fork de cliente y la frescura de los artefactos compilados. |
| [`scripts/check-localization.mjs`](scripts/check-localization.mjs) | Valida los ocho archivos de locale, las ocho traducciones del README, los selectores de idioma y los documentos de detalle de una sola imagen. |
| [`scripts/verify-assets.mjs`](scripts/verify-assets.mjs) | Verifica el SHA-256 de todos los archivos de modelo y WASM. |
| [`scripts/transcribe.mjs`](scripts/transcribe.mjs) | Diagnóstico de CLI que usa el mismo `lib/worker.js` que el proveedor. |
| [`tests/provider-smoke.mjs`](tests/provider-smoke.mjs) | Pruebas reproducibles con fixtures sintéticos RU/EN (frases largas y cortas), puesta en cola, liberación por inactividad y cancelación. |
| [`index.json`](index.json) | Formato 1 del índice del mercado de plugins de DSH para Discover; versión fijada a un commit y `engines.dsh`. |
| [`.github/workflows/`](.github/workflows/) | CI en pushes/PR y artefactos de versión activados por etiquetas (`.tgz` + `SHA256SUMS.txt`). |

### Compilación y pruebas

Requisitos: Node.js 22 o posterior y npm. No se necesitan dependencias en tiempo de ejecución; los modelos y WASM se incluyen con el paquete.

```bash
npm ci
npm run build
npm run check
npm pack
```

`npm run check` ejecuta la compilación, las comprobaciones del contrato del fork de cliente, las comprobaciones de localización/vista previa, la verificación de sumas de comprobación de los recursos y las pruebas de humo del proveedor. Para diagnosticar una grabación directamente:

```bash
node scripts/transcribe.mjs /absolute/path/recording.wav auto
```

La entrada debe ser un WAV PCM16 mono de 16 kHz canónico. Las pruebas verifican: la detección automática de ruso e inglés; los comandos cortos “Привет!” y “Hello!”; un audio de 125 segundos aceptado y transcrito; la puesta en cola, la cancelación, la liberación del worker por inactividad y la propagación del límite configurado.

## Limitaciones

- **TinyASR es ASR, no TTS.** Ni el modelo ni `dkaraush/tinyasr` pueden leer texto en voz alta. DSH tiene una función independiente **Read aloud** que usa DeepSeek TTS, sin relación con este plugin.
- **No se incluyen todos los idiomas de TinyASR upstream.** El plugin incluye solo `en-ru-uk` y reconoce ruso e inglés; upstream admite 75 idiomas mediante otros 37 paquetes. Añadirlos requeriría incluir o descargar y verificar esos paquetes bajo demanda, además de un selector de idiomas más amplio. El streaming en vivo con texto parcial y las marcas de tiempo por palabra tampoco se muestran aún en esta interfaz de DSH.
- Una sola grabación usa la duración seleccionada en la tarjeta del plugin (**1, 2, 3, 5 o 10 minutos; 10 de forma predeterminada**). Al alcanzar el límite elegido, la grabación actual se detiene con una advertencia previa y un aviso posterior; para continuar, graba otro fragmento y se insertará en la posición del cursor. El máximo del lado del servidor se puede configurar como se describe arriba.
- Cambiar a otra ventana fuera de DSH u ocultar la pestaña cancela una grabación activa sin aviso. Termina el dictado antes de cambiar de aplicación.
- Las cadenas del temporizador, la advertencia, el aviso, los ajustes y la tarjeta del plugin están localizadas en los ocho idiomas de la interfaz de DSH: inglés, ruso, chino simplificado, japonés, español, francés, alemán y portugués. Estos son idiomas de la interfaz; el reconocimiento de voz solo está disponible en ruso e inglés. Los diagnósticos de error del host del proveedor TinyASR están escritos en ruso y aparecen bajo el prefijo de fallo localizado.
- El plugin usa paquetes experimentales de DSH 0.4.0-rc.1 y un fork de cliente compilado. Actualizar DSH requiere actualizar el fork y volver a ejecutar las comprobaciones; `engines.dsh` impide deliberadamente una instalación no verificada en 0.5+.
- No actives el bundle **Voice Input** original (`@deepseek-ai/dsh-experimental-voice-input-bundle`) junto con este plugin: ambos registran las filas `speech-to-text` y `api-speech-to-text`. Si Voice Input está activado, desactívalo primero.
- No se implica soporte oficial de DeepSeek ni de Telegram. TinyASR y sus modelos son GPL-3.0-or-later; el plugin también es GPL-3.0-or-later.

## Licencia

El plugin y los modelos/entorno de ejecución de TinyASR se distribuyen bajo **GPL-3.0-or-later**. Consulta [LICENSE](LICENSE) y [LICENSE.tinyasr](LICENSE.tinyasr). Silero VAD es MIT ([LICENSE.silero-vad](LICENSE.silero-vad)). La parte del navegador es un fork modificado del cliente de entrada de voz de DSH con licencia MIT ([LICENSE.dsh-client-ui-voice-input](LICENSE.dsh-client-ui-voice-input)); las modificaciones se enumeran en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Origen de los modelos: [TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR), revisión `7a22af6ecb5b28aab96afb92be6b528b079a4d7d`. Origen del entorno de ejecución: [dkaraush/tinyasr](https://github.com/dkaraush/tinyasr), commit `39021c5372df3d311c9968583c60331e03ab097b`. Los resúmenes exactos están en [`models/README.md`](models/README.md) y [`runtime/README.md`](runtime/README.md).

Consulta [CHANGELOG.md](CHANGELOG.md) para el historial de versiones, [CONTRIBUTING.md](CONTRIBUTING.md) para el flujo de trabajo de desarrollo y [SECURITY.md](SECURITY.md) para el informe privado de vulnerabilidades.
