---
{
  "articleId": "hc-wordpress-backup-protection-window",
  "locale": "ja",
  "revision": 1,
  "title": "保護されたWordPressバックアップについて",
  "summary": "WordPressバックアップの正確なロック期限を確認し、制限されるサイトキーを理解して、保護されたクラウドバックアップデータを削除する前に待ちます。",
  "category": "integrations",
  "articleSlug": "wordpress-backup-protection-window",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/lib/wp/repo.ts、apps/api/src/pages/api/wp/backups/[id]/complete.ts、apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php、apps/wordpress/src/Wp/Admin/Ajax.php、apps/wordpress/src/Jobs/LocalStore.php、apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php、apps/api/src/pages/api/wp/connect/exchange.tsを参照してローカルで実装を確認しました。このWordPressの手順の本番環境での動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "WordPress バックアップ 保護期間",
    "WordPressバックアップの詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "7a9b4ad07083365bcb7dd8d6fed02a91334a2ceef5195da30994e4d65e235ba7"
}
---
完了したリモートWordPressバックアップにはそれぞれ`locked_until`の時刻が設定されます。その時刻が未来にある間、サイトキーは保護されたコピーを削除または変更できず、Backupsの行には**🔒 until …**が表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" alt="保存された行を照合し、dosyaのバッジを確認して、リモートフォルダーのロック期限と継続するサイトキーのルート制限を区別し、ローカル削除を見分ける4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>保存された行を照合し、dosyaのバッジを確認して、リモートフォルダーのロック期限と継続するサイトキーのルート制限を区別し、ローカル削除を見分ける4つのパネル。<a class="workflow-map-full" href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. wp-adminで**dosya Backup → Backups**を開き、作成時刻とメモからリモートの行を探してください。
2. その行が外部に保存されていることを確認します。**dosya · not verified**または**dosya · verified**が表示されている必要があります。**local**行にはdosyaの保護期限はありません。
3. **🔒 until …**バッジとそのツールチップを読んでください。表示される期限はWordPressサイトのタイムゾーンを使用し、リモートバックアップフォルダーのロックがいつ切れるかのみを示します。その後もサイトキーのルート制限は続きます。期限切れによって変更や削除のルートが許可されるわけではありません。
4. この期限はdosyaのクラウド側の制御として扱ってください。WordPressサーバーに保存された別のアーカイブをロックするものではなく、バッジは以前に参照されたバックアップに属するフォルダーについて保証しません。
5. 期限がまだ先の場合はコピーをそのままにしてください。サイトを切断するとキーは失効しますが、保存済みバックアップは保持され、既存のロックが短縮されることはありません。
6. wp-adminの**Delete**はクラウドのロックと区別してください。これはローカルバックアップフォルダーを削除し、より新しいローカルの依存関係だけを確認します。バッジの期限を待たず、保護されたリモートフォルダーも削除しません。

新しい接続は現在、24時間の保護で開始されます。プランモデルにはより高い保護の上限がありますが、この接続については行の期限とdosyaタブの**Protection**が正しい値です。

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="保護されたWordPressバックアップに関する参考画面。dosya WordPressプラグインの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>保護されたWordPressバックアップに関する参考画面。dosya WordPressプラグインの概要。<a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

行にはリモートバックアップフォルダーのロックの正確な期限が表示され、サイトの認証情報では期限前にそのクラウドフォルダーを変更できません。ローカルのwp-adminでの削除は別の操作であり、リモートの保護期限ではなくローカルの差分バックアップの依存関係に従います。

## 関連ガイド

- [WordPressバックアップを管理する](/integrations/wordpress-backups)
- [バックアップの状態を確認する](/integrations/wordpress-review-backup-status)
