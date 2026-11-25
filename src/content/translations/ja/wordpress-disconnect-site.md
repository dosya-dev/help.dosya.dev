---
{
  "articleId": "hc-wordpress-disconnect-site",
  "locale": "ja",
  "revision": 1,
  "title": "WordPressサイトの接続を安全に解除する",
  "summary": "WordPressサイト専用の制限付きキーを失効させ、その後のオフサイトへのアップロードを停止し、保存済みバックアップを維持して、安全な再接続方法を確認します。",
  "category": "integrations",
  "articleSlug": "wordpress-disconnect-site",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に実装を確認し、本番サイトで接続解除は実行していません。確認先：apps/web/src/pages/integrations/wordpress.tsx；apps/web/src/pages/integrations/wordpress.test.tsx；apps/api/src/pages/api/wp/sites/[id]/disconnect.ts；apps/api/src/pages/api/wp/sites/[id]/disconnect.unit.test.ts；apps/wordpress/src/Wp/Connector.php；apps/wordpress/src/Wp/Admin/AdminPage.php；apps/wordpress/assets/js/dosya.js；apps/wordpress/src/Wp/SiteKeyStore.php。図は確認した判断の流れを示します。2026-10-23の限定的な確認：apps/wordpress/assets/js/dosya.jsはwp-adminでwindow.confirmを使い、apps/web/src/pages/integrations/wordpress.tsxはCancelとDisconnectのボタンを表示します。確認操作を画面ごとに区別し、記事全体の元の確認日は維持しています。",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress 接続解除",
    "WordPress バックアップ操作",
    "WordPress サイトキーの失効",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "b4cbdf67ff31ed04a3f2c6af9c79d3f774e39eef64753b8adec26ca670c5e1a7"
}
---
接続を解除するとサイト専用の制限付きdosyaキーが失効し、その後のオフサイトへのアップロードができなくなります。dosyaに保存済みのバックアップ、そのフォルダー、データベースの行、有効な保護ロックは残ります。

<figure class="help-screenshot"><a href="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp" alt="サイトの特定、保持するバックアップの確認、確認操作、アクセスの失効を示す安全なWordPress接続解除の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>確認する前に復元可能なコピーを確認してください。接続解除は選択したサイトのアクセスを削除しますが、アップロード済みのバックアップは残します。<a href="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 利用できる操作を選んでください。サイトを接続したアカウントはdosyaの**連携 → WordPress**を、WordPress管理者はそのインストールの**dosya Backup → dosya**を使用できます。
2. 接続解除前に正確なサイト名とホストを確認してください。オフサイトからの復旧が必要な場合はフォルダーを開き、使用可能な保存済みコピーが1つ以上あることを確認してください。
3. dosyaで**Actions for _site_**を開き、**接続を解除**を選んで、**Disconnect _site_ from dosya? Backups already stored in dosya are kept.**を読んでください。wp-adminでは**Disconnect**を押し、同様のサイト単位の警告を読んでください。
4. Webアプリで接続を維持するには**キャンセル**、続行するには**接続を解除**を選んでください。wp-adminではブラウザ標準の確認をキャンセルまたは承認してください。ボタンはプラグインではなくブラウザが提供します。
5. Webアプリでは**サイトの接続を解除しました。**と`_site_ is no longer connected. Its backups are kept.`を待ってください。行が有効な一覧から削除されます。
6. wp-adminではリクエスト後にページが再読み込みされ、接続カードが**Store copies in dosya**と**Connect to dosya**の表示に戻ります。

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="サイト行のメニューからDisconnect操作を開けるWordPress連携の概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Webでは指定した行の接続を解除し、wp-adminでもそのサイト自身の認証情報を使って解除できます。<a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

APIキーが削除され、キャッシュエントリが無効化され、接続サイトのレコードは接続解除状態になります。既存のリモートバックアップのレコード、ファイル、フォルダー、ロックは維持されます。WordPressサーバー上のローカルバックアップは変更されません。

認証情報の失効は元に戻せません。再接続では新しいサイトキーを発行して承認し、一意の接尾辞が付いた別のサイトフォルダーが作成される場合があります。保持されたフォルダーを再利用したと決めつけず、新しい**Folder**の値を確認してください。

## 失敗時と復旧時の動作

- dosyaで**接続を解除できませんでした。**と表示された場合、サーバーは失効を確認していません。ダイアログの状態を保ち、接続を確認してから再試行してください。
- wp-adminではプラグインはまず進行中のリモートアップロードの中止とリモートでの接続解除を試み、その呼び出しが失敗してもローカルに保存されたキーを消去します。ページが**Store copies in dosya**に戻った場合は、次のオフサイトコピーを作成する前に再接続してください。
- 後でdosyaに**This site was disconnected from dosya.dev**と表示された場合は**Connect again**を選択してください。アップロードの停止中もdosyaに保存済みのバックアップは保持されます。
- 接続解除してもWordPressのローカルスケジュールは停止しません。**Schedule**タブで**Automatic backups**を**Off**にするまで、予定されたジョブがサーバー上だけのバックアップを作成し続ける場合があります。

## 関連ガイド

- [WordPressを接続する](/integrations/wordpress-connect)
- [WordPressバックアップを管理する](/integrations/wordpress-backups)
