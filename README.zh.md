# dsh-tinyasr-voice

**免费、快速、准确的本地语音识别，适用于 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)，由 [75 种语言的 TinyASR 库](https://github.com/dkaraush/tinyasr) 驱动。此捆绑包可识别俄语和英语；界面和文档提供 8 种 DSH 语言版本。**

[![CI](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml/badge.svg)](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/rumoz/dsh-tinyasr-voice)](https://github.com/rumoz/dsh-tinyasr-voice/releases)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or-later-blue.svg)](LICENSE)
[![DSH 0.4.0-rc.1](https://img.shields.io/badge/DSH-0.4.0--rc.1-6f7cf6.svg)](#兼容性)

[English](README.md) | [Русский](README.ru.md) | 中文 | [日本語](README.ja.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt.md)

![TinyASR 语音输入预览：在 DeepSeek Harness 消息输入框中显示口述文字和发送按钮旁高亮的麦克风](docs/preview.webp)

`dsh-tinyasr-voice` 是一个免费的开源插件，为 DSH 的消息输入框添加一个麦克风按钮。用俄语或英语口述任务，按下 Stop，在草稿中检查可编辑的转录文本，然后自行发送。音频在你的计算机上处理，绝不会发送到云服务。

> 社区插件。与 DeepSeek 或 Telegram Messenger 无关联，也未获其认可。

## 为什么选择 TinyASR 语音输入？

- **基于强大的多语言引擎。** 上游 TinyASR 覆盖 **75 种语言和文字变体**，分布在 **38 个紧凑的 INT4 语言包**中（每个约 30–38 MiB），采用零依赖的 Rust/WASM 运行时，并具有有竞争力的准确度。此 DSH 捆绑包仅包含一个语言包——`en-ru-uk`——目前开放俄语和英语识别。
- **免费且开源。** 该插件采用 GPL-3.0-or-later 许可证。无需账户、API 密钥、订阅或按分钟计费的云服务费用。
- **快速的设备端识别。** 上游报告称，在 Apple Silicon M5 Pro（4 线程）上最高可达约 155× 实时速度，而在完整上下文模式下使用单线程 WebAssembly 时约为 65×。在 Apple M1 Pro 上本地实测，加载捆绑的模型约需 0.4 秒，随后一段 3.5 秒的短语约 0.7 秒完成转录，一段 125 秒的录音约需 7.5 秒。
- **清晰、准确的文本。** TinyASR 通过 `tinypar` 添加标点符号和大小写。上游模型卡片报告称，FLEURS 俄语的 WER 为 5.1%，Common Voice 17 俄语为 7.6%，FLEURS 英语为 7.8%，Common Voice 17 英语为 13.5%。我们的可复现冒烟测试夹具均以与预期完全一致的措辞完成转录。
- **选择语音语言。** 识别支持**俄语和英语**，可在插件卡片中自动（`auto`）或显式（`ru` / `en`）选择。捆绑的 `en-ru-uk` 模型还包含乌克兰语权重，但本插件有意仅开放俄语和英语用于识别。
- **界面和文档提供 8 种语言。** 插件卡片和 UI 跟随 DSH 的语言选择，并提供英语、俄语、简体中文、日语、西班牙语、法语、德语和葡萄牙语的本地化版本。使用上方的语言切换器打开相应的 README。
- **设计上注重隐私。** 音频在运行 DSH 的本机上处理，绝不会上传到云服务。

## TinyASR 上游与本插件的对比

以下对比基于[上游 TinyASR README](https://github.com/dkaraush/tinyasr#readme) 以及本仓库中的代码。它明确说明了此 DSH 捆绑包的范围。

| 能力 | TinyASR 上游 | 此 DSH 插件 |
|---|---|---|
| 语音识别语言 | 38 个 INT4 语言包（每个约 30–38 MiB）中的 **75 种语言和文字变体** | 通过捆绑的 `en-ru-uk` 语言包支持**俄语和英语**。该语言包中包含乌克兰语权重但未开放；其余 37 个语言包未捆绑，也不会下载。 |
| 语言识别 | `tinylid`：78 种口语语言，经 Silero VAD 过滤 | `tinylid` 在俄语和英语之间进行选择（另加短片段概率回退）。 |
| 识别模式 | 实时流式传输，支持部分文本、话语结束检测以及完整上下文的二次处理 | 在浏览器中录音，然后在按下 Stop 后使用完整上下文处理对完整录音进行转录。计时器和自动停止：1、2、3、5 或 10 分钟。 |
| 输出 | 标点符号、大小写、词级时间戳、段落拆分 | 通过 `tinypar` 提供标点符号、大小写和段落拆分；DSH UI 中不显示词级时间戳。 |
| 语音活动检测 | 内置 Silero VAD | TinyASR 和 `tinylid` 使用 Silero VAD。 |
| 速度 | 上游基准测试：Apple M5 Pro（4 线程）上约 155× 实时速度，单线程 WASM 约 65× | 在 Apple M1 Pro 上实测：模型加载约 0.4 秒，3.5 秒的短语约 0.7 秒，125 秒的录音约 7.5 秒。 |
| 运行时 | 带 C API 的 Rust 库，原生多线程、WebAssembly SIMD 和 relaxed SIMD | Node.js worker 中的官方单线程 WebAssembly 构建；安装时无需 Python、Rust 或编译器。 |
| 许可证与费用 | GPL-3.0-or-later，免费且开源 | GPL-3.0-or-later；无需账户、API 密钥、订阅或按分钟计费的云服务费用。 |

**这意味着什么：** TinyASR 作为一个项目是多语言的，但此捆绑包目前仅包含 `en-ru-uk`，并且有意只开放俄语和英语。添加更多 TinyASR 语言包是该插件的自然下一步；上表明确列出了当前范围。

## 兼容性

| 组件 | 支持情况 |
|---|---|
| **语音识别** | **俄语和英语**（`auto`、`ru`、`en`）；捆绑的 TinyASR `en-ru-uk` 模型。上游 TinyASR 通过额外语言包支持 75 种语言。 |
| **界面和文档** | **8 种 DSH 语言：**英语、俄语、简体中文、日语、西班牙语、法语、德语、葡萄牙语 |
| **DeepSeek Harness** | **0.4.0-rc.1** — 针对此精确版本构建并测试 |
| 声明的范围 | `engines.dsh: ^0.4.0-rc.1`（DSH 在安装时检查） |
| 较旧的 DSH 版本 | 不支持：它们缺少此捆绑包所使用的实验性语音服务和语音 UI |
| 未来的 DSH 0.5+ | 未声明；该捆绑包连接的是实验性的 0.4.0-rc.1 客户端包，可能需要更新 |
| Node.js | `>=22`；已在 Node `24.22.1` 上测试 |
| 宿主平台 | macOS（已在 Apple Silicon 上测试）；Node.js worker 和 WebAssembly 与平台无关 |

已安装的插件卡片显示 **TinyASR voice input** / **Голосовой ввод TinyASR**。如果 DSH 因不兼容而拒绝该捆绑包，请勿绕过检查：实验性客户端 API 对版本敏感。

## 安装

该仓库既是一个 DSH 捆绑包，也是一个插件市场索引（仓库根目录下的 `index.json`）。

### 方案 A — 从 DSH 的 Discover 标签页安装（推荐）

1. 在 DSH 侧边栏中打开 **Plugins**。
2. 在 **Experimental plugins** 下启用 **Custom plugin indexes**。
3. 打开 **Discover → Add index source** 并输入：

   ```text
   git+https://github.com/rumoz/dsh-tinyasr-voice.git
   ```

   DSH 从默认分支读取 `index.json`。
4. 选择 **TinyASR voice input** 并点击 **Install**。确认信息会显示固定的 Git 提交；确认即可。

DSH 在安装前检查 `engines.dsh`。Git 包中包含模型文件，因此无需单独的模型下载步骤。

### 方案 B — 手动添加捆绑包

克隆仓库（或解压发布压缩包），然后在 **Plugins → Add plugin** 中选择其根目录：

```bash
git clone https://github.com/rumoz/dsh-tinyasr-voice.git
```

根目录就是该捆绑包：`cordis.patch.yml`、`lib/`、`models/`、`runtime/` 和 `locale/` 都在其中。无需 Python、Rust 或编译器。安装大小约为 41 MiB，其中大部分是捆绑的 TinyASR 模型。

最新的打包归档附在 [GitHub Releases](https://github.com/rumoz/dsh-tinyasr-voice/releases) 上。请使用已发布的 `SHA256SUMS.txt` 进行校验。

## 使用方法

1. 点击模型选择器和发送按钮之间的 **microphone**（麦克风）。首次使用时，请在 macOS 和 DSH 中允许麦克风访问。
2. 说俄语或英语。口语语言由 `tinylid` 自动检测（对于极短的片段，使用原始音频概率回退）；短于 1.8 秒的片段会用静音填充，以便识别单词命令。俄语-英语混合语音按主导语言识别。
3. 录音时，会显示波形和实时计时器，例如 `0:05 / 10:00`。在最后 30 秒，计时器会变成警告 **“Auto-stop in 0:30”** / **“Автостоп через 0:30”**，每秒更新一次。
4. 点击方形的 **Stop and transcribe** 按钮可提前结束。达到 10 分钟限制时，录音会自动停止并进行转录：截至限制的转录文本会插入草稿，录音行会保留提示 **“Recording limit reached. The transcript up to the limit was inserted into the draft; record again to continue.”**（包含俄语翻译）。因此，截止点是提前可见的，绝不会悄无声息。
5. 使用叉号或 `Esc` 取消并丢弃音频。发送前可以编辑插入的文本；DSH 绝不会自动提交。如果在识别期间草稿发生变化，转录文本会被保留，并可在光标处插入。

无声或没有语音的噪音会显示 **“No speech recognized”**。worker 启动后的首次识别会加载 WebAssembly 运行时和模型（在 Apple M1 Pro 上约 0.4 秒）；之后，一个 3.5 秒的短语约 0.7 秒转录完成。一段 125 秒的录音被接受，并在约 7.5 秒内完成端到端转录。

### 设置

打开 **Plugins → TinyASR voice input** 以选择识别语言（`auto`、俄语或英语）、录音时长（`1`、`2`、`3`、`5` 或 `10` 分钟）、带有实时电平预览的输入设备，并查看当前提供程序状态。语言和麦克风会通过 DSH 的语音设置保存到当前配置档案中。时长保存在当前浏览器配置档案中，并应用于下一次录音。

默认语言为 `auto`。若要在不使用 UI 的情况下固定语言，请在 `cordis.patch.yml` 的 `speech-to-text` 行上设置 `language`（取值为 `auto`、`ru`、`en`），然后重新连接/重新加载该行。添加配置档案覆盖项时，请包含完整配置；部分覆盖会替换整个 `config` 并丢失必需字段：

```yaml
- id: speech-to-text
  name: "@deepseek-ai/dsh-experimental-speech-to-text"
  config:
    defaultProvider: tinyasr-local
    autoOrder: [tinyasr-local]
    language: ru
```

### 录音时长

默认情况下，一段录音最长可达 **10 分钟**。在插件卡片中选择 **Recording duration**：**1、2、3、5 或 10 分钟**。正常使用无需编辑配置文件。该选择存储在浏览器配置档案中（`localStorage`，键为 `dsh.tinyasr-voice.maxDurationSeconds`），应用于下一次录音，并立即驱动可见计时器、自动停止警告、自动停止截止点和允许的 WAV 大小。

部署者可以通过保持以下各项一致来更改可用的最大时长：

- `api-speech-to-text.config.maxDurationSeconds` — 远程和 UI 计时器限制（默认 `600`）；
- `tinyasr-voice.config.maxDurationSeconds` — worker 限制（默认 `600`）；
- `api-speech-to-text.config.maxAudioBytes` — 必须至少为 `maxDurationSeconds * 32000 + 44`（默认 `20971520`，20 MiB）。

计时器和警告会自动读取 Remote 目录，worker 则读取自身配置的限制。如果浏览器偏好设置超过配置的最大值，则有效限制会被限制为目录最大值。更长的录音会保留在浏览器和 Host 内存中，并作为单个 base64 请求传输，因此请谨慎提高硬件限制。

### 更新

从相同的 Discover 源安装较新版本，或拉取仓库/发布包并替换本地捆绑包。兼容性范围会被重新检查。更新不会修改缓存的配置档案；模型位于已安装的包内。

## 隐私与安全

- 麦克风采集、重采样至 16 kHz 以及 WAV 编码均在 DSH 客户端中进行。
- WAV 录音仅发送到本地经过身份验证的 DSH Remote 和宿主机本地的 `tinyasr-local` 提供程序。提供程序和 worker（`src/index.js`、`src/worker.js`）不会发出网络请求。
- 音频不会写入 DSH 会话日志或任何文件；只有你选择发送的文本才会成为对话的一部分。临时音频保留在内存中，worker 在空闲五分钟后、插件停用时，或在识别被取消时立即退出。
- 该插件在 DSH 内运行受信任的 Host 代码，与每个 DSH 捆绑包一样。请审查 [src/](src/) 中的源代码，或从索引中固定的提交安装。
- 如需报告漏洞，请遵循 [SECURITY.md](SECURITY.md)；请勿在公开 issue 中附带私人音频或凭据。

## 架构与仓库布局

布局遵循 DSH 包约定：编写的运行时文件位于 `src/`，构建后的包导出位于 `lib/`，测试和测试夹具位于 `tests/`，本地化显示元数据位于 `locale/`，仓库根目录下为静态插件市场索引。

| 路径 | 用途 |
|---|---|
| [`src/index.js`](src/index.js) | 用于 `ctx.speechToText` 的宿主提供程序 `tinyasr-local`：提供程序注册、队列、取消、空闲释放、配置的时长。 |
| [`src/worker.js`](src/worker.js) | 连接 TinyASR C/WebAssembly API 的 Node.js `worker_threads` 桥接：模型加载、`tinylid_detect`/`tinylid_predict`、`tinyasr_file_*`、WAV 校验、静音填充。 |
| [`src/voice-ui.client.js`](src/voice-ui.client.js) | 基于 DSH 的 `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.0-rc.1 客户端的修改版 MIT fork：计时器、30 秒警告、自动停止提示、录音时长选择器（1/2/3/5/10 分钟，按浏览器配置档案持久化）、八种语言的字符串、按此插件键控的设置。 |
| [`lib/`](lib/) | `npm run build` 的构建输出；已提交，因此 Git/npm 安装无需构建步骤即可工作。包导出指向此处。 |
| [`cordis.patch.yml`](cordis.patch.yml) | 注册提供程序，并连接随附的 `speech-to-text`、`api-speech-to-text` 主机以及此捆绑包的客户端。原有的 `ui-voice-input` 行被此插件支持计时器的客户端替换。 |
| [`models/`](models/) | 固定版本的 TinyASR `en-ru-uk` INT4 包、Silero VAD、`tinypar`、`tinylid`（gzip 文件，已验证 SHA-256）。 |
| [`runtime/`](runtime/) | 未修改的上游 TinyASR 10 WebAssembly 构建（SIMD relaxed 和 SIMD fallback）。 |
| [`locale/*.json`](locale/) | 插件管理器中全部八种 DSH 语言的标题与描述：`en`、`ru`、`zh`、`ja`、`es`、`fr`、`de`、`pt`。 |
| [`docs/`](docs/) | 插件预览图片（`preview.webp`）以及由 `meta.detail` 引用的本地化单图详情文档。 |
| [`scripts/build.mjs`](scripts/build.mjs) | 将 `src/*` 复制到 `lib/*`，并检查客户端模块 id 是否与包名匹配。 |
| [`scripts/check-client.mjs`](scripts/check-client.mjs) | 对客户端 fork 标记和构建产物新鲜度的静态契约检查。 |
| [`scripts/check-localization.mjs`](scripts/check-localization.mjs) | 校验八个 locale 文件、八种 README 翻译、语言切换器和单图详情文档。 |
| [`scripts/verify-assets.mjs`](scripts/verify-assets.mjs) | 验证所有模型和 WASM 文件的 SHA-256。 |
| [`scripts/transcribe.mjs`](scripts/transcribe.mjs) | 使用与提供程序相同的 `lib/worker.js` 的 CLI 诊断工具。 |
| [`tests/provider-smoke.mjs`](tests/provider-smoke.mjs) | 使用合成 RU/EN 夹具（长短语和短短语）、排队、空闲释放和取消的可复现测试。 |
| [`index.json`](index.json) | 用于 Discover 的 DSH 插件市场索引格式 1；版本固定到某个提交，并包含 `engines.dsh`。 |
| [`.github/workflows/`](.github/workflows/) | 推送/PR 上的 CI 以及标签驱动的发布资产（`.tgz` + `SHA256SUMS.txt`）。 |

### 构建与测试

要求：Node.js 22 或更新版本以及 npm。运行时不需要任何依赖；模型和 WASM 随包提供。

```bash
npm ci
npm run build
npm run check
npm pack
```

`npm run check` 会运行构建、客户端 fork 契约检查、本地化/预览检查、资产校验和验证以及提供程序冒烟测试。要直接诊断一段录音：

```bash
node scripts/transcribe.mjs /absolute/path/recording.wav auto
```

输入必须是规范的 16 kHz 单声道 PCM16 WAV。测试验证：俄语和英语自动检测；短命令“Привет!”和“Hello!”；125 秒音频被接受并转录；排队、取消、空闲 worker 释放以及配置限制的传播。

## 限制

- **TinyASR 是 ASR，不是 TTS。** 模型和 `dkaraush/tinyasr` 都不能朗读文本。DSH 有单独的 **Read aloud** 功能，使用 DeepSeek TTS，与此插件无关。
- **并非所有上游 TinyASR 语言都已捆绑。** 该插件仅附带 `en-ru-uk` 并识别俄语和英语；上游通过另外 37 个语言包支持 75 种语言。添加这些语言需要捆绑或按需下载并验证这些语言包，以及更广泛的语言选择器。实时部分流式传输和词级时间戳也尚未在此 DSH UI 中呈现。
- 单次录音使用插件卡片中选择的时长（**1、2、3、5 或 10 分钟；默认 10**）。达到所选限制时，当前录音会在事先警告和停止后提示的情况下停止；要继续，请再录一段，它会插入到光标处。服务器端上限可按上文所述进行配置。
- 切换到其他 DSH 窗口或隐藏标签页会取消正在进行的录音且不会给出消息。请在切换应用前完成口述。
- 计时器、警告、提示、设置和插件卡片字符串已针对 DSH 的全部八种 UI 语言进行了本地化：英语、俄语、简体中文、日语、西班牙语、法语、德语和葡萄牙语。这些是界面语言；语音识别本身仅支持俄语和英语。来自 TinyASR 提供程序的宿主错误诊断以俄语书写，并显示在本地化的失败前缀下。
- 该插件使用实验性的 DSH 0.4.0-rc.1 包和编译后的客户端 fork。DSH 升级需要更新该 fork 并重新运行检查；`engines.dsh` 有意阻止未经核实的 0.5+ 安装。
- 请勿同时启用原版 **Voice Input** 捆绑包（`@deepseek-ai/dsh-experimental-voice-input-bundle`）和此插件：两者都会注册 `speech-to-text` 和 `api-speech-to-text` 行。如果 Voice Input 已启用，请先将其禁用。
- 不暗示获得 DeepSeek 或 Telegram 的官方支持。TinyASR 及其模型采用 GPL-3.0-or-later；该插件同样采用 GPL-3.0-or-later。

## 许可证

该插件以及 TinyASR 模型/运行时在 **GPL-3.0-or-later** 下分发。参见 [LICENSE](LICENSE) 和 [LICENSE.tinyasr](LICENSE.tinyasr)。Silero VAD 为 MIT（[LICENSE.silero-vad](LICENSE.silero-vad)）。浏览器部分是基于 DSH 采用 MIT 许可的语音输入客户端的修改版 fork（[LICENSE.dsh-client-ui-voice-input](LICENSE.dsh-client-ui-voice-input)）；修改内容列于 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

模型来源：[TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR)，修订版 `7a22af6ecb5b28aab96afb92be6b528b079a4d7d`。运行时来源：[dkaraush/tinyasr](https://github.com/dkaraush/tinyasr)，提交 `39021c5372df3d311c9968583c60331e03ab097b`。确切的摘要位于 [`models/README.md`](models/README.md) 和 [`runtime/README.md`](runtime/README.md)。

有关发布历史，请参见 [CHANGELOG.md](CHANGELOG.md)；有关开发工作流，请参见 [CONTRIBUTING.md](CONTRIBUTING.md)；有关私下报告漏洞，请参见 [SECURITY.md](SECURITY.md)。
