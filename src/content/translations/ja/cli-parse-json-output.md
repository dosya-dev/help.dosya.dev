---
{
  "articleId": "hc-cli-parse-json-output",
  "locale": "ja",
  "revision": 2,
  "title": "スクリプトでdosya CLIのJSONを解析する",
  "summary": "dosya CLIの終了ステータスを保持し、一部が失敗した場合も有効なコマンド固有のJSONを解析して、成功を確認してから後続処理を開始します。",
  "category": "developers",
  "articleSlug": "cli-parse-json-output",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-12-11にCLI 1.2.0のapps/cli/src/output.ts、apps/cli/src/commands/sync.ts、apps/cli/src/sync/outcome.ts、apps/cli/src/commands/upload.tsを参照してローカルで確認しました。本番環境でコマンドは実行していません。",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "CLI JSON出力の解析",
    "dosya CLI自動化の詳細",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 6,
  "sourceHash": "9f16c794848ec1fca25553232a57b985b18277230a00ab1967aee4d262f26219"
}
---
適切なシェルラッパーは、`jq`を実行する前にdosyaのプロセスステータスを保持します。JSON出力はコマンド固有です。一括コマンドでは通常、いずれかが失敗すると、取得できた成功と失敗の結果を出力してから0以外の終了コードで終了します。多くの一括コマンドでは1、一部のみ完了した`dosya sync run`では6です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" alt="4つの図で、出力の分離、CLIの終了分類の保持、コマンド固有のJSONの検証、一括処理の失敗結果の確認を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>図は、出力の分離、CLIの終了分類の保持、コマンド固有のJSONの検証、後続処理の前に一括処理の失敗結果を確認する流れを示しています。<a class="workflow-map-full" href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- 名前やIDを含む可能性のある出力には、アクセス権限を制限した一時ファイルを使ってください。
- パイプラインを使う場合は`set -o pipefail`を保持するか、パーサーによってCLIのステータスが隠れないようパイプラインを使わないでください。
- コマンドの仕様に記載されたレスポンスに対して、正確な`jq -e`の検証条件を選んでください。

## 手順

1. 標準出力と標準エラー出力に別々のファイルを作成し、`--json`を付けてコマンドを実行してください。例：`dosya whoami --json >result.json 2>result.err`。
2. `status=$?`をすぐに取得し、`jq`のステータスに置き換えずに分類してください。標準エラー出力は元の数値結果と共に保持してください。
3. 標準出力が空でなければ、終了コードが0以外でも`jq -e . result.json`を実行してください。有効なコマンド出力を保持し、解析に失敗した場合はdosyaのステータスを失わずに別途報告してください。
4. `whoami`の必須ユーザー識別子や`ls`の想定される項目の集合など、コマンド固有のセレクターを適用してください。共通のレスポンス構造はありません。
5. `mv`、`rm`、再帰的なアップロードまたはダウンロード、ゴミ箱、スターの一括処理では、コマンドの`failures`の項目と成功件数を確認してください。一部だけ処理された場合、通常は有効なJSONを出力して終了コード1で終了します。`dosya sync run --json`は同期ペアごとに1つのオブジェクトを出力します。その`status`は`ok`、`partial`、`failed`のいずれかで、`files`の一覧には計画された各操作、その`path`、`done`または`failed`とサーバーが示した理由が含まれます。一部のみ完了した実行は終了コード6で終了します。
6. dosyaのステータスが0で、コマンド固有の事後条件を満たした場合にのみ後続処理を開始してください。復旧用に機密情報を除いた部分的な結果を保持し、機密情報を含む一時ファイルを削除してください。

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="スクリプトでのdosya CLI JSON解析に使うインストールとコマンドのリファレンスを掲載したCLIの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLIの概要には、「スクリプトでdosya CLIのJSONを解析する」で使うインストールとコマンドのリファレンスがあります。<a href="/screenshots/developer-cli-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できる結果

ラッパーはCLIの失敗分類を保持し、終了コードが0以外でも有効な出力から有用な結果を取り出します。終了コードが0で、コマンド固有の事後条件も満たした場合にのみ後続処理を開始します。

## トラブルシューティング

**JSONファイルが空です。** 標準エラー出力と保存したプロセスステータスを確認してください。`jq`を失敗原因として報告しないでください。

**有効なJSONを出力した一括処理が終了コード1または6で終了する場合** 成功件数と失敗項目を保持し、失敗した各項目を修正または報告して、タスク全体は失敗として扱ってください。同期の実行では、`jq -r '.[].files[] | select(.status=="failed") | .path'`で再試行するファイルを一覧表示できます。

**警告によって解析できない場合** 警告は標準エラー出力に出力されるはずです。ストリームの結合をやめ、ラッパーが現在のCLIバイナリを実行していることを確認してください。

## 関連ガイド

- [dosya CLIを認証](/developers/cli-authenticate)
- [CLIのJSON出力を使う](/developers/cli-json-output)
- [dosya CLIでフォルダーをバックアップする](/developers/cli-backup-folder)
