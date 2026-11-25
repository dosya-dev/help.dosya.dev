---
{
  "articleId": "hc-cli-review-config",
  "locale": "ja",
  "revision": 1,
  "title": "dosya CLIの設定を確認する",
  "summary": "使用中の設定を探し、保存されたキーを表示せずにAPIエンドポイントとワークスペースを確認し、コマンド実行前に環境変数やフラグによる上書きを特定します。",
  "category": "developers",
  "articleSlug": "cli-review-config",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に原文を確認しました。apps/cli/src/commands/config-cmd.ts、apps/cli/src/config.ts、apps/cli/src/resolver.ts、apps/cli/src/commands/auth.ts、apps/cli/tests/integration/config.test.ts、apps/cli/tests/unit/resolver.test.ts、apps/cli/README.mdでサポートされる設定キー、伏せ字、ファイルの場所、APIベースとワークスペースの優先順位、同期設定、権限の警告を確認しました。ローカルリポジトリの証拠のみで、本番環境へのリクエストは送信していません。",
  "related": [
    "hc-cli-auth",
    "hc-cli-workspace",
    "hc-cli-transfer"
  ],
  "keywords": [
    "dosya config get 設定",
    "dosya CLI 設定 パス",
    "DOSYA_API_BASE 設定",
    "default_workspace 設定",
    "CLI 設定"
  ],
  "sourceRevision": 5,
  "sourceHash": "4cf3268caebe4ba8bd0b66d73055b3d5f6bb75f00ab0bd6d7a64523605b57fb3"
}
---
想定外のアカウント、ワークスペース、サーバーを調べる前にCLIの設定を確認してください。安全なコマンドでは保存されたAPIキーが伏せられ、後の操作に影響するAPIベース、既定のワークスペース、同期オプションが表示されます。

## 手順

```bash
dosya config path
dosya config get
dosya config get --json
```

`config path`は通常`~/.dosya/config.json`を表示します。`XDG_CONFIG_HOME`で変更されている場合は`$XDG_CONFIG_HOME/dosya/config.json`を表示します。`config get`は次のサポート対象の値を表示します。

- `api_base`：RESTリクエストに使用するサーバー。
- `default_workspace`：明示的なコンテキストのないコマンドが引き継ぐワークスペース。
- `sync_delta`：`true`で対象の同期変更に対するブロック単位の差分アップロードを有効にします。
- `sync_parallel`：並行する同期転送数。既定は8、最大は16です。

引数なしの形式とJSON形式ではトークンは表示されません。保存されたキーがある場合は`api_key: "<redacted>"`が返されます。不明な名前には`Unknown config key: NAME. Available keys: api_base, default_workspace, sync_delta, sync_parallel`が返されます。

<figure class="help-screenshot"><a href="/screenshots/cli-review-config-help-workflow-2026-10-14.webp"><img src="/screenshots/cli-review-config-help-workflow-2026-10-14.webp" alt="設定パス、伏せられた値、環境変数による上書き、安全な識別情報の確認を示すdosya CLIの設定確認。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>CLIコマンドでサポートされる値を確認し、環境変数とコマンドラインによる上書きを考慮してから、実際に使われるコンテキストをテストしてください。<a href="/screenshots/cli-review-config-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 使用されるエンドポイントと認証情報を確認する

既定のAPIベースは`https://api.dosya.dev`です。エンドポイントは次の順に優先されます。

1. プロセス環境の`DOSYA_API_BASE`。
2. 保存された`api_base`の値。
3. 組み込みの本番環境の既定値。

認証情報の優先順位は異なります。

1. コマンドの`--key`または`-k`。
2. 環境変数の`DOSYA_API_KEY`。
3. 設定ファイルの`api_key`。

値の内容を表示せずに、シェルが保存値を上書きしているか確認してください。

```bash
if test -n "${DOSYA_API_KEY+x}"; then echo 'DOSYA_API_KEY is set'; else echo 'DOSYA_API_KEY is not set'; fi
if test -n "${DOSYA_API_BASE+x}"; then printf 'DOSYA_API_BASE=%s\n' "$DOSYA_API_BASE"; else echo 'DOSYA_API_BASE is not set'; fi
dosya whoami
```

