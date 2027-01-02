# dsh-tinyasr-voice

**Reconocimiento de voz local gratuito, rápido y preciso para [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), impulsado por la [biblioteca TinyASR de 75 idiomas](https://github.com/dkaraush/tinyasr). Elige un paquete de idioma antes de instalar en Discover o añade más paquetes en la tarjeta del plugin; la interfaz y la documentación están disponibles en los 8 idiomas de DSH.**

[![CI](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml/badge.svg)](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/rumoz/dsh-tinyasr-voice)](https://github.com/rumoz/dsh-tinyasr-voice/releases)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or-later-blue.svg)](LICENSE)
[![DSH 0.4.1-alpha.2](https://img.shields.io/badge/DSH-0.4.1--alpha.2-6f7cf6.svg)](#compatibilidad)

[English](README.md) | [Русский](README.ru.md) | [中文](README.zh.md) | [日本語](README.ja.md) | Español | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt.md)

![Vista previa de Entrada de voz TinyASR: texto dictado y micrófono resaltado junto a Enviar en el campo de mensaje de DeepSeek Harness](docs/preview.webp)

`dsh-tinyasr-voice` es un plugin gratuito y de código abierto que añade un botón de micrófono al campo de redacción de mensajes de DSH. **Se admiten los 38 paquetes de idioma actuales de TinyASR: 75 idiomas y variantes de escritura.** Elige una edición de paquete de idioma en Discover antes de instalar, o instala cualquier edición y añade más paquetes después en la tarjeta del plugin. Dicta en un idioma instalado, pulsa Detener, revisa la transcripción editable en el borrador y envíala tú mismo.

**Un paquete preseleccionado nunca elimina ni desactiva idiomas.** Solo decide qué paquete se descarga primero. Todos los idiomas de ese paquete siguen disponibles y se pueden seleccionar en la tarjeta del plugin. Por ejemplo, `en-ru-uk` expone ruso y ucraniano, mientras que el inglés tiene su propio paquete dedicado `en`; una vez en caché los paquetes, cambiar de idioma no requiere descargas adicionales. Cualquier edición puede añadir todos los demás paquetes de la misma forma.

> Plugin comunitario. No está afiliado a DeepSeek ni a Telegram Messenger ni cuenta con el respaldo de ninguno de los dos.

## ¿Por qué TinyASR voice input?

- **75 idiomas, un solo plugin.** TinyASR upstream ofrece 38 paquetes de idioma INT4 actuales (~30–38 MiB cada uno) que cubren 75 idiomas y variantes de escritura. Este plugin de DSH ofrece todos y cada uno de esos paquetes: elige una edición antes de la instalación o cambia de idioma y descarga paquetes adicionales en la tarjeta del plugin.
- **Gratuito y de código abierto.** El plugin tiene licencia GPL-3.0-or-later. No se necesita cuenta, clave de API, suscripción ni tarifa cloud por minuto.
- **Reconocimiento rápido en el dispositivo.** Upstream informa de hasta ~155× en tiempo real en un Apple Silicon M5 Pro (4 hilos) y ~65× con WebAssembly de un solo hilo en modo de contexto completo. Medido localmente en un Apple M1 Pro, cargar un paquete tarda unos 0,4 segundos, una frase de 3,5 segundos se transcribe después en unos 0,7 segundos y una grabación de 125 segundos en unos 7,5 segundos.
- **Texto claro y preciso.** TinyASR añade puntuación y mayúsculas mediante `tinypar`. La ficha del modelo upstream informa de un WER del 5,1 % en FLEURS ruso, 7,6 % en Common Voice 17 ruso, 5,8 % en FLEURS inglés y 9,9 % en Common Voice 17 inglés; el [benchmark](https://dkaraush.github.io/tinyasr/benchmark.html) upstream cubre todos los paquetes de idioma.
- **Elige cualquier idioma compatible.** La tarjeta del plugin muestra los 75 idiomas y variantes. Al seleccionar un idioma cuyo paquete aún no está en caché, aparece **Descargar y preparar** en la tarjeta del proveedor, con selección de origen (Hugging Face / HF-Mirror), progreso medido y cancelación. Los paquetes se verifican con SHA-256, se almacenan en caché y se reutilizan.
- **Interfaz y documentación en 8 idiomas.** La tarjeta del plugin y la interfaz siguen la selección de idioma de DSH y están localizadas en inglés, ruso, chino simplificado, japonés, español, francés, alemán y portugués. Usa el selector de idioma de arriba para abrir el README correspondiente.
- **Privado por diseño.** El audio se procesa localmente en el equipo que ejecuta DSH y nunca se sube. Solo se descargan los paquetes de modelo, desde la revisión fijada de Hugging Face, antes del reconocimiento; después, el paquete seleccionado funciona sin conexión.

## TinyASR upstream frente a este plugin

La comparación se basa en el [README de TinyASR upstream](https://github.com/dkaraush/tinyasr#readme) y en este repositorio. Upstream almacena 39 archivos `.tzf.gz`; su cliente web actual expone 38 paquetes que cubren 75 idiomas y variantes, que es el conjunto compatible con este plugin.

| Capacidad | TinyASR upstream | Este plugin de DSH |
|---|---|---|
| Idiomas de reconocimiento de voz | 38 paquetes actuales que cubren **75 idiomas y variantes de escritura** (39 archivos `.tzf.gz` en el repositorio, incluido el paquete heredado `en-fa` que no aparece en el cliente web actual) | **Los 38 paquetes actuales** mediante 38 ediciones de Discover y descargas desde la tarjeta. Elige un paquete antes de instalar; después, añade cualquier otro seleccionando un idioma en la tarjeta del plugin. |
| Identificación de idioma | `tinylid`: 78 idiomas hablados, filtrados por Silero VAD | `tinylid` elige entre los idiomas del paquete activo, con un respaldo por probabilidad del audio bruto para clips muy cortos. |
| Modo de reconocimiento | Streaming en vivo con texto parcial, detección de fin de turno y una segunda pasada de contexto completo | Graba en el navegador y luego transcribe la grabación completa tras pulsar Detener con la pasada de contexto completo. Temporizador y detención automática: 1, 2, 3, 5 o 10 minutos. |
| Salida | Puntuación, mayúsculas, marcas de tiempo por palabra, división en párrafos | Puntuación, mayúsculas y división en párrafos mediante `tinypar`; las marcas de tiempo por palabra no se muestran en la interfaz de DSH. |
| Detección de actividad de voz | Silero VAD integrado | Silero VAD se incluye y lo usan TinyASR y `tinylid`. |
| Velocidad | Benchmarks upstream: ~155× en tiempo real en Apple M5 Pro (4 hilos), ~65× con WASM de un solo hilo | Medido en Apple M1 Pro: ~0,4 s de carga del paquete, ~0,7 s para una frase de 3,5 segundos, ~7,5 s para una grabación de 125 segundos. |
| Entorno de ejecución | Biblioteca Rust con API C, multihilo nativo, WebAssembly SIMD y SIMD relajado | Compilación WebAssembly oficial de un solo hilo en un worker de Node.js; no se necesita Python, Rust ni compilador en el momento de la instalación. |
| Entrega de paquetes | Los paquetes de idioma viven en el repositorio / Hugging Face | 38 ediciones de Discover autocontenidas incluyen el código y los recursos compartidos del plugin; el paquete seleccionado de `~30–38 MiB` se descarga al activarse o al elegirlo en la tarjeta del plugin, se verifica con SHA-256 y se almacena en caché. |
| Licencia y coste | Apache-2.0, gratuito y de código abierto | GPL-3.0-or-later; sin cuenta, clave de API, suscripción ni tarifa cloud por minuto. |

**Diferencias pendientes:** esta integración de DSH aún no muestra el streaming parcial en vivo de TinyASR, los eventos de fin de turno ni las marcas de tiempo por palabra, y usa el entorno de ejecución WebAssembly de un solo hilo en lugar de multihilo nativo. Son mejoras de interfaz/entorno de ejecución, no una cobertura de idiomas incompleta.

## Compatibilidad

| Componente | Compatible |
|---|---|
| **Reconocimiento de voz** | **Los 38 paquetes actuales de TinyASR: 75 idiomas y variantes de escritura**; idioma seleccionado y detección automática dentro del paquete activo |
| **Interfaz y documentación** | **8 idiomas de DSH:** inglés, ruso, chino simplificado, japonés, español, francés, alemán y portugués |
| **DeepSeek Harness** | **0.4.1-alpha.2** — compilado y probado con esta versión exacta |
| Rango declarado | `engines.dsh: ^0.4.0-rc.1` (DSH lo comprueba al instalar) |
| Versiones anteriores de DSH | No compatibles: no incluyen el servicio experimental de voz ni la interfaz de voz que utiliza este bundle |
| Futuras versiones de DSH 0.5+ | No declaradas; el bundle conecta paquetes de cliente experimentales de 0.4.1-alpha.2 y puede necesitar una actualización |
| Node.js | `>=22`; probado en Node `24.22.1` |
| Plataformas del host | macOS (probado en Apple Silicon); el worker de Node.js y WebAssembly son independientes de la plataforma |

La tarjeta del plugin instalado muestra **TinyASR voice input** / **Голосовой ввод TinyASR**. Si DSH rechaza el bundle por incompatibilidad, no omitas la comprobación: la API experimental del cliente es sensible a la versión.

## Instalación

El repositorio es a la vez el paquete central compartido, un conjunto de ediciones de paquetes de idioma en [`packs/`](packs/) y un índice de mercado de plugins de DSH (`index.json` en la raíz del repositorio).

### Opción A — Elegir un paquete de idioma en Discover (recomendada)

1. Abre **Plugins** en la barra lateral de DSH.
2. En **Experimental plugins**, activa **Custom plugin indexes**.
3. Abre **Discover → Add index source** e introduce:

   ```text
   git+https://github.com/rumoz/dsh-tinyasr-voice.git
   ```

   DSH lee `index.json` de la rama predeterminada.
4. Busca **TinyASR**. Discover muestra **38 ediciones de paquetes de idioma**, cada una con el título de sus idiomas, por ejemplo **TinyASR voice input — English** o **TinyASR voice input — Chinese**.
5. Selecciona la edición para los idiomas que necesites y haz clic en **Install**. La confirmación fija el commit de esa edición y el directorio de origen `packs/<pack-id>`.

Cada edición es un paquete autocontenido con el código y los recursos compartidos del plugin y un paquete preseleccionado. Tras la activación, el paquete elegido se descarga automáticamente de la revisión fijada de Hugging Face (o HF-Mirror), se comprueba con su SHA-256 y se almacena en caché. El progreso y la cancelación se muestran en la tarjeta del plugin. No hace falta descargarlo manualmente.

**Instala una sola edición.** Los paquetes de idioma adicionales se añaden dentro de la tarjeta del plugin instalado, así que no es necesario instalar otra edición junto a ella.

### Opción B — Añadir el bundle central manualmente

Clona el repositorio (o descomprime el archivo de la versión) y selecciona su directorio raíz en **Plugins → Add plugin**:

```bash
git clone https://github.com/rumoz/dsh-tinyasr-voice.git
```

El paquete raíz instala el núcleo compartido y usa por defecto el paquete `en-ru-uk`, que se descarga automáticamente al activarlo. La instalación del núcleo ocupa unos 8 MiB; el paquete de idioma seleccionado (~30–38 MiB) se descarga tras la activación y se almacena en caché fuera del paquete. Para empezar con otro paquete desde un clon local, añade en su lugar el directorio correspondiente en [`packs/`](packs/). El inglés se ofrece en el paquete dedicado `en`.

El archivo empaquetado del núcleo más reciente está adjunto a [GitHub Releases](https://github.com/rumoz/dsh-tinyasr-voice/releases). Verifícalo con el `SHA256SUMS.txt` publicado.

## Cómo se usa

1. Haz clic en el **micrófono** situado entre el selector de modelo y el botón Enviar. En el primer uso, permite el acceso al micrófono en macOS y en DSH. Si el paquete seleccionado aún se está descargando, la tarjeta del plugin muestra el progreso y el micrófono está disponible cuando el paquete esté listo.
2. Elige el **idioma de reconocimiento** en la tarjeta del plugin. Se muestran los 75 idiomas y variantes de escritura de TinyASR; deja `auto` para detectar el idioma dentro del paquete activo o elige un idioma concreto para usar ese paquete directamente.
3. Si el paquete del idioma seleccionado aún no está en caché, abre la tarjeta del plugin y haz clic en **Descargar y preparar** en la tarjeta del proveedor TinyASR. Puedes elegir Hugging Face, HF-Mirror o la selección automática de origen; los controles de preparación de voz de DSH se encargan del progreso, los reintentos y la cancelación.
4. Habla. Los clips de menos de 1,8 segundos se rellenan con silencio para que se reconozcan comandos de una sola palabra; el habla mixta se gestiona dentro de los límites del paquete activo.
5. Durante la grabación se muestran una forma de onda y un temporizador en vivo como `0:05 / 10:00`. En los últimos 30 segundos, el temporizador se convierte en una advertencia, **“Detención automática en 0:30”** / **“Auto-stop in 0:30”**, actualizada cada segundo.
6. Haz clic en el botón cuadrado **Detener y transcribir** para terminar antes. Al alcanzar el límite elegido, la grabación se detiene automáticamente y se transcribe: la transcripción hasta el límite se inserta en el borrador y la fila de grabación conserva un aviso de que se alcanzó el límite. El corte se ve de antemano y nunca es silencioso.
7. Usa la cruz o `Esc` para cancelar y descartar el audio. Puedes editar el texto insertado antes de enviarlo; DSH nunca lo envía automáticamente. Si el borrador cambia durante el reconocimiento, la transcripción se conserva y se puede insertar en la posición del cursor.

El primer reconocimiento tras iniciar un paquete carga el entorno de ejecución WebAssembly y ese paquete (unos 0,4 segundos en un Apple M1 Pro); después, una frase de 3,5 segundos se transcribe en unos 0,7 segundos. Una grabación de 125 segundos se aceptó y se transcribió de principio a fin en unos 7,5 segundos. Un paquete de alemán (`fr-de`) se descargó bajo demanda y reconoció habla en alemán tanto de forma explícita como automática.

### Ajustes

Abre **Plugins → TinyASR voice input** para elegir el idioma de reconocimiento (los 75 idiomas y variantes más `auto`), la duración de la grabación (`1`, `2`, `3`, `5` o `10` minutos), el dispositivo de entrada con una vista previa del nivel en vivo y consultar el estado de descarga/preparación del proveedor. El idioma y el micrófono se guardan mediante los ajustes de voz de DSH en el perfil activo. La duración se guarda en el perfil actual del navegador y se aplica a la siguiente grabación.

El idioma predeterminado es `auto`. Para fijar un idioma sin la interfaz, establece `language` en la fila `speech-to-text` de `cordis.patch.yml` (cualquier código de idioma compatible, o `auto`) y vuelve a conectar o recargar la fila. Al añadir una anulación del perfil, incluye la configuración completa; una anulación parcial reemplaza todo el `config` y elimina campos obligatorios:

```yaml
- id: speech-to-text
  name: "@deepseek-ai/dsh-experimental-speech-to-text"
  config:
    defaultProvider: tinyasr-local
    autoOrder: [tinyasr-local]
    language: es
```

### Caché de paquetes de idioma

Los metadatos de los paquetes están fijados en [`packs.json`](packs.json): 38 paquetes actuales de `TelegramMessenger/TinyASR`, revisión `cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98`, con tamaños exactos en bytes y resúmenes SHA-256. Un paquete se escribe solo cuando la descarga completa coincide tanto en tamaño como en SHA-256.

Los paquetes en caché se guardan en `$DSH_HOME/cache/tinyasr-voice/packs` (normalmente `~/.dsh/cache/tinyasr-voice/packs`) y los comparten todas las ediciones instaladas de TinyASR. Para añadir un paquete, selecciona cualquiera de sus idiomas en la tarjeta del plugin; una vez descargado, todos los idiomas de ese paquete quedan disponibles sin otra descarga. La configuración `modelOrigins` del proveedor puede restringir o ampliar los orígenes de descarga; por defecto se aceptan tanto `https://huggingface.co` como `https://hf-mirror.com`.

### Duración de la grabación

De forma predeterminada, una grabación puede durar **10 minutos**. Elige **Duración de grabación** en la tarjeta del plugin: **1, 2, 3, 5 o 10 minutos**. No es necesario editar archivos de configuración para el uso normal. La elección se guarda en el perfil del navegador (`localStorage`, clave `dsh.tinyasr-voice.maxDurationSeconds`), se aplica a la siguiente grabación y controla de inmediato el temporizador visible, la advertencia de detención automática, el corte por detención automática y el tamaño de WAV permitido.

Quienes despliegan el plugin pueden cambiar la duración máxima disponible manteniendo estos valores sincronizados:

- `api-speech-to-text.config.maxDurationSeconds` — límite del temporizador remoto y de la interfaz (predeterminado `600`);
- `tinyasr-voice.config.maxDurationSeconds` — límite del worker (predeterminado `600`);
- `api-speech-to-text.config.maxAudioBytes` — debe ser al menos `maxDurationSeconds * 32000 + 44` (predeterminado `20971520`, 20 MiB).

El temporizador y la advertencia leen automáticamente el catálogo de Remote, y el worker lee su propio límite configurado. Si la preferencia del navegador supera el máximo configurado, el límite efectivo se ajusta al máximo del catálogo. Las grabaciones más largas permanecen en la memoria del navegador y del Host y viajan como una sola solicitud base64, así que aumenta el límite de hardware con cuidado.

### Actualización

Instala la versión más reciente desde la misma fuente de Discover, o actualiza el repositorio o la versión y reemplaza el bundle local. El rango de compatibilidad se vuelve a comprobar. Los paquetes de idioma en caché se comparten entre versiones y las actualizaciones no los eliminan; el código compartido del plugin está en el paquete instalado.

## Privacidad y seguridad

- La captura del micrófono, el remuestreo a 16 kHz y la codificación WAV se realizan en el cliente de DSH.
- La grabación WAV se envía solo al Remote local autenticado de DSH y al proveedor `tinyasr-local` local del host. El código de reconocimiento no realiza ninguna solicitud de red.
- El único acceso a la red es la descarga bajo demanda del paquete de idioma desde los orígenes configurados de Hugging Face. No se descarga ningún modelo de idioma hasta que se activa una edición o se prepara un paquete de idioma en la tarjeta del plugin; una vez que un paquete está en caché, el reconocimiento funciona sin conexión. El audio nunca se envía a ningún sitio.
- El audio no se escribe en el registro de sesión de DSH ni en ningún archivo; solo el texto que decidas enviar forma parte de la conversación. El audio temporal permanece en memoria y el worker se cierra tras cinco minutos de inactividad, al desactivar el plugin o inmediatamente cuando se cancela el reconocimiento.
- El plugin ejecuta código Host de confianza dentro de DSH, igual que todos los bundles de DSH. Revisa el código fuente en [src/](src/) o instálalo desde el commit fijado en el índice.
- Para informar de una vulnerabilidad, sigue [SECURITY.md](SECURITY.md); no adjuntes audio privado ni credenciales a una issue pública.

## Arquitectura y estructura del repositorio

La estructura sigue las convenciones de paquetes de DSH: archivos de tiempo de ejecución de origen en `src/`, exportaciones de paquetes compilados en `lib/`, pruebas y fixtures en `tests/`, metadatos de visualización localizados en `locale/`, ediciones de paquetes de idioma generadas en `packs/` y un índice estático del mercado de plugins en la raíz del repositorio.

| Ruta | Propósito |
|---|---|
| [`src/index.js`](src/index.js) | Proveedor de host `tinyasr-local` para `ctx.speechToText`: ciclo de vida del worker con conocimiento de paquetes, cola, cancelación, estado de preparación/descarga, liberación por inactividad y duración configurada. |
| [`src/packs.js`](src/packs.js) | Validación del catálogo de paquetes fijado, comprobaciones de caché persistente, descarga HTTP con progreso, respaldo de orígenes, verificación de tamaño y SHA-256. |
| [`src/worker.js`](src/worker.js) | Puente de `worker_threads` de Node.js a la API C/WebAssembly de TinyASR para el paquete seleccionado: carga de modelos, `tinylid` dentro del paquete, `tinyasr_file_*`, validación de WAV, relleno con silencio. |
| [`src/voice-ui.client.js`](src/voice-ui.client.js) | Fork modificado, bajo licencia MIT, del cliente `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.1-alpha.2 de DSH: temporizador, advertencia de 30 segundos, aviso de detención automática, selector de duración, nombres legibles para los 75 idiomas, cadenas en ocho idiomas, ajustes vinculados a este plugin. |
| [`lib/`](lib/) | Salida de compilación de `npm run build`; incluida en el repositorio para que las instalaciones desde Git/npm funcionen sin un paso de compilación. Las exportaciones del paquete apuntan aquí. |
| [`cordis.patch.yml`](cordis.patch.yml) | Registro raíz/central: configuración del proveedor `defaultPack: en-ru-uk`, `autoDownload: true`, los hosts `speech-to-text` y `api-speech-to-text` incluidos y la fila del cliente compartido. |
| [`packs.json`](packs.json) | Catálogo fijado de los 38 paquetes de idioma actuales de upstream: IDs, archivos, códigos de idioma, tamaños, resúmenes SHA-256, revisión de Hugging Face y orígenes. |
| [`packs/<id>/`](packs/) | 38 ediciones de Discover autocontenidas generadas. Cada una incluye el código y los recursos compartidos del plugin, además de metadatos localizados, vista previa, icono y un parche que selecciona `defaultPack` para la descarga automática. |
| [`models/`](models/) | Recursos compartidos de TinyASR incluidos en el núcleo: Silero VAD, `tinypar` y `tinylid` (gzip, SHA-256 verificado). Los paquetes de idioma no se almacenan en Git. |
| [`runtime/`](runtime/) | 10 compilaciones WebAssembly de TinyASR sin modificar del upstream (SIMD relajado y respaldo SIMD). |
| [`locale/*.json`](locale/) | Título y descripción del Plugin Manager en los ocho idiomas de DSH: `en`, `ru`, `zh`, `ja`, `es`, `fr`, `de`, `pt`. |
| [`docs/`](docs/) | Imagen de vista previa del plugin (`preview.webp`) y documentos de detalle localizados de una sola imagen a los que hace referencia `meta.detail`. |
| [`scripts/build.mjs`](scripts/build.mjs) | Copia `src/*.js` a `lib/*.js` y comprueba la identidad del cliente. |
| [`scripts/build-variants.mjs`](scripts/build-variants.mjs) | Regenera las 38 ediciones `packs/<id>/` a partir de `packs.json`. |
| [`scripts/build-index.mjs`](scripts/build-index.mjs) | Genera el `index.json` de Discover a partir de las ediciones generadas y un commit fijado. |
| [`scripts/check-client.mjs`](scripts/check-client.mjs) | Comprobaciones estáticas del contrato para los marcadores del fork de cliente y la frescura de los artefactos compilados. |
| [`scripts/check-packs.mjs`](scripts/check-packs.mjs) | Valida el catálogo de 38 paquetes, las ediciones generadas, los recursos del núcleo compartido y el índice de 38 entradas. |
| [`scripts/check-localization.mjs`](scripts/check-localization.mjs) | Valida los ocho archivos de locale, las ocho traducciones del README, los selectores de idioma y los documentos de detalle de una sola imagen. |
| [`scripts/verify-assets.mjs`](scripts/verify-assets.mjs) | Verifica el SHA-256 de los archivos compartidos de modelo y WASM. |
| [`scripts/transcribe.mjs`](scripts/transcribe.mjs) | Diagnóstico de CLI que usa el mismo `lib/worker.js` y la misma caché de paquetes que el proveedor. |
| [`tests/provider-smoke.mjs`](tests/provider-smoke.mjs) | Pruebas reproducibles RU/EN, enrutamiento de paquetes/estado no preparado, puesta en cola, liberación por inactividad y cancelación. |
| [`tests/pack-download-smoke.mjs`](tests/pack-download-smoke.mjs) | Pruebas HTTP locales para progreso, respaldo de orígenes, rechazo por SHA-256 y reutilización de caché. |
| [`index.json`](index.json) | Formato 1 del índice del mercado de plugins de DSH para Discover: 38 ediciones de paquetes de idioma fijadas a un commit y `engines.dsh`. |
| [`.github/workflows/`](.github/workflows/) | CI en pushes/PR y artefactos de versión activados por etiquetas (`.tgz` + `SHA256SUMS.txt`). |

### Compilación y pruebas

Requisitos: Node.js 22 o posterior y npm. El núcleo compartido no tiene dependencias npm en tiempo de ejecución. La suite de pruebas necesita los paquetes `en-ru-uk` y `en`; usa copias en caché si existen o los descarga de la revisión fijada.

```bash
npm ci
npm run build
npm run check
npm pack
```

`npm run check` ejecuta la compilación, las comprobaciones del contrato del fork de cliente, las comprobaciones de localización/vista previa, las comprobaciones del catálogo de paquetes y de las ediciones, la verificación de sumas de comprobación de los recursos compartidos, las pruebas de humo del proveedor y las pruebas de descarga de paquetes. Para diagnosticar una grabación directamente:

```bash
node scripts/transcribe.mjs /absolute/path/recording.wav auto en-ru-uk
node scripts/transcribe.mjs /absolute/path/recording.wav de fr-de
```

La entrada debe ser un WAV PCM16 mono de 16 kHz canónico. Las pruebas verifican: la detección automática RU/EN; los comandos cortos “Привет!” y “Hello!”; el enrutamiento de paquetes y el estado no preparado; la puesta en cola, la cancelación y la liberación del worker por inactividad; el progreso de descarga de paquetes, el respaldo de orígenes, el rechazo por SHA-256 y la reutilización de caché. Una comprobación de integración manual en un Apple M1 Pro también descargó el paquete `fr-de`, cambió los workers entre `en-ru-uk` y `fr-de` y reconoció habla en alemán en ~0,6 segundos.

Los mantenedores regeneran las ediciones de Discover y el índice al añadir paquetes o publicar una versión:

```bash
npm run build:variants
git add packs && git commit -m "chore: regenerate pack editions"
npm run build:index -- --commit "$(git rev-parse HEAD)"
git add index.json && git commit -m "chore: publish pack index"
```

## Limitaciones

- **TinyASR es ASR, no TTS.** Ni el modelo ni `dkaraush/tinyasr` pueden leer texto en voz alta. DSH tiene una función independiente **Read aloud** que usa DeepSeek TTS, sin relación con este plugin.
- **Una edición de Discover por instalación.** Instala una edición de paquete de idioma; añade más paquetes en su tarjeta del plugin en lugar de instalar una segunda edición. Están disponibles los 38 paquetes actuales de upstream. El archivo heredado número 39 del repositorio, `en-fa.tzf.gz`, no aparece en el cliente web actual de upstream y no se ofrece.
- **El primer uso de un paquete nuevo requiere una descarga.** El núcleo compartido es pequeño; cada paquete ocupa ~30–38 MiB y se descarga al activarse o al seleccionarlo en la tarjeta. Se necesita conexión de red a Hugging Face o HF-Mirror hasta que el paquete esté en caché; los paquetes en caché funcionan sin conexión. Todas las descargas están fijadas a una revisión y se verifican por tamaño y SHA-256.
- Una sola grabación usa la duración seleccionada en la tarjeta del plugin (**1, 2, 3, 5 o 10 minutos; 10 de forma predeterminada**). Al alcanzar el límite elegido, la grabación actual se detiene con una advertencia previa y un aviso posterior; para continuar, graba otro fragmento y se insertará en la posición del cursor. El máximo del lado del servidor se puede configurar como se describe arriba.
- Cambiar a otra ventana fuera de DSH u ocultar la pestaña cancela una grabación activa sin aviso. Termina el dictado antes de cambiar de aplicación.
- El streaming parcial en vivo, la detención automática de fin de turno y las marcas de tiempo por palabra de TinyASR upstream aún no se muestran en esta interfaz de DSH. La grabación se detiene manualmente o al alcanzar la duración seleccionada.
- Las cadenas del temporizador, la advertencia, el aviso, los ajustes y la tarjeta del plugin están localizadas en los ocho idiomas de la interfaz de DSH: inglés, ruso, chino simplificado, japonés, español, francés, alemán y portugués. Los diagnósticos de error del host del proveedor TinyASR están escritos en ruso y aparecen bajo el prefijo de fallo localizado.
- El plugin usa paquetes experimentales de DSH 0.4.1-alpha.2 y un fork de cliente compilado. Actualizar DSH requiere actualizar el fork y volver a ejecutar las comprobaciones; `engines.dsh` impide deliberadamente una instalación no verificada en 0.5+.
- No actives el bundle **Voice Input** original (`@deepseek-ai/dsh-experimental-voice-input-bundle`) junto con este plugin: ambos registran las filas `speech-to-text` y `api-speech-to-text`. Si Voice Input está activado, desactívalo primero.
- No se implica soporte oficial de DeepSeek ni de Telegram. TinyASR y sus modelos están bajo Apache-2.0; el plugin está bajo GPL-3.0-or-later.

## Licencia

El plugin se distribuye bajo **GPL-3.0-or-later**. TinyASR y sus modelos/entorno de ejecución se distribuyen bajo **Apache-2.0**. Consulta [LICENSE](LICENSE) y [LICENSE.tinyasr](LICENSE.tinyasr). Silero VAD es MIT ([LICENSE.silero-vad](LICENSE.silero-vad)). La parte del navegador es un fork modificado del cliente de entrada de voz de DSH con licencia MIT ([LICENSE.dsh-client-ui-voice-input](LICENSE.dsh-client-ui-voice-input)); las modificaciones se enumeran en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Origen de los modelos: [TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR), revisión `cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98`. Origen del entorno de ejecución: [dkaraush/tinyasr](https://github.com/dkaraush/tinyasr), commit `8fe38ebb62eb4a3e20956a19eebe41331d333bcf`. Los resúmenes de los paquetes están en [`packs.json`](packs.json); los resúmenes de los recursos compartidos están en [`models/README.md`](models/README.md) y [`runtime/README.md`](runtime/README.md).

Consulta [CHANGELOG.md](CHANGELOG.md) para el historial de versiones, [CONTRIBUTING.md](CONTRIBUTING.md) para el flujo de trabajo de desarrollo y [SECURITY.md](SECURITY.md) para el informe privado de vulnerabilidades.
