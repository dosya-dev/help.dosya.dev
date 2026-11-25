---
{
  "articleId": "hc-cli-verify-scheduled-job",
  "locale": "ja",
  "revision": 1,
  "title": "スケジュールされたCLIジョブを検証する",
  "summary": "明示的なパス、シークレット、ワークスペースを指定してdosya CLIジョブを実行し、JSONと終了ステータスを記録してから、リモートの結果を確認します。",
  "category": "developers",
  "articleSlug": "cli-verify-scheduled-job",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/cli/src/index.ts、apps/cli/src/runtime.ts、apps/cli/src/config.ts、apps/cli/src/output.ts、packages/prod-smokeを照合してローカルで確認しました。本番環境のスケジュールは実行していません。",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "CLI スケジュール ジョブ 検証",
    "dosya CLI 自動化 詳細",
    "dosya ヘルプ",
    "クラウドストレージ API"
  ],
  "sourceRevision": 5,
  "sourceHash": "d981bc267339d24272cfa99dc11d7e479508648f6fb875996ca07508e93e860e"
}
---
スケジューラーの環境変数は限られており、想定外のフォルダーから実行されることがあります。確実に実行するには、絶対パス、分離した認証情報、構造化された出力、別途の読み取りによる検証を使用します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14.webp" alt="スケジューラーの実行環境の記録、識別情報とワークスペースの確認、元の終了ステータスの分類、リモート状態の確認を示す4つの手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図はスケジューラーの実行環境の記録、識別情報とワークスペースの確認、元の終了ステータスの分類、リモート状態の確認を示しています。<a class="workflow-map-full" href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- CLIの実行ファイルとローカル入力には絶対パスを使用してください。リクエストの標準タイムアウトは30秒です。処理に別の制限時間が必要な場合にのみ、正の`--timeout`を設定してください。
- スケジューラーから`DOSYA_API_KEY`を渡すか、非公開の`XDG_CONFIG_HOME`を割り当ててください。`--profile`オプションはありません。
- データを変更する前に、目的のワークスペースを固定して確認してください。

## 手順

1. ジョブ開始時にUTC時刻、CLIのバージョン、実行ファイルの絶対パス、秘密情報を含まないジョブ名、想定するワークスペースを記録してください。シークレットや環境変数全体はログに記録しないでください。
2. スケジュール用の認証情報で`whoami --json`を実行し、想定外のアカウントなら処理を中止してください。明示的な読み取りで対象ワークスペースを確認してください。
3. 絶対パス、`--json`、承認済みのタイムアウトを指定して目的のコマンドを実行してください。標準出力と標準エラーを別々の保護されたファイルにリダイレクトしてください。
4. 元のプロセスの終了ステータスを保存してください。3は認証、4はネットワーク、5は権限拒否、75はメンテナンス、130または143はキャンセルとして分類してください。再実行しても安全な操作だけを再試行してください。
5. コマンド固有の受領情報を解析してリソースIDを取り出してください。単に成功したと判断せず、バッチの部分的な失敗を確認してください。
6. 想定するID、親、名前、大きさ、または削除状態をリモートで読み取り専用の操作で確認してください。処理後の状態が一致してから、スケジュールを成功として記録してください。

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="スケジュールされたCLIジョブの検証に必要なインストール方法とコマンドの参照先を示すdosya CLIの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLIの概要には、スケジュールされたCLIジョブの検証に使用するインストール方法とコマンドの参照先があります。<a href="/screenshots/developer-cli-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

スケジューラーに識別情報、コマンドの受領情報、終了ステータス、読み取り専用で確認したリモートの処理後の状態が記録されます。ローカルの終了ステータスが0でも、リモートの状態が想定どおりでなければ成功にはなりません。

## トラブルシューティング

**対話形式では動作するが、スケジュールでは動作しない。** 実行ファイルのパス、作業フォルダー、XDGルート、シークレットの受け渡し、ネットワーク接続を比較してください。

**ジョブがタイムアウトする。** 処理とスケジューラーの期限が許容することを確認してから、正の`--timeout`を増やしてください。

**変更操作がネットワークの終了コード4で終了する。** 再試行する前にリモートの状態を確認してください。通信に失敗しても、サーバーが書き込みを拒否したとは限りません。

## 関連ガイド

- [dosya CLIを認証する](/developers/cli-authenticate)
- [CLIのJSON出力を使う](/developers/cli-json-output)