`dosya whoami`で実際に使われる認証情報をテストできます。優先されたキーとエンドポイントで接続したアカウントの識別情報が表示されます。保存した認証でサインインできても、同じホームフォルダーまたは`XDG_CONFIG_HOME`を使わない別のシェルがそのファイルを読み取るとは限りません。

## ワークスペースの解決を確認する

```bash
dosya config get default_workspace
dosya ls
```

通常のパス参照では、`ws_ID:path`、`--workspace`、`default_workspace`の順に優先されます。既定値は以降のCLIコマンドにのみ影響し、ブラウザのアクティブなワークスペースは変更しません。一覧の内容に覚えがない場合は、`dosya ls --json`で確認した`workspace_id`と`dosya workspace list`が返すIDを比較してください。

## サポートされる値だけを変更する

```bash
dosya config set default_workspace ws_REPLACE_ME
dosya config set api_base https://api.dosya.dev
dosya config set sync_delta true
dosya config set sync_parallel 12
```

`config set`には既存の設定が必要です。存在しない場合は`Not authenticated. Run: dosya auth login`が返されます。値は文字列として書き込まれます。コンテキストの変更後は`config get KEY`と安全なコマンドを1つ再実行してください。マシンの既定値が変わっても転送先を固定したい場合は、デプロイスクリプトで明示的に`--workspace`を使用してください。

`config set`で`api_key`を手動編集しないでください。このキーは許可されたキーから意図的に除外されています。保存された認証には`dosya auth login`、外部から渡すシークレットには`DOSYA_API_KEY`を使用してください。

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="ローカル設定の確認後に本番環境へのインストール方法とコマンドの説明を確認するdosya CLI概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>ローカル設定が古いエンドポイントやコマンドを使用していると思われる場合は、インストール済みのCLIの動作を最新のCLI概要と比較してください。<a href="/screenshots/developer-cli-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 設定ファイルを保護する

このファイルには保存されたAPIキーが平文で含まれます。Unix系システムでは、サインイン時に`0700`フォルダー内にモード`0600`で作成されます。バックアップ、コピー、アーカイブによってファイルのアクセス権が緩くなった場合、CLIはパスと推奨される`chmod 600`の修正を示す警告を出します。Windowsではこのモードチェックは行われません。

未加工のファイルをサポートリクエストに添付しないでください。代わりに`dosya config get --json`、`dosya whoami --json`、キーを削除したコマンドライン、終了コード、秘密情報を除いたエラー出力を使用してください。デバッグログには`DOSYA_API_KEY`や`--key`の実際の値を含めないでください。

## 不一致を解決する

**`config get`が設定なしと表示する。** 現在のホームフォルダーと`XDG_CONFIG_HOME`を確認し、この環境で`dosya auth login`を実行してください。

**表示された`api_base`は本番環境だが、リクエストが別のサーバーに届く。** ファイルより優先される`DOSYA_API_BASE`を確認してください。

**`whoami`に別のアカウントが表示される。** コマンドラインでのキーの上書きを外すか、プロセスが引き継いだ`DOSYA_API_KEY`を確認してください。

**正しいアカウントに別のワークスペースが表示される。** 保存された既定値を変更する前に、`ws_ID:`パスのプレフィックスと`--workspace`を確認してください。

**`api_base`を変更すると認証できない。** APIキーは発行元のサービスに属します。信頼できるdosya環境から別のエンドポイントが明示的に提供された場合を除き、`https://api.dosya.dev`を元に戻してください。

## 期待される結果

設定ファイルの場所が分かり、キーは伏せられたままです。`dosya whoami`と読み取り専用の一覧表示で、使用されるエンドポイント、アカウント、ワークスペースを確認できます。本番コマンドの実行前に、環境変数とコマンドラインによる上書きが意図的なものか確認し、不要なものは外します。

## 関連ガイド

- [トークンを公開せずに認証する](/developers/cli-authenticate)
- [ワークスペースを選択して確認する](/developers/cli-workspace)
- [CLIでアップロードとダウンロードを行う](/developers/cli-transfer)