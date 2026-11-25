---
{
  "articleId": "hc-cli-json-output",
  "locale": "ja",
  "revision": 1,
  "title": "dosya CLIのJSON出力を使う",
  "summary": "--jsonでコマンド固有のdosya CLIの結果を取得し、警告を標準出力から分離して、各コマンドの仕様に従ってオブジェクトを確認します。",
  "category": "developers",
  "articleSlug": "cli-json-output",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/cli/src/parse-args.ts、apps/cli/src/output.ts、apps/cli/src/commands/whoami.ts、apps/cli/src/commands/config-cmd.tsを参照してローカルで確認しました。本番環境でコマンドは実行していません。",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer"
  ],
  "keywords": [
    "CLI JSON出力",
    "dosya CLIの高度な操作",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "1758e5edbd8d91a48c892e2b97f47fcdbb7f6c8fd0dfc9b53961b56ea9a568b1"
}
---
`--json`または`-j`を指定すると、整形されたJSONが標準出力に書き込まれます。dosyaはすべてのコマンドの結果を共通の`{ok,data}`スキーマで囲みません。`whoami`はユーザーオブジェクトを出力し、一覧コマンドはAPIの形式を維持し、使用量のコマンドは独自のレポートを作成します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" alt="4つの図で、ストリームを分けたJSONの取得、プロセスの終了ステータスの保存、コマンド固有の形式の解析、必須フィールドの検証を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>図は、ストリームを分けたJSONの取得、終了ステータスの保存、コマンド固有の形式の解析、必須フィールドの検証を示しています。<a class="workflow-map-full" href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- 使い捨てのデータまたは読み取り専用データでコマンドを一度実行し、スクリプトに必要なフィールドがあることを確認してください。
- 標準エラー出力は別に取得してください。JSONモードでも警告とデバッグ情報は標準エラー出力に書き込まれます。
- `config get`は保存済みAPIキーを伏せます。JSONは診断に使えますが、認証情報を再現することはできません。

## 手順

1. `dosya whoami --json`などの読み取り専用コマンドを実行し、標準出力と標準エラー出力を別々のファイルにリダイレクトしてください。
2. 解析する前に終了コードを保存してください。標準エラー出力に失敗の説明があっても、終了コードが非ゼロの場合、標準出力は空または不完全になることがあります。
3. 実際の最上位の形式を解析してください。`whoami`ではユーザーフィールドを直接読み、`ls`では同じキーを期待せず一覧を囲む構造を確認してください。
4. `jq -e`で必要な値だけを選び、フィールドがなければスクリプトが失敗するようにしてください。IDが1つあれば十分な場合は、アカウントやファイルのレスポンス全体を保存しないでください。
5. 標準エラー出力はジョブログと共に、JSONの標準出力は機械処理用の結果と共に保管してください。JSONパーサーに渡す前に`2>&1`で結合しないでください。
6. 後続のコマンドを開始する前に、目的のワークスペースIDや返されたファイルIDなど、結果の内容を検証してください。

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="dosya CLIのJSON出力に使うインストールとコマンドのリファレンスを掲載したCLIの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLIの概要には、「dosya CLIのJSON出力を使う」で使うインストールとコマンドのリファレンスがあります。<a href="/screenshots/developer-cli-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できる結果

コマンドが成功すると、コマンド固有の有効なJSON文書が1つ標準出力に書き込まれ、進捗と警告は標準エラー出力に残ります。スクリプトは終了ステータスと必須フィールドの両方を確認します。

## トラブルシューティング

**`jq`が無効なJSONを報告する。** 標準出力と標準エラー出力が結合されていないことを確認し、元の終了コードを調べてください。

**別のコマンドにあったフィールドがない場合** このコマンドの出力形式を確認してください。共通の結果構造はありません。

**キーの値が伏せられている。** `config get`では正常な動作です。シークレットはCLIの診断出力ではなく、発行元のシークレットストアから取得してください。

## 関連ガイド

- [CLIをインストール](/developers/cli-install)
- [CLIで転送](/developers/cli-transfer)
