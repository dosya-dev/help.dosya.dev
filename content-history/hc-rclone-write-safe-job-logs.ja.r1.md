---
{
  "articleId": "hc-rclone-write-safe-job-logs",
  "locale": "ja",
  "revision": 1,
  "title": "安全なrcloneジョブログを記録する",
  "summary": "APIキー、設定の秘密情報、機密ファイルパスを共有ログに含めずに、rcloneの処理時間、件数、終了ステータス、エラーを記録します。",
  "category": "integrations",
  "articleSlug": "rclone-write-safe-job-logs",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にリリース済み実装の`apps/web/src/pages/integrations/rclone.tsx`、`apps/web/src/lib/integrations.ts`、`packages/prod-smoke/src/lanes/rclone.ts`、`packages/prod-smoke/src/rclone-config.ts`を基に「安全なrcloneジョブログを記録する」をローカルで確認しました。本番の画面は引き続き`apps/web/src/router.tsx`と対応するAPIハンドラーでルーティングされます。未リリースの動作は記述していません。",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone 安全なジョブログ",
    "rclone 自動化 詳細",
    "dosya ヘルプ",
    "クラウドストレージ 連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "7319952e365df4898e0fc3aa27001a2aff9362f82a06f45891e06185ae073eab"
}
---
dosyaのリリース済みrcloneページでは、APIキー、ワークスペースID、`https://api.dosya.dev`を使ってネイティブの`dosya:`リモートを設定します。ジョブログには発生した内容を記録し、認証情報や設定ファイル全体をチケット、チャット、CI出力にコピーしないようにします。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" alt="安全なrcloneジョブログを記録する4段階の手順図。専用キーの範囲を確認し、ワークスペース、フォルダー、プロトコルの範囲を確認します。有限のタイムアウトを設定して安全なlsfチェックを実行し、rcloneのバージョンと終了ステータスを記録します。キー、署名付きURL、機密パスを伏せ、処理時間とエラー文を残します。最終ログに認証情報がないか検索し、件数と状態を残します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は、安全なrcloneジョブログの記録手順を示します。専用キーの境界とワークスペース、フォルダー、プロトコルの範囲を確認し、有限のタイムアウトで安全なlsfチェックを実行してrcloneのバージョンと終了ステータスを記録します。キー、署名付きURL、機密パスを伏せて処理時間とエラー文を残し、最終ログに認証情報がないか検索して件数と状態を残します。<a class="workflow-map-full" href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

この自動化専用のAPIキーを使い、権限、ワークスペース、フォルダー、プロトコル、IP範囲、有効時間、有効期限を用途に合わせてください。Webのキー作成フォームには秘密情報が一度だけ表示され、リリース済みのrclone設定では`api_key`として保存されます。キーと設定ファイルの両方を秘密情報として扱ってください。

リポジトリの本番スモークテストランナーでは、接続タイムアウト`15s`、操作タイムアウト`60s`、高レベルの再試行1回、低レベルの再試行2回、プロセスの強制上限`120s`という検証済みの制限を設けています。これらの値により、無人実行での失敗が有限時間で終了し、終了ステータスを記録できます。

## 手順

1. **プロフィール → API（APIキー）**を開き、このジョブ用の制限付きキーを作成または特定して、rcloneを実行する前にアクセス可能なワークスペースとフォルダーの範囲を確認してください。
2. 認証情報は`rclone config file`が返す保護されたrclone設定ファイルに保持してください。`dos_…`、S3シークレット、設定内容をコマンドラインやログのヘッダーに置かないでください。
3. ジョブの設定と早期終了用のタイムアウトを使って安全な`rclone lsf dosya:`チェックを実行し、UTC開始時刻、rcloneのバージョン、コマンドの動詞、終了コードを記録してください。
4. ファイルの引数の前に`--`を置き、`-x.bin`のような有効な名前がフラグとして解釈されないようにしてください。機密のフルパスではなく、伏せたコピー元と保存先のラベルを記録してください。
5. 診断に必要な標準出力または標準エラー出力を取得し、制限された保存場所からログを持ち出す前にAPIキー、Bearer文字列、署名付きURL、パスワード、トークン、機密名を置き換えてください。
6. 経過時間、転送または確認した件数、最終的な終了ステータス、最初に対処可能なエラーが記録されていることと、`dos_`、`secret_access_key`、`Authorization`を検索しても何も見つからないことを確認してください。

<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="「安全なrcloneジョブログを記録する」の参考資料：dosyaのrclone概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「安全なrcloneジョブログを記録する」の参考資料：dosyaのrclone概要ページ。<a href="/screenshots/developer-rclone-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

ログからrcloneジョブの実行時刻、使用した安全なコマンドモード、試みた内容、成功または失敗の理由を確認できます。問題を再現するための十分な時間と件数の情報が含まれ、認証情報や保護対象の名前はログに含まれません。

rcloneが終了しない場合は、次の実行結果を収集する前に有限の再試行回数とタイムアウトを設定してください。設定ファイルがないとログに表示された場合は、`rclone config file`を使って権限を確認してください。厳格に制限されたSnapビルドでは、隠しパスや一時パスを必ずしも読み取れません。

## 関連ガイド

- [dosyaでrcloneを使う](/integrations/rclone)
- [rclone同期のドライランを実行する](/integrations/rclone-sync-dry-run)
