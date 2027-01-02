# dsh-tinyasr-voice

**免费、快速、准确的本地语音识别，适用于 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)，由 [75 种语言的 TinyASR 库](https://github.com/dkaraush/tinyasr) 驱动。在 Discover 中安装前选择语言包，或在插件卡片中添加更多语言包；界面和文档提供 8 种 DSH 语言版本。**

[![CI](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml/badge.svg)](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/rumoz/dsh-tinyasr-voice)](https://github.com/rumoz/dsh-tinyasr-voice/releases)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or-later-blue.svg)](LICENSE)
[![DSH 0.4.1-alpha.2](https://img.shields.io/badge/DSH-0.4.1--alpha.2-6f7cf6.svg)](#兼容性)

[English](README.md) | [Русский](README.ru.md) | 中文 | [日本語](README.ja.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt.md)

![TinyASR 语音输入预览：在 DeepSeek Harness 消息输入框中显示口述文字和发送按钮旁高亮的麦克风](docs/preview.webp)

`dsh-tinyasr-voice` 是一个免费的开源插件，为 DSH 的消息输入框添加一个麦克风按钮。**支持全部 38 个当前 TinyASR 语言包——75 种语言和文字变体。** 安装前在 Discover 中选择一个语言包版本，或者安装任意版本后再在插件卡片中添加更多语言包。使用已安装的语言口述，按下 Stop，在草稿中检查可编辑的转录文本，然后自行发送。

**预先选定的语言包绝不会移除或禁用任何语言。** 它只决定首先下载哪个语言包。该语言包中的每种语言都会保持可用，并可在插件卡片中选择。例如，`en-ru-uk` 提供俄语和乌克兰语，英语则位于独立的 `en` 语言包中；语言包缓存后，切换语言无需额外下载。任何版本都可以用同样的方式添加所有其他语言包。

> 社区插件。与 DeepSeek 或 Telegram Messenger 无关联，也未获其认可。

## 为什么选择 TinyASR 语音输入？

- **75 种语言，一个插件。** 上游 TinyASR 提供 38 个当前的 INT4 语言包（每个约 30–38 MiB），覆盖 75 种语言和文字变体。此 DSH 插件提供所有这些语言包：在安装前选择版本，或在插件卡片中切换语言并下载额外的语言包。
- **免费且开源。** 该插件采用 GPL-3.0-or-later 许可证。无需账户、API 密钥、订阅或按分钟计费的云服务费用。
- **快速的设备端识别。** 上游报告称，在 Apple Silicon M5 Pro（4 线程）上最高可达约 155× 实时速度，而在完整上下文模式下使用单线程 WebAssembly 时约为 65×。在 Apple M1 Pro 上本地实测，加载一个语言包约需 0.4 秒，随后一段 3.5 秒的短语约 0.7 秒完成转录，一段 125 秒的录音约需 7.5 秒。
- **清晰、准确的文本。** TinyASR 通过 `tinypar` 添加标点符号和大小写。上游模型卡片报告称，FLEURS 俄语的 WER 为 5.1%，Common Voice 17 俄语为 7.6%，FLEURS 英语为 5.8%，Common Voice 17 英语为 9.9%；上游[基准测试](https://dkaraush.github.io/tinyasr/benchmark.html)覆盖每个语言包。
- **选择任何受支持的语言。** 插件卡片列出了全部 75 种语言和变体。选择尚未缓存其语言包的语言时，提供程序卡片中会显示 **Download and prepare**，并可选择来源（Hugging Face / HF-Mirror）、查看实测进度和取消。语言包经过 SHA-256 校验、缓存并重复使用。
- **界面和文档提供 8 种语言。** 插件卡片和 UI 跟随 DSH 的语言选择，并提供英语、俄语、简体中文、日语、西班牙语、法语、德语和葡萄牙语的本地化版本。使用上方的语言切换器打开相应的 README。
- **设计上注重隐私。** 音频在运行 DSH 的机器上本地处理，绝不会上传。只有模型语言包会在识别前从固定的 Hugging Face 修订版下载；之后所选语言包即可离线工作。

## TinyASR 上游与本插件的对比

以下对比基于[上游 TinyASR README](https://github.com/dkaraush/tinyasr#readme) 和本仓库。上游存储了 39 个 `.tzf.gz` 文件；其当前 Web 客户端提供 38 个语言包，覆盖 75 种语言和变体，这正是本插件支持的集合。

| 能力 | TinyASR 上游 | 此 DSH 插件 |
|---|---|---|
| 语音识别语言 | 38 个当前语言包，覆盖 **75 种语言和文字变体**（仓库中有 39 个 `.tzf.gz` 文件，其中包括当前 Web 客户端未列出的旧版 `en-fa` 语言包） | 通过 38 个 Discover 版本和卡片内下载支持**全部 38 个当前语言包**。安装前选择一个语言包，然后在插件卡片中选择语言即可添加任何其他语言包。 |
| 语言识别 | `tinylid`：78 种口语语言，经 Silero VAD 过滤 | `tinylid` 在当前语言包所含语言之间进行选择，并为极短片段提供原始音频概率回退。 |
| 识别模式 | 实时流式传输，支持部分文本、话语结束检测以及完整上下文的二次处理 | 在浏览器中录音，然后在按下 Stop 后使用完整上下文处理对完整录音进行转录。计时器和自动停止：1、2、3、5 或 10 分钟。 |
| 输出 | 标点符号、大小写、词级时间戳、段落拆分 | 通过 `tinypar` 提供标点符号、大小写和段落拆分；DSH UI 中不显示词级时间戳。 |
| 语音活动检测 | 内置 Silero VAD | Silero VAD 随包提供，并由 TinyASR 和 `tinylid` 使用。 |
| 速度 | 上游基准测试：Apple M5 Pro（4 线程）上约 155× 实时速度，单线程 WASM 约 65× | 在 Apple M1 Pro 上实测：语言包加载约 0.4 秒，3.5 秒的短语约 0.7 秒，125 秒的录音约 7.5 秒。 |
| 运行时 | 带 C API 的 Rust 库，原生多线程、WebAssembly SIMD 和 relaxed SIMD | Node.js worker 中的官方单线程 WebAssembly 构建；安装时无需 Python、Rust 或编译器。 |
| 语言包交付 | 语言包位于仓库 / Hugging Face 中 | 38 个自包含的 Discover 版本携带共享插件代码和资产；所选 `~30–38 MiB` 语言包在激活时或在插件卡片中选择时下载，经 SHA-256 校验并缓存。 |
| 许可证与费用 | Apache-2.0，免费且开源 | GPL-3.0-or-later；无需账户、API 密钥、订阅或按分钟计费的云服务费用。 |

**仍存在的差异：** 此 DSH 集成尚未呈现 TinyASR 的实时部分流式传输、话语结束事件或词级时间戳，并且使用的是单线程 WebAssembly 运行时而非原生多线程。这些是 UI/运行时层面的增强，而非缺少语言覆盖。

## 兼容性

| 组件 | 支持情况 |
|---|---|
| **语音识别** | **全部 38 个当前 TinyASR 语言包——75 种语言和文字变体**；在当前语言包内支持所选语言和自动检测 |
| **界面和文档** | **8 种 DSH 语言：**英语、俄语、简体中文、日语、西班牙语、法语、德语、葡萄牙语 |
| **DeepSeek Harness** | **0.4.1-alpha.2** — 针对此精确版本构建并测试 |
| 声明的范围 | `engines.dsh: ^0.4.0-rc.1`（DSH 在安装时检查） |
| 较旧的 DSH 版本 | 不支持：它们缺少此捆绑包所使用的实验性语音服务和语音 UI |
| 未来的 DSH 0.5+ | 未声明；该捆绑包连接的是实验性的 0.4.1-alpha.2 客户端包，可能需要更新 |
| Node.js | `>=22`；已在 Node `24.22.1` 上测试 |
| 宿主平台 | macOS（已在 Apple Silicon 上测试）；Node.js worker 和 WebAssembly 与平台无关 |

已安装的插件卡片显示 **TinyASR voice input** / **Голосовой ввод TinyASR**。如果 DSH 因不兼容而拒绝该捆绑包，请勿绕过检查：实验性客户端 API 对版本敏感。

## 安装

该仓库既是共享核心包，也是 [`packs/`](packs/) 下的一组语言包版本，还是一个 DSH 插件市场索引（仓库根目录下的 `index.json`）。

### 方案 A — 在 Discover 中选择语言包（推荐）

1. 在 DSH 侧边栏中打开 **Plugins**。
2. 在 **Experimental plugins** 下启用 **Custom plugin indexes**。
3. 打开 **Discover → Add index source** 并输入：

   ```text
   git+https://github.com/rumoz/dsh-tinyasr-voice.git
   ```

   DSH 从默认分支读取 `index.json`。
4. 搜索 **TinyASR**。Discover 会显示 **38 个语言包版本**，每个版本以其包含的语言命名，例如 **TinyASR voice input — English** 或 **TinyASR voice input — Chinese**。
5. 选择包含所需语言的版本并点击 **Install**。确认信息会固定该版本的提交和 `packs/<pack-id>` 源目录。

每个版本都是一个自包含的包，包含共享插件代码和资产以及预先选定的语言包。激活后，所选语言包会自动从固定的 Hugging Face 修订版（或 HF-Mirror）下载，按其 SHA-256 校验并缓存。进度和取消会显示在插件卡片中。无需手动下载。

**安装一个版本即可。** 额外的语言包会在该已安装插件的卡片内添加，因此无需再安装另一个版本。

### 方案 B — 手动添加核心包

克隆仓库（或解压发布归档），然后在 **Plugins → Add plugin** 中选择其根目录：

```bash
git clone https://github.com/rumoz/dsh-tinyasr-voice.git
```

根包安装共享核心，并默认使用 `en-ru-uk` 语言包，该语言包会在激活时自动下载。核心安装大小约为 8 MiB；所选语言包（约 30–38 MiB）会在激活后下载并缓存到包外。若要使用本地克隆从另一个语言包开始，请改为添加 [`packs/`](packs/) 下的相应目录。 英语由独立的 `en` 语言包提供。

最新的打包核心归档附在 [GitHub Releases](https://github.com/rumoz/dsh-tinyasr-voice/releases) 上。请使用已发布的 `SHA256SUMS.txt` 进行校验。

## 使用方法

1. 点击模型选择器和发送按钮之间的 **microphone**（麦克风）。首次使用时，请在 macOS 和 DSH 中允许麦克风访问。如果所选语言包仍在下载，插件卡片会显示进度，语言包就绪后麦克风即可使用。
2. 在插件卡片中选择**语音语言**。会列出全部 75 种 TinyASR 语言和文字变体；保留 `auto` 可在当前语言包内检测语言，或选择特定语言以直接使用该语言包。
3. 如果所选语言的语言包尚未缓存，请打开插件卡片并点击 TinyASR 提供程序卡片上的 **Download and prepare**。你可以选择 Hugging Face、HF-Mirror 或自动选择来源；进度、重试和取消由 DSH 的语音准备控件处理。
4. 开始说话。短于 1.8 秒的片段会用静音填充，以便识别单词命令；混合语言语音在当前语言包的能力范围内处理。
5. 录音时，会显示波形和实时计时器，例如 `0:05 / 10:00`。在最后 30 秒，计时器会变成警告 **“Auto-stop in 0:30”** / **“Автостоп через 0:30”**，每秒更新一次。
6. 点击方形的 **Stop and transcribe** 按钮可提前结束。达到所选限制时，录音会自动停止并进行转录：截至限制的转录文本会插入草稿，录音行会保留一条已到达限制的提示。截止点是提前可见的，绝不会悄无声息。
7. 使用叉号或 `Esc` 取消并丢弃音频。发送前可以编辑插入的文本；DSH 绝不会自动提交。如果在识别期间草稿发生变化，转录文本会被保留，并可在光标处插入。

语言包启动后的首次识别会加载 WebAssembly 运行时和该语言包（在 Apple M1 Pro 上约 0.4 秒）；之后，一个 3.5 秒的短语约 0.7 秒转录完成。一段 125 秒的录音被接受，并在约 7.5 秒内完成端到端转录。一个德语语言包（`fr-de`）按需下载，并成功显式及自动识别了德语语音。

### 设置

打开 **Plugins → TinyASR voice input** 以选择语音语言（全部 75 种语言和变体加上 `auto`）、录音时长（`1`、`2`、`3`、`5` 或 `10` 分钟）、带有实时电平预览的输入设备，并查看提供程序的下载/就绪状态。语言和麦克风会通过 DSH 的语音设置保存到当前配置档案中。时长保存在当前浏览器配置档案中，并应用于下一次录音。

默认语言为 `auto`。若要在不使用 UI 的情况下固定语言，请在 `cordis.patch.yml` 的 `speech-to-text` 行上设置 `language`（任意受支持的语言代码，或 `auto`），然后重新连接/重新加载该行。添加配置档案覆盖项时，请包含完整配置；部分覆盖会替换整个 `config` 并丢失必需字段：

```yaml
- id: speech-to-text
  name: "@deepseek-ai/dsh-experimental-speech-to-text"
  config:
    defaultProvider: tinyasr-local
    autoOrder: [tinyasr-local]
    language: zh-Hans
```

### 语言包缓存

语言包元数据固定在 [`packs.json`](packs.json) 中：来自 `TelegramMessenger/TinyASR` 的 38 个当前语言包，修订版 `cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98`，包含确切的字节大小和 SHA-256 摘要。只有完整下载同时匹配大小和 SHA-256 后，语言包才会被写入。

缓存的语言包位于 `$DSH_HOME/cache/tinyasr-voice/packs`（通常为 `~/.dsh/cache/tinyasr-voice/packs`），并由每个已安装的 TinyASR 版本共享。要添加语言包，请在插件卡片中选择其任意一种语言；下载后，该语言包中的所有语言都可用，无需再次下载。`modelOrigins` 提供程序配置可以限制或扩展下载来源；默认接受 `https://huggingface.co` 和 `https://hf-mirror.com`。

### 录音时长

默认情况下，一段录音最长可达 **10 分钟**。在插件卡片中选择 **Recording duration**：**1、2、3、5 或 10 分钟**。正常使用无需编辑配置文件。该选择存储在浏览器配置档案中（`localStorage`，键为 `dsh.tinyasr-voice.maxDurationSeconds`），应用于下一次录音，并立即驱动可见计时器、自动停止警告、自动停止截止点和允许的 WAV 大小。

部署者可以通过保持以下各项一致来更改可用的最大时长：

- `api-speech-to-text.config.maxDurationSeconds` — 远程和 UI 计时器限制（默认 `600`）；
- `tinyasr-voice.config.maxDurationSeconds` — worker 限制（默认 `600`）；
- `api-speech-to-text.config.maxAudioBytes` — 必须至少为 `maxDurationSeconds * 32000 + 44`（默认 `20971520`，20 MiB）。

计时器和警告会自动读取 Remote 目录，worker 则读取自身配置的限制。如果浏览器偏好设置超过配置的最大值，则有效限制会被限制为目录最大值。更长的录音会保留在浏览器和 Host 内存中，并作为单个 base64 请求传输，因此请谨慎提高硬件限制。

### 更新

从相同的 Discover 源安装较新版本，或拉取仓库/发布包并替换本地捆绑包。兼容性范围会被重新检查。缓存的语言包在各版本之间共享，不会因更新而移除；共享插件代码位于已安装的包内。

## 隐私与安全

- 麦克风采集、重采样至 16 kHz 以及 WAV 编码均在 DSH 客户端中进行。
- WAV 录音仅发送到本地经过身份验证的 DSH Remote 和宿主机本地的 `tinyasr-local` 提供程序。识别代码不会发出网络请求。
- 唯一的网络访问是从配置的 Hugging Face 来源按需下载语言包。在版本被激活或在插件卡片中准备语言包之前，不会下载任何语言模型；语言包缓存后，识别即可离线工作。音频绝不会被发送到任何地方。
- 音频不会写入 DSH 会话日志或任何文件；只有你选择发送的文本才会成为对话的一部分。临时音频保留在内存中，worker 在空闲五分钟后、插件停用时，或在识别被取消时立即退出。
- 该插件在 DSH 内运行受信任的 Host 代码，与每个 DSH 捆绑包一样。请审查 [src/](src/) 中的源代码，或从索引中固定的提交安装。
- 如需报告漏洞，请遵循 [SECURITY.md](SECURITY.md)；请勿在公开 issue 中附带私人音频或凭据。

## 架构与仓库布局

布局遵循 DSH 包约定：编写的运行时文件位于 `src/`，构建后的包导出位于 `lib/`，测试和测试夹具位于 `tests/`，本地化显示元数据位于 `locale/`，生成的语言包版本位于 `packs/`，仓库根目录下为静态插件市场索引。

| 路径 | 用途 |
|---|---|
| [`src/index.js`](src/index.js) | 用于 `ctx.speechToText` 的宿主提供程序 `tinyasr-local`：感知语言包的 worker 生命周期、队列、取消、准备/下载状态、空闲释放和配置的时长。 |
| [`src/packs.js`](src/packs.js) | 固定的语言包目录校验、持久缓存检查、带进度的 HTTP 下载、来源回退、大小和 SHA-256 校验。 |
| [`src/worker.js`](src/worker.js) | 用于所选语言包的 TinyASR C/WebAssembly API 的 Node.js `worker_threads` 桥接：模型加载、语言包内的 `tinylid`、`tinyasr_file_*`、WAV 校验、静音填充。 |
| [`src/voice-ui.client.js`](src/voice-ui.client.js) | 基于 DSH 的 `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.1-alpha.2 客户端的修改版 MIT fork：计时器、30 秒警告、自动停止提示、时长选择器、全部 75 种语言的人类可读名称、八种语言的字符串、按此插件键控的设置。 |
| [`lib/`](lib/) | `npm run build` 的构建输出；已提交，因此 Git/npm 安装无需构建步骤即可工作。包导出指向此处。 |
| [`cordis.patch.yml`](cordis.patch.yml) | 根/核心注册：提供程序配置 `defaultPack: en-ru-uk`、`autoDownload: true`、随附的 `speech-to-text` 和 `api-speech-to-text` 主机以及共享客户端行。 |
| [`packs.json`](packs.json) | 38 个当前上游语言包的固定目录：ID、文件、语言代码、大小、SHA-256 摘要、Hugging Face 修订版和来源。 |
| [`packs/<id>/`](packs/) | 38 个生成的自包含 Discover 版本。每个版本都携带共享插件代码和资产，以及本地化元数据、预览、图标和一个选择 `defaultPack` 以自动下载的补丁。 |
| [`models/`](models/) | 捆绑在核心中的共享 TinyASR 资产：Silero VAD、`tinypar` 和 `tinylid`（gzip，已验证 SHA-256）。语言包不存储在 Git 中。 |
| [`runtime/`](runtime/) | 未修改的上游 TinyASR 10 WebAssembly 构建（SIMD relaxed 和 SIMD fallback）。 |
| [`locale/*.json`](locale/) | 插件管理器中全部八种 DSH 语言的标题与描述：`en`、`ru`、`zh`、`ja`、`es`、`fr`、`de`、`pt`。 |
| [`docs/`](docs/) | 插件预览图片（`preview.webp`）以及由 `meta.detail` 引用的本地化单图详情文档。 |
| [`scripts/build.mjs`](scripts/build.mjs) | 将 `src/*.js` 复制到 `lib/*.js`，并检查客户端标识。 |
| [`scripts/build-variants.mjs`](scripts/build-variants.mjs) | 根据 `packs.json` 重新生成全部 38 个 `packs/<id>/` 版本。 |
| [`scripts/build-index.mjs`](scripts/build-index.mjs) | 从生成的版本和固定的提交构建 Discover `index.json`。 |
| [`scripts/check-client.mjs`](scripts/check-client.mjs) | 对客户端 fork 标记和构建产物新鲜度的静态契约检查。 |
| [`scripts/check-packs.mjs`](scripts/check-packs.mjs) | 校验 38 个语言包的目录、生成的版本、共享核心资产和包含 38 个条目的索引。 |
| [`scripts/check-localization.mjs`](scripts/check-localization.mjs) | 校验八个 locale 文件、八种 README 翻译、语言切换器和单图详情文档。 |
| [`scripts/verify-assets.mjs`](scripts/verify-assets.mjs) | 验证共享模型和 WASM 文件的 SHA-256。 |
| [`scripts/transcribe.mjs`](scripts/transcribe.mjs) | 使用与提供程序相同的 `lib/worker.js` 和语言包缓存的 CLI 诊断工具。 |
| [`tests/provider-smoke.mjs`](tests/provider-smoke.mjs) | 可复现的 RU/EN 测试、语言包路由/未准备状态、排队、空闲释放和取消。 |
| [`tests/pack-download-smoke.mjs`](tests/pack-download-smoke.mjs) | 针对进度、来源回退、SHA-256 拒绝和缓存复用的本地 HTTP 测试。 |
| [`index.json`](index.json) | 用于 Discover 的 DSH 插件市场索引格式 1：38 个固定到某个提交并包含 `engines.dsh` 的语言包版本。 |
| [`.github/workflows/`](.github/workflows/) | 推送/PR 上的 CI 以及标签驱动的发布资产（`.tgz` + `SHA256SUMS.txt`）。 |

### 构建与测试

要求：Node.js 22 或更新版本以及 npm。共享核心没有 npm 运行时依赖。测试套件需要 `en-ru-uk` 和 `en` 语言包；如果存在缓存副本则使用它们，否则从固定修订版下载。

```bash
npm ci
npm run build
npm run check
npm pack
```

`npm run check` 会运行构建、客户端 fork 契约检查、本地化/预览检查、语言包目录/版本检查、共享资产校验和验证、提供程序冒烟测试以及语言包下载测试。要直接诊断一段录音：

```bash
node scripts/transcribe.mjs /absolute/path/recording.wav auto en-ru-uk
node scripts/transcribe.mjs /absolute/path/recording.wav de fr-de
```

输入必须是规范的 16 kHz 单声道 PCM16 WAV。测试验证：RU/EN 自动检测；短命令“Привет!”和“Hello!”；语言包路由和未准备状态；排队、取消、空闲 worker 释放；语言包下载进度、来源回退、SHA-256 拒绝和缓存复用。在 Apple M1 Pro 上进行的手动集成检查还下载了 `fr-de` 语言包，在 `en-ru-uk` 和 `fr-de` 之间切换 worker，并在约 0.6 秒内识别了德语语音。

维护者在添加语言包或发布时重新生成 Discover 版本和索引：

```bash
npm run build:variants
git add packs && git commit -m "chore: regenerate pack editions"
npm run build:index -- --commit "$(git rev-parse HEAD)"
git add index.json && git commit -m "chore: publish pack index"
```

## 限制

- **TinyASR 是 ASR，不是 TTS。** 模型和 `dkaraush/tinyasr` 都不能朗读文本。DSH 有单独的 **Read aloud** 功能，使用 DeepSeek TTS，与此插件无关。
- **每次安装只使用一个 Discover 版本。** 安装一个语言包版本；在其插件卡片中添加更多语言包，而不是再安装第二个版本。全部 38 个当前上游语言包均可用。仓库中的第 39 个旧版 `en-fa.tzf.gz` 文件未被上游当前 Web 客户端列出，也未提供。
- **首次使用新语言包需要下载。** 共享核心很小；每个语言包约 30–38 MiB，会在激活时或在卡片中选择时下载。在语言包缓存之前，需要连接 Hugging Face 或 HF-Mirror 的网络；缓存的语言包可离线工作。所有下载都固定到某个修订版，并通过大小和 SHA-256 校验。
- 单次录音使用插件卡片中选择的时长（**1、2、3、5 或 10 分钟；默认 10**）。达到所选限制时，当前录音会在事先警告和停止后提示的情况下停止；要继续，请再录一段，它会插入到光标处。服务器端上限可按上文所述进行配置。
- 切换到其他 DSH 窗口或隐藏标签页会取消正在进行的录音且不会给出消息。请在切换应用前完成口述。
- 上游 TinyASR 的实时部分流式传输、话语结束自动停止和词级时间戳尚未在此 DSH UI 中呈现。录音会手动停止，或在所选时长结束时停止。
- 计时器、警告、提示、设置和插件卡片字符串已针对 DSH 的全部八种 UI 语言进行了本地化：英语、俄语、简体中文、日语、西班牙语、法语、德语和葡萄牙语。来自 TinyASR 提供程序的宿主错误诊断以俄语书写，并显示在本地化的失败前缀下。
- 该插件使用实验性的 DSH 0.4.1-alpha.2 包和编译后的客户端 fork。DSH 升级需要更新该 fork 并重新运行检查；`engines.dsh` 有意阻止未经核实的 0.5+ 安装。
- 请勿同时启用原版 **Voice Input** 捆绑包（`@deepseek-ai/dsh-experimental-voice-input-bundle`）和此插件：两者都会注册 `speech-to-text` 和 `api-speech-to-text` 行。如果 Voice Input 已启用，请先将其禁用。
- 不暗示获得 DeepSeek 或 Telegram 的官方支持。TinyASR 及其模型采用 Apache-2.0；该插件采用 GPL-3.0-or-later。

## 许可证

该插件在 **GPL-3.0-or-later** 下分发。TinyASR 及其模型/运行时在 **Apache-2.0** 下分发。参见 [LICENSE](LICENSE) 和 [LICENSE.tinyasr](LICENSE.tinyasr)。Silero VAD 为 MIT（[LICENSE.silero-vad](LICENSE.silero-vad)）。浏览器部分是基于 DSH 采用 MIT 许可的语音输入客户端的修改版 fork（[LICENSE.dsh-client-ui-voice-input](LICENSE.dsh-client-ui-voice-input)）；修改内容列于 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

模型来源：[TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR)，修订版 `cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98`。运行时来源：[dkaraush/tinyasr](https://github.com/dkaraush/tinyasr)，提交 `8fe38ebb62eb4a3e20956a19eebe41331d333bcf`。语言包摘要位于 [`packs.json`](packs.json)；共享资产摘要位于 [`models/README.md`](models/README.md) 和 [`runtime/README.md`](runtime/README.md)。

有关发布历史，请参见 [CHANGELOG.md](CHANGELOG.md)；有关开发工作流，请参见 [CONTRIBUTING.md](CONTRIBUTING.md)；有关私下报告漏洞，请参见 [SECURITY.md](SECURITY.md)。
