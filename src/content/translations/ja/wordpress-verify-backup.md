---
{
  "articleId": "hc-wordpress-verify-backup",
  "locale": "ja",
  "revision": 1,
  "title": "完了したWordPressバックアップを検証する",
  "summary": "WordPressバックアップのローカルでの完了を確認し、アップロード済みとリモート検証済みを区別して、必要に応じてローカルボリュームの整合性を確認します。",
  "category": "integrations",
  "articleSlug": "wordpress-verify-backup",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php、apps/wordpress/src/Wp/Cli.php、apps/wordpress/src/Archive/VolumeReader.php、apps/api/src/pages/api/wp/backups/[id]/complete.ts、apps/wordpress/src/Wp/Admin/ListPayload.phpでローカルの実装を確認しました。このWordPressバックアップの手順の本番動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "WordPress バックアップ 検証",
    "WordPressバックアップの詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "b4925cd8c4b95dbbbfc303d8ed6d7c8a470362a8bf135077b666b59a2962e6f7"
}
---
アーカイブの完了、アップロードの成功、リモート検証は別々の状態です。まず行で利用できる操作と格納先バッジを確認し、ローカルボリュームのバイトデータを検証する必要がある場合にWP-CLIを使用します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" alt="完了行の照合、リモートバッジの区別、wp dosya verifyによる全ローカルボリュームの確認、使い捨てサイトでの復元テストを示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>完了行の照合、リモートバッジの区別、wp dosya verifyによる全ローカルボリュームの確認、使い捨てサイトでの復元テストを示す4つのパネル。<a class="workflow-map-full" href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **dosya Backup → Backups**を開き、作成時刻、メモ、種類、内容から行を特定してください。失敗した行にはRestoreやDownloadの操作がなく、完了したバックアップではありません。
2. ローカルでの完了を確認してください。通常の完了行には容量とボリュームのダウンロードが表示され、**Restore**を使用できます。**local**はコピーがこのWordPressサーバー上にのみあることを示します。
3. リモートのバッジを確認してください。**dosya · uploading**は未完了、**dosya · not verified**はアップロード完了が受理されたもののdosyaが全ボリュームを確認していない状態、**dosya · verified**はリモート検証の完了を示します。
4. コマンドラインを使用できる場合、`wp dosya list`を実行して正確なバックアップIDをコピーし、`wp dosya verify <backup-id>`を実行してください。すべてのローカルボリュームを読み取り、SHA-256とアーカイブ構造を確認します。
5. **N volumes verified.**はローカルの整合性を示す証拠としてのみ扱ってください。**Volume N is missing or damaged.**は最初に失敗したローカルボリュームを示し、リモートのバッジは変更しません。
6. 復旧できることを確かめるには、行とその依存関係を保持し、使い捨てのインストール環境で管理された復元テストを行ってください。検証だけでは復元後のアプリケーションが正常に動作することは証明されません。

リモートの完了処理では最大2,000ボリュームと2,000参照を検証し、ファイルが有効で正しいフォルダーにあることと容量を確認します。参照は同じサイトのアップロード済みまたは検証済みバックアップに対するものだけを受け付けます。

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="完了したWordPressバックアップの検証に関する参考画面。dosya WordPressプラグインの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>完了したWordPressバックアップの検証に関する参考画面。dosya WordPressプラグインの概要。<a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

使用可能な完了済みのローカル行と明確なリモート状態を確認でき、WP-CLIを実行した場合はローカルボリュームの整合性確認結果も得られます。コピーがローカルのみ、アップロード済みで検証待ち、リモート検証済みのいずれかを把握できます。

## 関連ガイド

- [WordPressバックアップを管理する](/integrations/wordpress-backups)
- [バックアップの状態を確認する](/integrations/wordpress-review-backup-status)
