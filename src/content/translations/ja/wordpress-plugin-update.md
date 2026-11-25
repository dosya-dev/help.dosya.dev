---
{
  "articleId": "hc-wordpress-plugin-update",
  "locale": "ja",
  "revision": 1,
  "title": "dosya WordPressプラグインを更新する",
  "summary": "dosya WordPressプラグインを安全に更新し、データベースのアップグレード完了を確認して、保持されたスケジュールとワークスペース接続をテストします。",
  "category": "integrations",
  "articleSlug": "wordpress-plugin-update",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/wordpress/dosya-backup.php、apps/wordpress/src/Wp/Plugin.php、apps/wordpress/src/Wp/SettingsSchema.php、apps/wordpress/readme.txt、apps/web/src/pages/integrations/wordpress.tsxを参照してローカルで実装を確認しました。このWordPressの手順の本番環境での動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress プラグイン 更新",
    "WordPressバックアップのトラブルシューティング",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "08b723e6491dbd3ca8bd029508f91a3bec9a407503bdf612cbe1bb2d2af65ae6"
}
---
現在のリポジトリのリリースはdosya Backup 0.3.0と表示されます。バージョン変更時にプラグインはジョブテーブルをインストールまたはアップグレードし、既存の設定を保持します。設定を保存したことがないサイトでは、意図せず日次バックアップが追加されないよう、自動スケジュールはオフのままです。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" alt="設定と接続情報を記録し、公式パッケージをインストールして、保持されたスケジュールとワークスペースを確認し、データベースのテストバックアップを完了する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>設定と接続情報を記録し、公式パッケージをインストールして、保持されたスケジュールとワークスペースを確認し、データベースのテストバックアップを完了する4つのパネル。<a class="workflow-map-full" href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 更新前に**dosya Backup → Schedule**を開き、スケジュール、時刻、ローカルの保持数、除外設定、安全コピーの選択、メールの選択を記録してください。**dosya**タブから接続先のワークスペースとフォルダーも記録します。
2. サーバーが引き続きWordPress 6.0以降、PHP 7.4以降、64ビットPHP、MySQLまたはMariaDBの要件を満たすことを確認してください。プラグインのコードを変更する前に使用可能なサイトバックアップを作成します。
3. 公式の`dosya-backup.zip`を**Plugins → Add New → Upload Plugin**で使用するか、同じパッケージが提供される場合は通常のWordPress更新操作を使用します。更新のためにプラグインのデータを削除しないでください。
4. 有効化と、その後のバージョン移行を区別してください。`PHP_INT_SIZE < 8`となる64ビット以外のPHP、未対応のデータベース、ジョブテーブルのインストールなど有効化時の失敗では、プラグインが無効化され`wp_die`で停止します。通常の`plugins_loaded`初期化中にバージョン移行のテーブル処理が失敗した場合は、代わりに初期化エラーを記録し、そのリクエストではプラグインが待機状態になります。
5. **dosya Backup**を開き直し、保存されたスケジュールと接続情報を確認してください。**Connection to dosya lost**と表示される場合はサイトキーを貼り付けたりコピーしたりせず再接続します。
6. 手動でデータベースバックアップを1回実行し、最終バッジとログを確認してください。このテストは限られたデータでジョブテーブルへのアクセス、アーカイブの作成、既存のリモート認証情報を確認します。

無効化すると予定済みと待機中のAction Schedulerフックが削除されます。自動バックアップが必要な場合はプラグインを無効のままにしないでください。更新自体は古いバックアップを復元できることを検証しないため、更新前のコピーを保持してください。

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="dosya WordPressプラグインの更新に関する参考画面。プラグインの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya WordPressプラグインの更新に関する参考画面。プラグインの概要。<a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

更新されたプラグインが読み込まれ、意図した保存済み設定を保持し、制御されたバックアップを完了します。バージョン移行ではジョブテーブルのインストールが成功してから、新しいプラグインデータベースバージョンが記録されます。

## 関連ガイド

- [WordPressを接続する](/integrations/wordpress-connect)
- [バックアップを管理する](/integrations/wordpress-backups)
