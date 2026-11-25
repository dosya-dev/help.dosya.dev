---
{
  "articleId": "hc-wordpress-full-vs-incremental",
  "locale": "ja",
  "revision": 1,
  "title": "WordPressのフルバックアップと差分バックアップを理解する",
  "summary": "WordPressのフルバックアップと差分バックアップの違いと依存関係を理解し、後の正常な実行が再びフルになる理由を確認します。",
  "category": "integrations",
  "articleSlug": "wordpress-full-vs-incremental",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/wordpress/src/Jobs/BackupJob.php、apps/wordpress/src/Remote/RemoteStore.php、apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php、apps/wordpress/src/Wp/Admin/ListPayload.php、apps/api/src/pages/api/wp/backups/[id]/complete.tsでローカルの実装を確認しました。このWordPressの手順の本番動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "WordPress フル 差分",
    "WordPressバックアップの詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "f47366e7dee2ad56cf70fd703578bfe1d58cda4b37f4778380693bb9fbc3fb70"
}
---
フルバックアップは選択したデータベースとファイルの内容をすべて書き込みます。差分バックアップは以前保存されたボリュームの変更されていない行を再利用し、変更されたデータだけを書き込むため、参照先のバックアップに依存します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" alt="完了した行の比較、新規データ量と復元容量の区別、参照チェーンの維持、依存バックアップがある場合の削除拒否を示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>完了した行の比較、新規データ量と復元容量の区別、参照チェーンの維持、依存バックアップがある場合の削除拒否を示す4つのパネル。<a class="workflow-map-full" href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **dosya Backup → Backups**を開き、完了した2回の実行の**Type**、**Contents**、**Size**、**Stored**の列を比較してください。
2. 差分バックアップ行の**incremental, 38 MB new**などの内容ヒントを確認してください。主な容量は復元セットで、ヒントは新たに書き込まれた部分です。
3. 接続後の最初のバックアップはフルです。データベースのみ、ローカルのみ、利用可能な以前のリモートマニフェストがない実行もフルになります。
4. 差分バックアップでは、プラグインが直前とすべての参照先のバックアップをアップロード済みまたは検証済みと確認でき、ローカルボリュームが存在し、基礎のフルバックアップが30日未満である必要があります。
5. dosyaが以前のバックアップを一覧取得できない場合、新しい行に**dosya could not be reached to check the earlier backups, so this backup is a full one.**と記録されます。参照の上限を超えたチェーンもフルから再開します。
6. 基礎となるバックアップを削除する前に操作の拒否を確認してください。一覧では削除が無効になり、その行に依存する新しいバックアップの件数が表示されます。チェーンを削除する意図がある場合に限り、先に依存するバックアップを削除してください。

バックアップの対象範囲と種類は異なります。**Database**、**Files**、**Database + files**は内容を示し、フルまたは差分は保存ボリュームが以前のデータを再利用するかを示します。

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="フルバックアップと差分バックアップに関する参考画面。dosya WordPressプラグインの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>フルバックアップと差分バックアップに関する参考画面。dosya WordPressプラグインの概要。<a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

各行に実際のバックアップの種類と新たに保存されたバイト数が表示されます。フルへの切り替え後も独立した有効なバックアップとなります。差分バックアップは参照するローカルとリモートのチェーンが保持されている間のみ復元できます。

## 関連ガイド

- [WordPressバックアップを管理する](/integrations/wordpress-backups)
- [バックアップの状態を確認する](/integrations/wordpress-review-backup-status)
