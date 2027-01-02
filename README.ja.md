# dsh-tinyasr-voice

**[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 向けの無料・高速・高精度なローカル音声認識。[75 言語対応の TinyASR ライブラリ](https://github.com/dkaraush/tinyasr) を搭載。Discover でインストール前に言語パックを選択するか、プラグインカードでさらにパックを追加できます。インターフェースとドキュメントは 8 つの DSH 言語で利用できます。**

[![CI](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml/badge.svg)](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/rumoz/dsh-tinyasr-voice)](https://github.com/rumoz/dsh-tinyasr-voice/releases)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or-later-blue.svg)](LICENSE)
[![DSH 0.4.1-alpha.2](https://img.shields.io/badge/DSH-0.4.1--alpha.2-6f7cf6.svg)](#互換性)

[English](README.md) | [Русский](README.ru.md) | [中文](README.zh.md) | 日本語 | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt.md)

![TinyASR 音声入力のプレビュー：DeepSeek Harness の入力欄に音声入力したテキストと送信ボタン横のマイクが表示された様子](docs/preview.webp)

`dsh-tinyasr-voice` は、DSH のメッセージ入力欄にマイクボタンを追加する無料のオープンソースプラグインです。**現行の TinyASR 言語パック 38 個すべて（75 言語と文字体系のバリアント）に対応しています。** Discover でインストール前に言語パックのエディションを選択するか、任意のエディションをインストールして後からプラグインカードでパックを追加できます。インストール済みの言語で音声入力し、Stop を押して、下書き内の編集可能な文字起こしを確認してから、ご自身で送信します。

**事前に選択されたパックが言語を削除したり無効にしたりすることはありません。** それは最初にダウンロードするパックを決めるだけです。そのパック内のすべての言語は利用可能なままで、プラグインカードで選択できます。たとえば、`en-ru-uk` はロシア語とウクライナ語を利用可能にし、英語は専用の `en` パックで提供されます。パックがキャッシュされた後は、言語の切り替えに追加のダウンロードは不要です。どのエディションも同じ方法で他のすべてのパックを追加できます。

> コミュニティプラグインです。DeepSeek や Telegram Messenger とは提携しておらず、その承認も受けていません。

## なぜ TinyASR 音声入力なのか？

- **75 言語を 1 つのプラグインで。** 上流の TinyASR は、75 言語と文字体系のバリアントをカバーする現行の INT4 言語パック 38 個（各約 30〜38 MiB）を提供しています。この DSH プラグインはそのすべてのパックを提供します。インストール前にエディションを選択するか、プラグインカードで言語を切り替えて追加のパックをダウンロードできます。
- **無料でオープンソース。** このプラグインは GPL-3.0-or-later ライセンスの下で提供されています。アカウント、API キー、サブスクリプション、分単位のクラウド利用料は不要です。
- **オンデバイスでの高速な認識。** 上流の報告によると、Apple Silicon M5 Pro（4 スレッド）で最大約 155 倍のリアルタイム速度、フルコンテキストモードのシングルスレッド WebAssembly で約 65 倍です。Apple M1 Pro でのローカル実測では、パックの読み込みに約 0.4 秒、3.5 秒の発話の文字起こしに約 0.7 秒、125 秒の録音に約 7.5 秒かかります。
- **明確で正確なテキスト。** TinyASR は `tinypar` を通じて句読点と大文字化を追加します。上流のモデルカードによると、WER は FLEURS ロシア語で 5.1%、Common Voice 17 ロシア語で 7.6%、FLEURS 英語で 5.8%、Common Voice 17 英語で 9.9% です。上流の[ベンチマーク](https://dkaraush.github.io/tinyasr/benchmark.html)はすべての言語パックを対象としています。
- **対応する任意の言語を選択。** プラグインカードには 75 言語とバリアントすべてが一覧表示されます。パックがまだキャッシュされていない言語を選択すると、プロバイダーカードに **Download and prepare** が表示され、ソースの選択（Hugging Face / HF-Mirror）、実測された進捗、キャンセルが利用できます。パックは SHA-256 で検証され、キャッシュされて再利用されます。
- **8 言語のインターフェースとドキュメント。** プラグインカードと UI は DSH の言語選択に従い、英語、ロシア語、簡体字中国語、日本語、スペイン語、フランス語、ドイツ語、ポルトガル語でローカライズされています。上の言語スイッチャーから対応する README を開くことができます。
- **設計からプライベート。** 音声は DSH を実行しているマシン上でローカルに処理され、アップロードされることはありません。認識前に固定された Hugging Face リビジョンからダウンロードされるのはモデルパックのみです。その後、選択したパックはオフラインで動作します。

## TinyASR 上流とこのプラグインの比較

この比較は、[上流の TinyASR README](https://github.com/dkaraush/tinyasr#readme) とこのリポジトリに基づいています。上流は 39 個の `.tzf.gz` ファイルを保持していますが、現在の Web クライアントが公開しているのは 75 言語とバリアントをカバーする 38 個のパックであり、これがこのプラグインが対応するセットです。

| 機能 | TinyASR 上流 | この DSH プラグイン |
|---|---|---|
| 音声認識言語 | **75 言語と文字体系のバリアント**をカバーする現行のパック 38 個（リポジトリには 39 個の `.tzf.gz` ファイルがあり、現在の Web クライアントに掲載されていないレガシーの `en-fa` パックを含む） | 38 個の Discover エディションとカード内ダウンロード経由で**現行パック 38 個すべて**に対応。インストール前に 1 つのパックを選択し、その後はプラグインカードで言語を選択して他の任意のパックを追加できます。 |
| 言語識別 | `tinylid`：Silero VAD でフィルタリングされた 78 の話し言葉 | `tinylid` がアクティブなパック内の言語から選択します（非常に短いクリップ向けの生音声確率フォールバック付き）。 |
| 認識モード | 部分テキスト、発話ターン終了の検出、フルコンテキストの第 2 パスを備えたライブストリーミング | ブラウザーで録音し、Stop 後にフルコンテキストパスで録音全体を文字起こしします。タイマーと自動停止：1、2、3、5、または 10 分。 |
| 出力 | 句読点、大文字化、単語タイムスタンプ、段落分割 | `tinypar` による句読点、大文字化、段落分割。単語タイムスタンプは DSH UI に表示されません。 |
| 音声アクティビティ検出 | 組み込みの Silero VAD | Silero VAD は同梱され、TinyASR と `tinylid` が使用します。 |
| 速度 | 上流のベンチマーク：Apple M5 Pro（4 スレッド）で約 155 倍のリアルタイム速度、シングルスレッド WASM で約 65 倍 | Apple M1 Pro での実測：パック読み込み約 0.4 秒、3.5 秒の発話で約 0.7 秒、125 秒の録音で約 7.5 秒。 |
| ランタイム | C API を備えた Rust ライブラリ、ネイティブマルチスレッド、WebAssembly SIMD と relaxed SIMD | Node.js ワーカー内の公式シングルスレッド WebAssembly ビルド。インストール時に Python、Rust、コンパイラーは不要です。 |
| パックの配布 | 言語パックはリポジトリ / Hugging Face に置かれています | 自己完結型の Discover エディション 38 個が共有プラグインコードとアセットを保持します。選択した `~30–38 MiB` のパックは、アクティブ化時またはプラグインカードで選択したときにダウンロードされ、SHA-256 で検証されてキャッシュされます。 |
| ライセンスと費用 | Apache-2.0、無料のオープンソース | GPL-3.0-or-later；アカウント、API キー、サブスクリプション、分単位のクラウド利用料は不要です。 |

**残っている違い：** この DSH 統合は、TinyASR のライブ部分ストリーミング、発話ターン終了イベント、単語タイムスタンプをまだ表示しておらず、ネイティブマルチスレッドではなくシングルスレッドの WebAssembly ランタイムを使用しています。これらは UI/ランタイムの強化であり、言語カバレッジの不足ではありません。

## 互換性

| コンポーネント | 対応状況 |
|---|---|
| **音声認識** | **現行の TinyASR パック 38 個すべて（75 言語と文字体系のバリアント）**；アクティブなパック内での選択言語と自動検出 |
| **インターフェースとドキュメント** | **8 つの DSH 言語：**英語、ロシア語、簡体字中国語、日本語、スペイン語、フランス語、ドイツ語、ポルトガル語 |
| **DeepSeek Harness** | **0.4.1-alpha.2** — この正確なバージョンに対してビルドおよびテスト済み |
| 宣言された範囲 | `engines.dsh: ^0.4.0-rc.1`（DSH がインストール時にチェックします） |
| 旧バージョンの DSH リリース | 非対応：このバンドルが使用する実験的な音声サービスと音声 UI がありません |
| 将来の DSH 0.5+ | 宣言されていません。このバンドルは実験的な 0.4.1-alpha.2 クライアントパッケージに接続しているため、更新が必要になる場合があります |
| Node.js | `>=22`；Node `24.22.1` でテスト済み |
| ホストプラットフォーム | macOS（Apple Silicon でテスト済み）；Node.js ワーカーと WebAssembly はプラットフォーム非依存です |

インストール済みのプラグインカードには **TinyASR voice input** / **Голосовой ввод TinyASR** と表示されます。DSH が非互換を理由にバンドルを拒否した場合は、チェックを回避しないでください。実験的なクライアント API はバージョンに敏感です。

## インストール

このリポジトリは、共有コアパッケージであり、[`packs/`](packs/) 配下の言語パックエディション群であり、DSH プラグインマーケットのインデックス（リポジトリルートの `index.json`）でもあります。

### オプション A — Discover で言語パックを選択する（推奨）

1. DSH のサイドバーで **Plugins** を開きます。
2. **Experimental plugins** の下で **Custom plugin indexes** を有効にします。
3. **Discover → Add index source** を開き、次を入力します：

   ```text
   git+https://github.com/rumoz/dsh-tinyasr-voice.git
   ```

   DSH はデフォルトブランチから `index.json` を読み取ります。
4. **TinyASR** を検索します。Discover には **38 個の言語パックエディション**が表示され、それぞれに含まれる言語がタイトルに示されます。例：**TinyASR voice input — English**、**TinyASR voice input — Chinese**。
5. 必要な言語のエディションを選択し、**Install** をクリックします。確認画面でそのエディションのコミットと `packs/<pack-id>` ソースディレクトリが固定されます。

各エディションは、共有プラグインコードとアセット、および事前に選択されたパックを含む自己完結型パッケージです。アクティブ化後、選択したパックは固定された Hugging Face リビジョン（または HF-Mirror）から自動的にダウンロードされ、SHA-256 と照合されてキャッシュされます。進捗とキャンセルはプラグインカードに表示されます。手動ダウンロードは不要です。

**エディションは 1 つだけインストールしてください。** 追加の言語パックは、そのインストール済みプラグインのカード内で追加されるため、別のエディションを並行してインストールする必要はありません。

### オプション B — コアバンドルを手動で追加する

リポジトリをクローンする（またはリリースアーカイブを展開する）か、**Plugins → Add plugin** でそのルートディレクトリを選択します：

```bash
git clone https://github.com/rumoz/dsh-tinyasr-voice.git
```

ルートパッケージは共有コアをインストールし、`en-ru-uk` パックをデフォルトとします。このパックはアクティブ化時に自動的にダウンロードされます。コアのインストールサイズは約 8 MiB で、選択した言語パック（約 30〜38 MiB）はアクティブ化後にダウンロードされ、パッケージ外にキャッシュされます。ローカルクローンから別のパックで開始する場合は、代わりに [`packs/`](packs/) の対応するディレクトリを追加してください。 英語は専用の `en` パックで提供されます。

最新のパッケージ済みコアアーカイブは [GitHub Releases](https://github.com/rumoz/dsh-tinyasr-voice/releases) に添付されています。公開されている `SHA256SUMS.txt` で検証してください。

## 使い方

1. モデルセレクターと送信ボタンの間にある **microphone**（マイク）をクリックします。初回使用時は、macOS と DSH でマイクへのアクセスを許可します。選択したパックがまだダウンロード中の場合、プラグインカードに進捗が表示され、準備が整うとマイクが使用可能になります。
2. プラグインカードで**音声言語**を選択します。TinyASR の 75 言語と文字体系のバリアントすべてが一覧表示されます。アクティブなパック内で言語を検出するには `auto` のままにし、特定の言語を選択してそのパックを直接使用することもできます。
3. 選択した言語のパックがまだキャッシュされていない場合は、プラグインカードを開き、TinyASR プロバイダーカードの **Download and prepare** をクリックします。Hugging Face、HF-Mirror、または自動ソース選択を選べます。進捗、再試行、キャンセルは DSH の音声準備コントロールによって処理されます。
4. 話します。1.8 秒未満のクリップは無音でパディングされ、単語一つのコマンドも認識されます。混在言語の発話は、アクティブなパックの範囲内で処理されます。
5. 録音中は、波形と `0:05 / 10:00` のようなライブタイマーが表示されます。最後の 30 秒には、タイマーが警告 **“Auto-stop in 0:30”** / **“Автостоп через 0:30”** に変わり、毎秒更新されます。
6. 四角い **Stop and transcribe** ボタンをクリックすると、途中で終了できます。選択した上限に達すると、録音は自動的に停止され、文字起こしが行われます。上限までの文字起こしが下書きに挿入され、録音の行には上限に達したことを知らせる通知が残ります。打ち切りは事前に確認でき、決して黙って行われることはありません。
7. 叉号（×）または `Esc` でキャンセルし、音声を破棄します。送信前に挿入されたテキストを編集できます。DSH が自動的に送信することはありません。認識中に下書きが変更された場合、文字起こしは保持され、カーソル位置に挿入できます。

パックの起動後の最初の認識では、WebAssembly ランタイムとそのパックが読み込まれます（Apple M1 Pro で約 0.4 秒）。その後、3.5 秒の発話は約 0.7 秒で文字起こしされます。125 秒の録音は受け付けられ、約 7.5 秒で最後まで文字起こしされました。ドイツ語パック（`fr-de`）もオンデマンドでダウンロードされ、明示指定と自動検出の両方でドイツ語音声を認識しました。

### 設定

**Plugins → TinyASR voice input** を開いて、音声言語（75 言語とバリアントすべてに `auto` を加えたもの）、録音時間（`1`、`2`、`3`、`5` または `10` 分）、ライブレベルプレビュー付きの入力デバイスを選択し、プロバイダーのダウンロード/準備状態を確認できます。言語とマイクは DSH の音声設定を通じてアクティブなプロファイルに保存されます。録音時間は現在のブラウザープロファイルに保存され、次の録音に適用されます。

デフォルトの言語は `auto` です。UI を使わずに言語を固定するには、`cordis.patch.yml` の `speech-to-text` 行に `language` を設定し（対応する任意の言語コード、または `auto`）、その行を再接続/再読み込みします。プロファイルのオーバーライドを追加する場合は、完全な設定を含めてください。部分的なオーバーライドは `config` 全体を置き換え、必須フィールドを失わせます：

```yaml
- id: speech-to-text
  name: "@deepseek-ai/dsh-experimental-speech-to-text"
  config:
    defaultProvider: tinyasr-local
    autoOrder: [tinyasr-local]
    language: ja
```

### 言語パックのキャッシュ

パックのメタデータは [`packs.json`](packs.json) に固定されています：`TelegramMessenger/TinyASR` の現行パック 38 個、リビジョン `cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98`、正確なバイトサイズと SHA-256 ダイジェスト付きです。パックは、ダウンロード全体がサイズと SHA-256 の両方に一致した後にのみ書き込まれます。

キャッシュされたパックは `$DSH_HOME/cache/tinyasr-voice/packs`（通常は `~/.dsh/cache/tinyasr-voice/packs`）に置かれ、インストールされているすべての TinyASR エディションで共有されます。パックを追加するには、プラグインカードでその言語のいずれかを選択します。ダウンロード後は、そのパック内のすべての言語が追加のダウンロードなしで利用可能になります。`modelOrigins` プロバイダー設定でダウンロード元を制限または拡張できます。デフォルトでは `https://huggingface.co` と `https://hf-mirror.com` の両方が受け入れられます。

### 録音時間

デフォルトでは、1 回の録音は最長 **10 分**です。プラグインカードで **Recording duration** を選択します：**1、2、3、5、または 10 分**。通常の使用では設定ファイルを編集する必要はありません。選択内容はブラウザープロファイル（`localStorage`、キー `dsh.tinyasr-voice.maxDurationSeconds`）に保存され、次の録音に適用されるとともに、表示されるタイマー、自動停止の警告、自動停止の打ち切り、許容される WAV サイズを即座に制御します。

デプロイ担当者は、次の値を同期させることで利用可能な最大録音時間を変更できます：

- `api-speech-to-text.config.maxDurationSeconds` — リモートおよび UI タイマーの上限（デフォルト `600`）；
- `tinyasr-voice.config.maxDurationSeconds` — ワーカーの上限（デフォルト `600`）；
- `api-speech-to-text.config.maxAudioBytes` — 少なくとも `maxDurationSeconds * 32000 + 44` である必要があります（デフォルト `20971520`、20 MiB）。

タイマーと警告は Remote カタログを自動的に読み取り、ワーカーは自身に設定された上限を読み取ります。ブラウザーの設定値が設定済みの最大値を超える場合、有効な上限はカタログの最大値に制限（クランプ）されます。より長い録音はブラウザーと Host のメモリに保持され、1 つの base64 リクエストとして送信されるため、ハードウェアの上限を引き上げる際は注意してください。

### 更新

同じ Discover ソースから新しいバージョンをインストールするか、リポジトリ/リリースをプルしてローカルのバンドルを置き換えます。互換性の範囲が再び確認されます。キャッシュされた言語パックはバージョン間で共有され、更新によって削除されません。共有プラグインコードはインストール済みパッケージ内にあります。

## プライバシーとセキュリティ

- マイクのキャプチャ、16 kHz へのリサンプリング、WAV エンコードは DSH クライアント内で行われます。
- WAV 録音は、ローカルの認証済み DSH Remote とホストローカルの `tinyasr-local` プロバイダーにのみ送信されます。認識コードはネットワークリクエストを行いません。
- ネットワークアクセスは、設定された Hugging Face ダウンロード元からのオンデマンドの言語パックダウンロードのみです。エディションがアクティブ化されるか、プラグインカードで言語パックが準備されるまで、言語モデルはダウンロードされません。パックがキャッシュされた後は、認識はオフラインで動作します。音声はどこにも送信されません。
- 音声は DSH のセッションログやファイルには書き込まれません。会話の一部となるのは、送信することを選択したテキストのみです。一時的な音声はメモリに保持され、ワーカーは 5 分間のアイドル後、プラグインの無効化時、または認識がキャンセルされた直後に終了します。
- プラグインは、すべての DSH バンドルと同様に、DSH 内で信頼された Host コードを実行します。[src/](src/) のソースを確認するか、インデックスで固定されたコミットからインストールしてください。
- 脆弱性を報告するには [SECURITY.md](SECURITY.md) に従ってください。公開されている issue に非公開の音声や認証情報を添付しないでください。

## アーキテクチャとリポジトリの構成

構成は DSH のパッケージ規約に従っています。作成したランタイムファイルは `src/`、ビルド済みのパッケージエクスポートは `lib/`、テストとフィクスチャは `tests/`、ローカライズされた表示メタデータは `locale/`、生成された言語パックエディションは `packs/`、リポジトリルートには静的なプラグインマーケットのインデックスがあります。

| パス | 目的 |
|---|---|
| [`src/index.js`](src/index.js) | `ctx.speechToText` 用のホストプロバイダー `tinyasr-local`：パックを認識するワーカーのライフサイクル、キュー、キャンセル、準備/ダウンロード状態、アイドル時の解放、設定された時間。 |
| [`src/packs.js`](src/packs.js) | 固定パックカタログの検証、永続キャッシュの確認、進捗付き HTTP ダウンロード、ダウンロード元のフォールバック、サイズと SHA-256 の検証。 |
| [`src/worker.js`](src/worker.js) | 選択したパック用の TinyASR C/WebAssembly API への Node.js `worker_threads` ブリッジ：モデルの読み込み、パック内の `tinylid`、`tinyasr_file_*`、WAV 検証、無音パディング。 |
| [`src/voice-ui.client.js`](src/voice-ui.client.js) | DSH の `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.1-alpha.2 クライアントの改変 MIT フォーク：タイマー、30 秒の警告、自動停止の通知、録音時間セレクター、75 言語すべての人間が読める名前、8 言語の文字列、このプラグインにキー付けされた設定。 |
| [`lib/`](lib/) | `npm run build` のビルド出力。ビルド手順なしで Git/npm からのインストールが動作するようコミットされています。パッケージのエクスポートはここを指します。 |
| [`cordis.patch.yml`](cordis.patch.yml) | ルート/コアの登録：プロバイダー設定 `defaultPack: en-ru-uk`、`autoDownload: true`、同梱の `speech-to-text` と `api-speech-to-text` のホスト、および共有クライアント行。 |
| [`packs.json`](packs.json) | 現行の上流言語パック 38 個の固定カタログ：ID、ファイル、言語コード、サイズ、SHA-256 ダイジェスト、Hugging Face リビジョン、ダウンロード元。 |
| [`packs/<id>/`](packs/) | 生成された自己完結型の Discover エディション 38 個。それぞれが共有プラグインコードとアセットに加え、ローカライズ済みメタデータ、プレビュー、アイコン、および自動ダウンロード用に `defaultPack` を選択するパッチを保持します。 |
| [`models/`](models/) | コアに同梱された共有 TinyASR アセット：Silero VAD、`tinypar`、`tinylid`（gzip、SHA-256 検証済み）。言語パックは Git に保存されません。 |
| [`runtime/`](runtime/) | 未変更の上流 TinyASR 10 WebAssembly ビルド（SIMD relaxed と SIMD fallback）。 |
| [`locale/*.json`](locale/) | プラグインマネージャーのすべての 8 つの DSH 言語でのタイトルと説明：`en`、`ru`、`zh`、`ja`、`es`、`fr`、`de`、`pt`。 |
| [`docs/`](docs/) | プラグインのプレビュー画像（`preview.webp`）と、`meta.detail` から参照されるローカライズされた 1 画像の詳細ドキュメント。 |
| [`scripts/build.mjs`](scripts/build.mjs) | `src/*.js` を `lib/*.js` にコピーし、クライアントの同一性を確認します。 |
| [`scripts/build-variants.mjs`](scripts/build-variants.mjs) | `packs.json` から `packs/<id>/` の 38 エディションすべてを再生成します。 |
| [`scripts/build-index.mjs`](scripts/build-index.mjs) | 生成されたエディションと固定コミットから Discover の `index.json` をビルドします。 |
| [`scripts/check-client.mjs`](scripts/check-client.mjs) | クライアントフォークのマーカーとビルド成果物の鮮度を確認する静的コントラクトチェック。 |
| [`scripts/check-packs.mjs`](scripts/check-packs.mjs) | 38 パックのカタログ、生成されたエディション、共有コアアセット、38 エントリのインデックスを検証します。 |
| [`scripts/check-localization.mjs`](scripts/check-localization.mjs) | 8 つの locale ファイル、8 つの README 翻訳、言語スイッチャー、1 画像の詳細ドキュメントを検証します。 |
| [`scripts/verify-assets.mjs`](scripts/verify-assets.mjs) | 共有モデルファイルと WASM ファイルの SHA-256 を検証します。 |
| [`scripts/transcribe.mjs`](scripts/transcribe.mjs) | プロバイダーと同じ `lib/worker.js` とパックキャッシュを使用する CLI 診断ツール。 |
| [`tests/provider-smoke.mjs`](tests/provider-smoke.mjs) | 再現可能な RU/EN テスト、パックのルーティング/未準備状態、キューイング、アイドル時の解放、キャンセル。 |
| [`tests/pack-download-smoke.mjs`](tests/pack-download-smoke.mjs) | 進捗、ダウンロード元のフォールバック、SHA-256 の拒否、キャッシュの再利用を対象としたローカル HTTP テスト。 |
| [`index.json`](index.json) | Discover 用の DSH プラグインマーケットインデックス形式 1：コミットに固定され `engines.dsh` を含む 38 個の言語パックエディション。 |
| [`.github/workflows/`](.github/workflows/) | プッシュ/PR での CI とタグ駆動のリリースアセット（`.tgz` + `SHA256SUMS.txt`）。 |

### ビルドとテスト

要件：Node.js 22 以上と npm。共有コアには npm の実行時依存関係はありません。テストスイートには `en-ru-uk` と `en` のパックが必要です。キャッシュされたコピーがあればそれを使用し、なければ固定リビジョンからダウンロードします。

```bash
npm ci
npm run build
npm run check
npm pack
```

`npm run check` は、ビルド、クライアントフォークのコントラクトチェック、ローカライズ/プレビューのチェック、パックカタログ/エディションのチェック、共有アセットのチェックサム検証、プロバイダーのスモークテスト、パックダウンロードテストを実行します。録音を直接診断するには：

```bash
node scripts/transcribe.mjs /absolute/path/recording.wav auto en-ru-uk
node scripts/transcribe.mjs /absolute/path/recording.wav de fr-de
```

入力は標準の 16 kHz モノラル PCM16 WAV である必要があります。テストでは次を検証します：RU/EN の自動検出、短いコマンド「Привет!」と「Hello!」、パックのルーティングと未準備状態、キューイング、キャンセル、アイドル状態のワーカーの解放、パックダウンロードの進捗、ダウンロード元のフォールバック、SHA-256 の拒否、キャッシュの再利用。Apple M1 Pro での手動統合チェックでは、`fr-de` パックもダウンロードされ、`en-ru-uk` と `fr-de` の間でワーカーが切り替えられ、ドイツ語音声が約 0.6 秒で認識されました。

メンテナーは、パックの追加やリリース時に Discover エディションとインデックスを再生成します：

```bash
npm run build:variants
git add packs && git commit -m "chore: regenerate pack editions"
npm run build:index -- --commit "$(git rev-parse HEAD)"
git add index.json && git commit -m "chore: publish pack index"
```

## 制限事項

- **TinyASR は ASR であり、TTS ではありません。** モデルも `dkaraush/tinyasr` もテキストを音読することはできません。DSH には DeepSeek TTS を使用する別の **Read aloud** 機能があり、このプラグインとは無関係です。
- **1 つのインストールにつき 1 つの Discover エディション。** 言語パックエディションを 1 つインストールし、追加のパックはそのプラグインカードで追加してください。2 つ目のエディションはインストールしないでください。現行の上流パック 38 個すべてが利用可能です。リポジトリの 39 番目のレガシーファイル `en-fa.tzf.gz` は上流の現在の Web クライアントに掲載されておらず、提供されません。
- **新しいパックの初回使用にはダウンロードが必要です。** 共有コアは小さく、各パックは約 30〜38 MiB で、アクティブ化時またはカードで選択したときにダウンロードされます。パックがキャッシュされるまでは Hugging Face または HF-Mirror へのネットワーク接続が必要です。キャッシュされたパックはオフラインで動作します。すべてのダウンロードはリビジョンに固定され、サイズと SHA-256 で検証されます。
- 1 回の録音は、プラグインカードで選択した時間（**1、2、3、5、または 10 分。デフォルトは 10 分**）を使用します。選択した上限に達すると、事前の警告と停止後の通知とともに現在の録音が停止します。続けるには別の断片を録音すると、カーソル位置に挿入されます。サーバー側の最大値は上記のとおり設定できます。
- DSH のウィンドウから別のアプリに切り替えたり、タブを隠したりすると、アクティブな録音はメッセージなしでキャンセルされます。アプリを切り替える前に音声入力を終えてください。
- 上流 TinyASR のライブ部分ストリーミング、発話ターン終了による自動停止、単語タイムスタンプは、この DSH UI ではまだ表示されていません。録音は手動で、または選択した時間に達すると停止します。
- タイマー、警告、通知、設定、プラグインカードの文字列は、DSH の 8 つの UI 言語すべて（英語、ロシア語、簡体字中国語、日本語、スペイン語、フランス語、ドイツ語、ポルトガル語）向けにローカライズされています。TinyASR プロバイダーからのホストエラー診断はロシア語で書かれており、ローカライズされた失敗プレフィックスの下に表示されます。
- このプラグインは実験的な DSH 0.4.1-alpha.2 パッケージとコンパイル済みのクライアントフォークを使用しています。DSH をアップグレードするには、フォークを更新してチェックを再実行する必要があります。`engines.dsh` は、検証されていない 0.5+ へのインストールを意図的に防ぎます。
- 標準の **Voice Input** バンドル（`@deepseek-ai/dsh-experimental-voice-input-bundle`）とこのプラグインを同時に有効にしないでください。どちらも `speech-to-text` と `api-speech-to-text` の行を登録します。Voice Input が有効な場合は、先に無効にしてください。
- DeepSeek や Telegram による公式サポートは一切示唆されません。TinyASR とそのモデルは Apache-2.0 であり、プラグインは GPL-3.0-or-later です。

## ライセンス

プラグインは **GPL-3.0-or-later** の下で配布されています。TinyASR とそのモデル/ランタイムは **Apache-2.0** の下で配布されています。[LICENSE](LICENSE) と [LICENSE.tinyasr](LICENSE.tinyasr) を参照してください。Silero VAD は MIT です（[LICENSE.silero-vad](LICENSE.silero-vad)）。ブラウザー側は、MIT ライセンスの DSH 音声入力クライアントの改変フォークです（[LICENSE.dsh-client-ui-voice-input](LICENSE.dsh-client-ui-voice-input)）。改変内容は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) に記載されています。

モデルの出典：[TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR)、リビジョン `cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98`。ランタイムの出典：[dkaraush/tinyasr](https://github.com/dkaraush/tinyasr)、コミット `8fe38ebb62eb4a3e20956a19eebe41331d333bcf`。パックのダイジェストは [`packs.json`](packs.json)、共有アセットのダイジェストは [`models/README.md`](models/README.md) と [`runtime/README.md`](runtime/README.md) にあります。

リリース履歴については [CHANGELOG.md](CHANGELOG.md)、開発ワークフローについては [CONTRIBUTING.md](CONTRIBUTING.md)、非公開での脆弱性報告については [SECURITY.md](SECURITY.md) を参照してください。
