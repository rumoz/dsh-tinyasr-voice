# dsh-tinyasr-voice

**[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 向けの無料・高速・高精度なローカル音声認識。[75 言語対応の TinyASR ライブラリ](https://github.com/dkaraush/tinyasr) を搭載。このバンドルはロシア語と英語を認識します。インターフェースとドキュメントは 8 つの DSH 言語で利用できます。**

[![CI](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml/badge.svg)](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/rumoz/dsh-tinyasr-voice)](https://github.com/rumoz/dsh-tinyasr-voice/releases)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or-later-blue.svg)](LICENSE)
[![DSH 0.4.0-rc.1](https://img.shields.io/badge/DSH-0.4.0--rc.1-6f7cf6.svg)](#互換性)

[English](README.md) | [Русский](README.ru.md) | [中文](README.zh.md) | 日本語 | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt.md)

![TinyASR 音声入力のプレビュー：DeepSeek Harness の入力欄に音声入力したテキストと送信ボタン横のマイクが表示された様子](docs/preview.webp)

`dsh-tinyasr-voice` は、DSH のメッセージ入力欄にマイクボタンを追加する無料のオープンソースプラグインです。ロシア語または英語でタスクを音声入力し、Stop を押して、下書き内の編集可能な文字起こしを確認してから、ご自身で送信します。音声はお使いのコンピューター上で処理され、クラウドサービスに送信されることはありません。

> コミュニティプラグインです。DeepSeek や Telegram Messenger とは提携しておらず、その承認も受けていません。

## なぜ TinyASR 音声入力なのか？

- **本格的な多言語エンジンをベースにしています。** 上流の TinyASR は、**38 個のコンパクトな INT4 言語パック**（各約 30〜38 MiB）で **75 言語と文字体系のバリアント**をカバーし、依存関係ゼロの Rust/WASM ランタイムと競争力のある精度を備えています。この DSH バンドルには 1 つのパック（`en-ru-uk`）のみが同梱され、現時点ではロシア語と英語の認識を公開しています。
- **無料でオープンソース。** このプラグインは GPL-3.0-or-later ライセンスの下で提供されています。アカウント、API キー、サブスクリプション、分単位のクラウド利用料は不要です。
- **オンデバイスでの高速な認識。** 上流の報告によると、Apple Silicon M5 Pro（4 スレッド）で最大約 155 倍のリアルタイム速度、フルコンテキストモードのシングルスレッド WebAssembly で約 65 倍です。Apple M1 Pro でのローカル実測では、同梱モデルの読み込みに約 0.4 秒、3.5 秒の発話の文字起こしに約 0.7 秒、125 秒の録音に約 7.5 秒かかります。
- **明確で正確なテキスト。** TinyASR は `tinypar` を通じて句読点と大文字化を追加します。上流のモデルカードによると、WER は FLEURS ロシア語で 5.1%、Common Voice 17 ロシア語で 7.6%、FLEURS 英語で 7.8%、Common Voice 17 英語で 13.5% です。当方の再現可能なスモークフィクスチャは、正確な文言どおりに文字起こしされます。
- **音声認識の言語を選択。** 認識は**ロシア語と英語**に対応し、プラグインカードで自動（`auto`）または明示的（`ru` / `en`）に選択できます。同梱の `en-ru-uk` モデルにはウクライナ語の重みも含まれていますが、このプラグインは認識用にロシア語と英語のみを意図的に公開しています。
- **8 言語のインターフェースとドキュメント。** プラグインカードと UI は DSH の言語選択に従い、英語、ロシア語、簡体字中国語、日本語、スペイン語、フランス語、ドイツ語、ポルトガル語でローカライズされています。上の言語スイッチャーから対応する README を開くことができます。
- **設計からプライベート。** 音声は DSH を実行しているマシン上でローカルに処理され、クラウドサービスにアップロードされることはありません。

## TinyASR 上流とこのプラグインの比較

以下の比較は、[上流の TinyASR README](https://github.com/dkaraush/tinyasr#readme) とこのリポジトリのコードに基づいています。この DSH バンドルの範囲を明確にするものです。

| 機能 | TinyASR 上流 | この DSH プラグイン |
|---|---|---|
| 音声認識言語 | 38 個の INT4 パック（各約 30〜38 MiB）で **75 言語と文字体系のバリアント** | 同梱の `en-ru-uk` パック経由で**ロシア語と英語**。このパックにはウクライナ語の重みが含まれていますが公開されていません。他の 37 個のパックは同梱もダウンロードもされません。 |
| 言語識別 | `tinylid`：Silero VAD でフィルタリングされた 78 の話し言葉 | `tinylid` がロシア語と英語の間で選択します（短いクリップ向けの確率フォールバック付き）。 |
| 認識モード | 部分テキスト、発話ターン終了の検出、フルコンテキストの第 2 パスを備えたライブストリーミング | ブラウザーで録音し、Stop 後にフルコンテキストパスで録音全体を文字起こしします。タイマーと自動停止：1、2、3、5、または 10 分。 |
| 出力 | 句読点、大文字化、単語タイムスタンプ、段落分割 | `tinypar` による句読点、大文字化、段落分割。単語タイムスタンプは DSH UI に表示されません。 |
| 音声アクティビティ検出 | 組み込みの Silero VAD | TinyASR と `tinylid` が Silero VAD を使用します。 |
| 速度 | 上流のベンチマーク：Apple M5 Pro（4 スレッド）で約 155 倍のリアルタイム速度、シングルスレッド WASM で約 65 倍 | Apple M1 Pro での実測：モデル読み込み約 0.4 秒、3.5 秒の発話で約 0.7 秒、125 秒の録音で約 7.5 秒。 |
| ランタイム | C API を備えた Rust ライブラリ、ネイティブマルチスレッド、WebAssembly SIMD と relaxed SIMD | Node.js ワーカー内の公式シングルスレッド WebAssembly ビルド。インストール時に Python、Rust、コンパイラーは不要です。 |
| ライセンスと費用 | GPL-3.0-or-later、無料のオープンソース | GPL-3.0-or-later；アカウント、API キー、サブスクリプション、分単位のクラウド利用料は不要です。 |

**これが意味すること：** TinyASR はプロジェクトとして多言語対応ですが、このバンドルが現在含むのは `en-ru-uk` のみで、意図的にロシア語と英語のみを公開しています。TinyASR の言語パックをさらに追加することは、このプラグインにとって自然な次のステップです。上の表は現在の範囲を明確にしています。

## 互換性

| コンポーネント | 対応状況 |
|---|---|
| **音声認識** | **ロシア語と英語**（`auto`、`ru`、`en`）；同梱の TinyASR `en-ru-uk` モデル。上流の TinyASR は追加のパックを通じて 75 言語に対応します。 |
| **インターフェースとドキュメント** | **8 つの DSH 言語：**英語、ロシア語、簡体字中国語、日本語、スペイン語、フランス語、ドイツ語、ポルトガル語 |
| **DeepSeek Harness** | **0.4.0-rc.1** — この正確なバージョンに対してビルドおよびテスト済み |
| 宣言された範囲 | `engines.dsh: ^0.4.0-rc.1`（DSH がインストール時にチェックします） |
| 旧バージョンの DSH リリース | 非対応：このバンドルが使用する実験的な音声サービスと音声 UI がありません |
| 将来の DSH 0.5+ | 宣言されていません。このバンドルは実験的な 0.4.0-rc.1 クライアントパッケージに接続しているため、更新が必要になる場合があります |
| Node.js | `>=22`；Node `24.22.1` でテスト済み |
| ホストプラットフォーム | macOS（Apple Silicon でテスト済み）；Node.js ワーカーと WebAssembly はプラットフォーム非依存です |

インストール済みのプラグインカードには **TinyASR voice input** / **Голосовой ввод TinyASR** と表示されます。DSH が非互換を理由にバンドルを拒否した場合は、チェックを回避しないでください。実験的なクライアント API はバージョンに敏感です。

## インストール

このリポジトリは DSH バンドルとプラグインマーケットのインデックス（リポジトリルートの `index.json`）の両方を兼ねています。

### オプション A — DSH の Discover タブからインストールする（推奨）

1. DSH のサイドバーで **Plugins** を開きます。
2. **Experimental plugins** の下で **Custom plugin indexes** を有効にします。
3. **Discover → Add index source** を開き、次を入力します：

   ```text
   git+https://github.com/rumoz/dsh-tinyasr-voice.git
   ```

   DSH はデフォルトブランチから `index.json` を読み取ります。
4. **TinyASR voice input** を選択し、**Install** をクリックします。確認画面に固定された Git コミットが表示されるので、確認します。

DSH はインストール前に `engines.dsh` を確認します。Git パッケージにはモデルファイルが含まれているため、別途モデルをダウンロードする手順はありません。

### オプション B — バンドルを手動で追加する

リポジトリをクローンする（またはリリースの tarball を展開する）か、**Plugins → Add plugin** でそのルートディレクトリを選択します：

```bash
git clone https://github.com/rumoz/dsh-tinyasr-voice.git
```

ルートディレクトリがバンドルです。`cordis.patch.yml`、`lib/`、`models/`、`runtime/`、`locale/` がすべてその中に含まれます。Python、Rust、コンパイラーは不要です。インストールサイズは約 41 MiB で、その大部分は同梱の TinyASR モデルです。

最新のパッケージ済みアーカイブは [GitHub Releases](https://github.com/rumoz/dsh-tinyasr-voice/releases) に添付されています。公開されている `SHA256SUMS.txt` で検証してください。

## 使い方

1. モデルセレクターと送信ボタンの間にある **microphone**（マイク）をクリックします。初回使用時は、macOS と DSH でマイクへのアクセスを許可します。
2. ロシア語または英語で話します。話されている言語は `tinylid` によって自動検出されます（非常に短いクリップでは生音声の確率フォールバックを使用）。1.8 秒未満のクリップは無音でパディングされ、単語一つのコマンドも認識されます。ロシア語と英語が混ざった発話は、優勢な言語で認識されます。
3. 録音中は、波形と `0:05 / 10:00` のようなライブタイマーが表示されます。最後の 30 秒には、タイマーが警告 **“Auto-stop in 0:30”** / **“Автостоп через 0:30”** に変わり、毎秒更新されます。
4. 四角い **Stop and transcribe** ボタンをクリックすると、途中で終了できます。10 分の上限に達すると、録音は自動的に停止され、文字起こしが行われます。上限までの文字起こしが下書きに挿入され、録音の行には通知 **“Recording limit reached. The transcript up to the limit was inserted into the draft; record again to continue.”**（ロシア語訳を含む）が残ります。したがって、打ち切りは事前に確認でき、決して黙って行われることはありません。
5. 叉号（×）または `Esc` でキャンセルし、音声を破棄します。送信前に挿入されたテキストを編集できます。DSH が自動的に送信することはありません。認識中に下書きが変更された場合、文字起こしは保持され、カーソル位置に挿入できます。

無音や音声のないノイズでは **“No speech recognized”** と表示されます。ワーカーの起動後の最初の認識では、WebAssembly ランタイムとモデルが読み込まれます（Apple M1 Pro で約 0.4 秒）。その後、3.5 秒の発話は約 0.7 秒で文字起こしされます。125 秒の録音は受け付けられ、約 7.5 秒で最後まで文字起こしされました。

### 設定

**Plugins → TinyASR voice input** を開いて、認識言語（`auto`、ロシア語、英語）、録音時間（`1`、`2`、`3`、`5` または `10` 分）、ライブレベルプレビュー付きの入力デバイスを選択し、現在のプロバイダーの状態を確認できます。言語とマイクは DSH の音声設定を通じてアクティブなプロファイルに保存されます。録音時間は現在のブラウザープロファイルに保存され、次の録音に適用されます。

デフォルトの言語は `auto` です。UI を使わずに言語を固定するには、`cordis.patch.yml` の `speech-to-text` 行に `language` を設定し（値は `auto`、`ru`、`en`）、その行を再接続/再読み込みします。プロファイルのオーバーライドを追加する場合は、完全な設定を含めてください。部分的なオーバーライドは `config` 全体を置き換え、必須フィールドを失わせます：

```yaml
- id: speech-to-text
  name: "@deepseek-ai/dsh-experimental-speech-to-text"
  config:
    defaultProvider: tinyasr-local
    autoOrder: [tinyasr-local]
    language: ru
```

### 録音時間

デフォルトでは、1 回の録音は最長 **10 分**です。プラグインカードで **Recording duration** を選択します：**1、2、3、5、または 10 分**。通常の使用では設定ファイルを編集する必要はありません。選択内容はブラウザープロファイル（`localStorage`、キー `dsh.tinyasr-voice.maxDurationSeconds`）に保存され、次の録音に適用されるとともに、表示されるタイマー、自動停止の警告、自動停止の打ち切り、許容される WAV サイズを即座に制御します。

デプロイ担当者は、次の値を同期させることで利用可能な最大録音時間を変更できます：

- `api-speech-to-text.config.maxDurationSeconds` — リモートおよび UI タイマーの上限（デフォルト `600`）；
- `tinyasr-voice.config.maxDurationSeconds` — ワーカーの上限（デフォルト `600`）；
- `api-speech-to-text.config.maxAudioBytes` — 少なくとも `maxDurationSeconds * 32000 + 44` である必要があります（デフォルト `20971520`、20 MiB）。

タイマーと警告は Remote カタログを自動的に読み取り、ワーカーは自身に設定された上限を読み取ります。ブラウザーの設定値が設定済みの最大値を超える場合、有効な上限はカタログの最大値に制限（クランプ）されます。より長い録音はブラウザーと Host のメモリに保持され、1 つの base64 リクエストとして送信されるため、ハードウェアの上限を引き上げる際は注意してください。

### 更新

同じ Discover ソースから新しいバージョンをインストールするか、リポジトリ/リリースをプルしてローカルのバンドルを置き換えます。互換性の範囲が再び確認されます。更新によってキャッシュされたプロファイルは変更されません。モデルはインストール済みパッケージ内にあります。

## プライバシーとセキュリティ

- マイクのキャプチャ、16 kHz へのリサンプリング、WAV エンコードは DSH クライアント内で行われます。
- WAV 録音は、ローカルの認証済み DSH Remote とホストローカルの `tinyasr-local` プロバイダーにのみ送信されます。プロバイダーとワーカー（`src/index.js`、`src/worker.js`）はネットワークリクエストを行いません。
- 音声は DSH のセッションログやファイルには書き込まれません。会話の一部となるのは、送信することを選択したテキストのみです。一時的な音声はメモリに保持され、ワーカーは 5 分間のアイドル後、プラグインの無効化時、または認識がキャンセルされた直後に終了します。
- プラグインは、すべての DSH バンドルと同様に、DSH 内で信頼された Host コードを実行します。[src/](src/) のソースを確認するか、インデックスで固定されたコミットからインストールしてください。
- 脆弱性を報告するには [SECURITY.md](SECURITY.md) に従ってください。公開されている issue に非公開の音声や認証情報を添付しないでください。

## アーキテクチャとリポジトリの構成

構成は DSH のパッケージ規約に従っています。作成したランタイムファイルは `src/`、ビルド済みのパッケージエクスポートは `lib/`、テストとフィクスチャは `tests/`、ローカライズされた表示メタデータは `locale/`、リポジトリルートには静的なプラグインマーケットのインデックスがあります。

| パス | 目的 |
|---|---|
| [`src/index.js`](src/index.js) | `ctx.speechToText` 用のホストプロバイダー `tinyasr-local`：プロバイダー登録、キュー、キャンセル、アイドル時の解放、設定された時間。 |
| [`src/worker.js`](src/worker.js) | TinyASR C/WebAssembly API への Node.js `worker_threads` ブリッジ：モデルの読み込み、`tinylid_detect`/`tinylid_predict`、`tinyasr_file_*`、WAV 検証、無音パディング。 |
| [`src/voice-ui.client.js`](src/voice-ui.client.js) | DSH の `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.0-rc.1 クライアントの改変 MIT フォーク：タイマー、30 秒の警告、自動停止の通知、録音時間セレクター（1/2/3/5/10 分、ブラウザープロファイルごとに永続化）、8 言語の文字列、このプラグインにキー付けされた設定。 |
| [`lib/`](lib/) | `npm run build` のビルド出力。ビルド手順なしで Git/npm からのインストールが動作するようコミットされています。パッケージのエクスポートはここを指します。 |
| [`cordis.patch.yml`](cordis.patch.yml) | プロバイダーを登録し、同梱の `speech-to-text` と `api-speech-to-text` のホスト、およびこのバンドルのクライアントを接続します。標準の `ui-voice-input` 行は、このプラグインのタイマー対応クライアントに置き換えられます。 |
| [`models/`](models/) | 固定バージョンの TinyASR `en-ru-uk` INT4 パック、Silero VAD、`tinypar`、`tinylid`（gzip ファイル、SHA-256 検証済み）。 |
| [`runtime/`](runtime/) | 未変更の上流 TinyASR 10 WebAssembly ビルド（SIMD relaxed と SIMD fallback）。 |
| [`locale/*.json`](locale/) | プラグインマネージャーのすべての 8 つの DSH 言語でのタイトルと説明：`en`、`ru`、`zh`、`ja`、`es`、`fr`、`de`、`pt`。 |
| [`docs/`](docs/) | プラグインのプレビュー画像（`preview.webp`）と、`meta.detail` から参照されるローカライズされた 1 画像の詳細ドキュメント。 |
| [`scripts/build.mjs`](scripts/build.mjs) | `src/*` を `lib/*` にコピーし、クライアントモジュールの id がパッケージ名と一致することを確認します。 |
| [`scripts/check-client.mjs`](scripts/check-client.mjs) | クライアントフォークのマーカーとビルド成果物の鮮度を確認する静的コントラクトチェック。 |
| [`scripts/check-localization.mjs`](scripts/check-localization.mjs) | 8 つの locale ファイル、8 つの README 翻訳、言語スイッチャー、1 画像の詳細ドキュメントを検証します。 |
| [`scripts/verify-assets.mjs`](scripts/verify-assets.mjs) | すべてのモデルファイルと WASM ファイルの SHA-256 を検証します。 |
| [`scripts/transcribe.mjs`](scripts/transcribe.mjs) | プロバイダーと同じ `lib/worker.js` を使用する CLI 診断ツール。 |
| [`tests/provider-smoke.mjs`](tests/provider-smoke.mjs) | 合成 RU/EN フィクスチャ（長いフレーズと短いフレーズ）、キューイング、アイドル時の解放、キャンセルを対象とした再現可能なテスト。 |
| [`index.json`](index.json) | Discover 用の DSH プラグインマーケットインデックス形式 1。バージョンはコミットに固定され、`engines.dsh` を含みます。 |
| [`.github/workflows/`](.github/workflows/) | プッシュ/PR での CI とタグ駆動のリリースアセット（`.tgz` + `SHA256SUMS.txt`）。 |

### ビルドとテスト

要件：Node.js 22 以上と npm。実行時に依存関係は不要です。モデルと WASM はパッケージに同梱されています。

```bash
npm ci
npm run build
npm run check
npm pack
```

`npm run check` は、ビルド、クライアントフォークのコントラクトチェック、ローカライズ/プレビューのチェック、アセットのチェックサム検証、プロバイダーのスモークテストを実行します。録音を直接診断するには：

```bash
node scripts/transcribe.mjs /absolute/path/recording.wav auto
```

入力は標準の 16 kHz モノラル PCM16 WAV である必要があります。テストでは次を検証します：ロシア語と英語の自動検出、短いコマンド「Привет!」と「Hello!」、125 秒の音声が受け付けられて文字起こしされること、キューイング、キャンセル、アイドル状態のワーカーの解放、設定された上限の伝播。

## 制限事項

- **TinyASR は ASR であり、TTS ではありません。** モデルも `dkaraush/tinyasr` もテキストを音読することはできません。DSH には DeepSeek TTS を使用する別の **Read aloud** 機能があり、このプラグインとは無関係です。
- **上流の TinyASR のすべての言語が同梱されているわけではありません。** このプラグインは `en-ru-uk` のみを同梱し、ロシア語と英語を認識します。上流は他の 37 個のパックを通じて 75 言語に対応しています。それらを追加するには、パックの同梱またはオンデマンドダウンロードと検証、およびより広い言語セレクターが必要です。ライブの部分ストリーミングと単語タイムスタンプも、この DSH UI ではまだ表示されていません。
- 1 回の録音は、プラグインカードで選択した時間（**1、2、3、5、または 10 分。デフォルトは 10 分**）を使用します。選択した上限に達すると、事前の警告と停止後の通知とともに現在の録音が停止します。続けるには別の断片を録音すると、カーソル位置に挿入されます。サーバー側の最大値は上記のとおり設定できます。
- DSH のウィンドウから別のアプリに切り替えたり、タブを隠したりすると、アクティブな録音はメッセージなしでキャンセルされます。アプリを切り替える前に音声入力を終えてください。
- タイマー、警告、通知、設定、プラグインカードの文字列は、DSH の 8 つの UI 言語すべて（英語、ロシア語、簡体字中国語、日本語、スペイン語、フランス語、ドイツ語、ポルトガル語）向けにローカライズされています。これらはインターフェースの言語であり、音声認識自体はロシア語と英語のみに対応しています。TinyASR プロバイダーからのホストエラー診断はロシア語で書かれており、ローカライズされた失敗プレフィックスの下に表示されます。
- このプラグインは実験的な DSH 0.4.0-rc.1 パッケージとコンパイル済みのクライアントフォークを使用しています。DSH をアップグレードするには、フォークを更新してチェックを再実行する必要があります。`engines.dsh` は、検証されていない 0.5+ へのインストールを意図的に防ぎます。
- 標準の **Voice Input** バンドル（`@deepseek-ai/dsh-experimental-voice-input-bundle`）とこのプラグインを同時に有効にしないでください。どちらも `speech-to-text` と `api-speech-to-text` の行を登録します。Voice Input が有効な場合は、先に無効にしてください。
- DeepSeek や Telegram による公式サポートは一切示唆されません。TinyASR とそのモデルは GPL-3.0-or-later であり、プラグインも同様に GPL-3.0-or-later です。

## ライセンス

プラグインおよび TinyASR のモデル/ランタイムは **GPL-3.0-or-later** の下で配布されています。[LICENSE](LICENSE) と [LICENSE.tinyasr](LICENSE.tinyasr) を参照してください。Silero VAD は MIT です（[LICENSE.silero-vad](LICENSE.silero-vad)）。ブラウザー側は、MIT ライセンスの DSH 音声入力クライアントの改変フォークです（[LICENSE.dsh-client-ui-voice-input](LICENSE.dsh-client-ui-voice-input)）。改変内容は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) に記載されています。

モデルの出典：[TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR)、リビジョン `7a22af6ecb5b28aab96afb92be6b528b079a4d7d`。ランタイムの出典：[dkaraush/tinyasr](https://github.com/dkaraush/tinyasr)、コミット `39021c5372df3d311c9968583c60331e03ab097b`。正確なダイジェストは [`models/README.md`](models/README.md) と [`runtime/README.md`](runtime/README.md) にあります。

リリース履歴については [CHANGELOG.md](CHANGELOG.md)、開発ワークフローについては [CONTRIBUTING.md](CONTRIBUTING.md)、非公開での脆弱性報告については [SECURITY.md](SECURITY.md) を参照してください。
