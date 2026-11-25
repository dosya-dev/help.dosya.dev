---
{
  "articleId": "hc-wordpress-reconnect-site",
  "locale": "ja",
  "revision": 1,
  "title": "切断されたWordPressサイトを再接続する",
  "summary": "失効またはローカルキーの喪失後にWordPressサイトを再接続し、既存のクラウドバックアップを保持して、新しく制限されたアップロード先を安全に確認します。",
  "category": "integrations",
  "articleSlug": "wordpress-reconnect-site",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php、apps/wordpress/src/Wp/Connector.php、apps/api/src/pages/api/wp/connect/authorize.ts、apps/api/src/pages/api/wp/connect/exchange.ts、apps/api/src/pages/api/wp/sites/[id]/disconnect.tsを参照してローカルで実装を確認しました。このWordPressの手順の本番環境での動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress サイト 再接続",
    "WordPressバックアップのトラブルシューティング",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "d997d122569300700e23c20c9e33b5327f9fd51e85ccdc33fff178326f15d51e"
}
---
保存済みサイトキーが失効した場合や、WordPressのセキュリティキーが変わって復号できなくなった場合は再接続が必要です。既存のdosyaバックアップは保持されますが、新しい承認が完了するまでアップロードは一時停止します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" alt="読み取れないキーや失効したキーを特定し、Connect againを承認して、新しいサイトフォルダーを記録し、手動バックアップがdosyaに届くことを確認する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>読み取れないキーや失効したキーを特定し、Connect againを承認して、新しいサイトフォルダーを記録し、手動バックアップがdosyaに届くことを確認する4つのパネル。<a class="workflow-map-full" href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **dosya Backup → dosya**を開き、状態を確認してください。**Connection to dosya lost**はローカルのセキュリティキーが変更されたこと、**This site was disconnected from dosya.dev**はリモートキーが失効したことを意味します。
2. まだ表示される場合は、以前のフォルダー、最終アップロード、保持期間、保護を記録してください。アクセスの復旧中に古いバックアップファイルを削除しないでください。
3. **Connect again**を選び、目的のdosyaアカウントにサインインして、正しいワークスペースの**バックアップの保存先ワークスペース**を選択します。
4. **許可**を1回選択し、速やかに戻ってください。認可コードは1回限りで5分後に失効します。WordPressの保留中リクエストは15分後に期限切れになります。
5. 新しい**Connected to dosya**カードを確認します。この手順では新しいサイト認証情報が作成され、一意の接尾辞付きサイトフォルダーが作られる場合があるため、以前のリモートチェーンに再接続されると考えないでください。
6. 手動バックアップを1回開始し、**dosya · not verified**または**dosya · verified**を待ちます。保持された古いコピーを変更する前に、**Open in dosya ↗**で新しいフォルダーを確認してください。

ブラウザに**This connect link expired or was already used. Start again.**と表示された場合は、wp-adminから新しい承認を開始してください。別のブラウザセッションのURLやコードは再利用しないでください。

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="切断されたWordPressサイトの再接続に関する参考画面。dosya WordPressプラグインの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>切断されたWordPressサイトの再接続に関する参考画面。dosya WordPressプラグインの概要。<a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

サイトフォルダーに制限された新しい認証情報を使ってアップロードが再開されます。以前に保存されたバックアップはdosyaに残り、切断や再接続では削除されません。新しい接続は現在のフルバックアップから独自に開始します。

## 関連ガイド

- [WordPressを接続する](/integrations/wordpress-connect)
- [バックアップを管理する](/integrations/wordpress-backups)
