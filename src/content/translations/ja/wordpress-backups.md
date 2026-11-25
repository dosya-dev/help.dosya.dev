---
{
  "articleId": "hc-wordpress-backups",
  "locale": "ja",
  "revision": 1,
  "title": "WordPressのバックアップを管理する",
  "summary": "対象を選んでWordPressのバックアップを開始し、ローカルとdosyaの状態、ログ、ダウンロード、保持期間を確認してからコピーを安全に削除します。",
  "category": "integrations",
  "articleSlug": "wordpress-backups",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に実装を確認しました。本番環境でバックアップ、復元、削除は行っていません。確認先：apps/wordpress/src/Wp/Admin/templates/backups.php；apps/wordpress/src/Wp/Admin/templates/partials/status-card.php；apps/wordpress/src/Wp/Admin/templates/partials/backup-row.php；apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php；apps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php；apps/wordpress/src/Wp/Admin/ListAssembler.php；apps/wordpress/src/Wp/Admin/Ajax.php；apps/wordpress/assets/js/backups.js；apps/wordpress/src/Wp/SettingsSchema.php；apps/wordpress/src/Jobs/BackupJob.php；apps/wordpress/tests/e2e/remote.sh。手順図は実装で確認した動作を示します。",
  "related": [
    "hc-wordpress-connect",
    "hc-storage-usage"
  ],
  "keywords": [
    "WordPress バックアップ履歴",
    "WordPress 接続解除",
    "サイトのバックアップ",
    "ファイルアップロード"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d634d6fb184ce5b719f02a2739e42b861e366fae254c6df5492044daeebdb21"
}
---
WordPressの**Backups**タブで、データベースとファイル、データベースのみ、ファイルのみのジョブを開始できます。サーバー上のコピーとdosyaに保存されたコピーも区別できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" alt="対象の選択、進行状況、保存状態のバッジ、ログ、安全な削除の確認を示すWordPressバックアップ管理の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>バックアップ内容を選び、再開可能なジョブの完了を待ち、ダウンロード、復元、削除の前に行の**Stored**バッジを確認してください。<a class="workflow-map-full" href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. wp-adminで**dosya Backup**を開いてください。これらの操作は単一サイトの管理者（`manage_options`）またはマルチサイトのネットワーク管理者（`manage_network_options`）だけが使用できます。
2. **Backups**で別のジョブを開始する前に状態カードを確認してください。**No backup yet**、**Backed up on this server**、**Uploading to dosya**、**Uploaded to dosya, not yet verified**、**Verified restorable**はそれぞれ異なる段階を示します。
3. **Back up now**を押し、**What to back up**で**Database and files**、**Database only**、**Files only**を選択してください。
4. 必要に応じて**Note (optional)**を入力してください。プラグインは最大80文字を保持し、バックアップの作成時刻の下に表示します。
5. **Start backup**を選択してください。バックアップまたは復元は一度に1つだけ実行でき、ジョブが短い再開可能な手順で進む間、他の開始操作は無効になります。
6. 結果のバナーを待ち、**Created**と**Type**で行を探してください。テーブルには**Contents**、**Size**、**Stored**も表示されます。1ページ20行で、**Newer backups**と**Older backups**でページを移動します。
7. **local**は「このサーバーにのみ保存」として扱ってください。オフサイトのコピーを頼りにする前に**dosya · verified**を優先してください。**dosya · not verified**、**dosya · uploading**、**dosya · upload failed**には追加の確認が必要です。
8. **More actions**を開くと**Download manifest**、番号付き`v0001.dosya`のボリュームのダウンロード、**View log**、**Delete**を使用できます。差分のダウンロードには以前のチェーンが必要です。移行にはフルバックアップを使用してください。

リモートに最初に保存されるバックアップはフルです。以降のジョブは、以前にアップロードされたチェーンが条件を満たすと差分になる場合があり、行に`incremental, <size> new`と表示されます。ボリューム容量の標準は64 MiBで、16〜256 MiBの範囲で検証されます。ローカルの保持数は1〜30件ですが、別の保存済み値がある場合を除き、表示されるScheduleの選択肢は3、5、10です。

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="WordPressのバックアップ操作がこの連携設定ページではなくwp-adminにあることを示すZapierのAPIキー画面。" width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>このZapier設定の参考画面からWordPressのバックアップファイルを管理しないでください。ジョブの状態、ダウンロード、復元、ローカルの削除は**dosya Backup → Backups**に戻って行ってください。<a href="/screenshots/zapier-setup-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できること

完了した行には対象範囲とバイト容量が表示され、**Stored**バッジで復元可能なコピーがローカルにあるか、転送中か、dosyaによる検証が完了したかを確認できます。フッターにはこのWordPressサーバーに保持されたすべてのバックアップとバイト数の合計が表示されます。

## 失敗または操作できない場合

- **Last backup failed: _cause_**の場合、以前の正常なバックアップは表示されたままです。**View log**を選択し、示された原因を修正して**Retry now**を使用してください。失敗した対象範囲で再試行されます。
- **dosya connection lost, uploads paused**の場合、ローカルのバックアップは残っていることがありますが、オフサイトへの転送には**Connect again**が必要です。
- **A backup or restore is running.**の場合、別のローカルバックアップを削除する前にジョブの終了を待ってください。
- 無効な**Delete**には、選択したベースに依存する新しい差分バックアップの数が示されます。先に依存するバックアップを削除してください。このページからの削除はサーバー上のコピーを削除し、dosyaのコピーは残ります。
- WP-Cronはサイトへの訪問時に開始されるため、自動ジョブが選択した時刻より遅れる場合があります。**Backup overdue**はスケジュール間隔の1.5倍が過ぎ、実質的に1回の実行が完全に遅れた場合にのみ表示されます。

## 関連ガイド

- [WordPressを接続する](/integrations/wordpress-connect)
- [ストレージ使用量を理解する](/uploading/storage-usage)
