---
{
  "articleId": "hc-rclone-schedule-copy-job",
  "locale": "ja",
  "revision": 1,
  "title": "rcloneのコピージョブをスケジュールする",
  "summary": "テスト済みのrcloneコピーを、絶対パス、保護された設定、永続ログ、終了ステータスの明示的な記録を使ってスケジュールし、最初の無人実行を確認します。",
  "category": "integrations",
  "articleSlug": "rclone-schedule-copy-job",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/help/src/content/articles/rclone-copy.md、apps/help/src/content/articles/rclone-copy-vs-sync.md、apps/web/src/pages/integrations/webdav.tsx、apps/api/src/lib/webdav/auth.tsを基にローカルで実装を確認しました。「rcloneのコピージョブをスケジュールする」の本番動作は試していません。この改訂版は公開待ちです。",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone コピー ジョブ スケジュール",
    "rclone 自動化 詳細",
    "dosya ヘルプ",
    "クラウドストレージ 連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "9bd706ffd82233559a7a83025a12972acf31a1a8ab71dc6b5aabc5c5c31ae3f3"
}
---
検証済みの`rclone copy`コマンドだけをスケジュールしてください。`copy`はコピー先にしかないパスを削除しませんが、dosyaの同名ファイルを新しいバージョンに置き換えることはあるため、コピー先を分離してログを保持してください。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" alt="手動コピーの確認、保護された絶対パスの使用、実行が重ならないスケジュールの作成、初回実行の確認を行う4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手動コピーの確認、保護された絶対パスの使用、実行が重ならないスケジュールの作成、初回実行の確認を行う4段階の手順。<a class="workflow-map-full" href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp">スクリーンショットを実物大で開く</a>。</figcaption></figure>

## 手順

1. 正確なコマンドを`--dry-run`付きで手動実行し、次に無害なファイル1件でそのオプションを外して実行してください。スケジューラーを導入する前にコピー先を確認してください。
2. rcloneの実行ファイル、コピー元、設定ファイル、ログフォルダーの絶対パスを確認してください。スケジューラーのPATH、ホーム、作業フォルダーはターミナルと異なる場合があります。
3. テスト済みのコマンドを保護されたスクリプトに記述し、rclone、コピー元、リモート、設定、ログファイルには絶対パスを使ってください。
4. プラットフォームのロックまたは単一インスタンスの機能を使い、前回の実行と重ならないようにしてください。APIキーはcrontabやコマンド履歴ではなく、アクセスを制限した設定ファイルに保存してください。
5. 対象のサービスアカウントでPOSIXのcronエントリまたはWindowsタスクスケジューラのアクションを追加し、スクリプトの絶対パスと適切な作業フォルダーを指定してください。
6. スケジュールを今すぐ1回実行してください。通常の間隔を待つ前に、終了ステータスを記録し、新しいログを読み、dosyaのコピー先を一覧表示して、ダウンロードしたサンプル1件を比較してください。

POSIXスクリプトでは`/usr/local/bin/rclone copy /srv/export dosya-webdav:All/nightly --config /etc/rclone/dosya.conf --log-file /var/log/rclone/nightly.log --log-level INFO`を実行できます。

フォルダーまたはワークスペースに限定したキーはスケジューラーのアクセス範囲を狭めますが、メンバーの権限を超えることはできません。そのキーを失効させると以後の実行は停止しますが、コピー済みのファイルは削除されません。同名ファイルを置き換えるとバージョンが履歴に追加され、ストレージを使用します。


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="「rcloneのコピージョブをスケジュールする」の参考画面：dosyaのrclone概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「rcloneのコピージョブをスケジュールする」の参考画面：dosyaのrclone概要ページ。<a href="/screenshots/developer-rclone-overview-2026-10-13.webp">スクリーンショットを実物大で開く</a>。</figcaption></figure>

## 期待される結果

スケジューラーの最初の無人実行で、指定した設定とパスが使われ、永続ログが作成されてコピー先が検証されます。転送または検証コマンドが失敗した場合は、失敗が記録されます。

`Unknown remote`、`config file not found`、ローカルのコピー元のエラーは、サービスアカウントの環境が異なることを示す場合がほとんどです。秘密情報を誰でも読める場所にコピーせず、その環境を修正してください。

## 関連ガイド

- [dosyaでrcloneを使う](/integrations/rclone)
- [rclone syncのドライランを実行する](/integrations/rclone-sync-dry-run)
