---
{
  "articleId": "hc-wordpress-connect",
  "locale": "ja",
  "revision": 1,
  "title": "WordPressサイトを接続する",
  "summary": "wp-adminからdosya Backupを接続し、許可されたワークスペースを選んでサイトを承認し、制限されたバックアップキー、フォルダー、状態を確認します。",
  "category": "integrations",
  "articleSlug": "wordpress-connect",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に実装を確認しました。本番サイトは接続していません。確認先：apps/wordpress/README.md；apps/wordpress/src/Wp/Plugin.php；apps/wordpress/src/Wp/Connector.php；apps/wordpress/src/Wp/Admin/Connect.php；apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php；apps/web/src/pages/connect/wordpress.tsx；apps/api/src/lib/wp/connect.ts；apps/api/src/lib/plans.ts；apps/api/src/pages/api/wp/connect/authorize.ts；apps/web/src/pages/connect/wordpress.test.tsx。手順図は本番環境の画像ではなく、確認した操作と結果を示します。",
  "related": [
    "hc-cloud-import-connect",
    "hc-contact-support"
  ],
  "keywords": [
    "WordPress バックアップ",
    "WordPress 接続",
    "WordPress 連携",
    "ファイルアップロード"
  ],
  "sourceRevision": 7,
  "sourceHash": "c0ec17ca9752810ab1a19dba869e4ed76a3b5d2fa929e85f9d12b00974169ce8"
}
---
WordPressからdosya Backupプラグインを接続し、オフサイトのコピーを保存する場所を選んで、そのサイト専用の認証情報を承認してください。接続時にWordPress管理者のパスワードを求められることはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" alt="dosyaタブからワークスペースの承認、Connected to dosyaの状態までを示すWordPress接続の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>サイトのdosya Backup画面から開始し、ブラウザで表示されたホストとワークスペースを承認して、接続カードに戻ってください。<a class="workflow-map-full" href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 接続する前に

- プラグインにはWordPress 6.0以降、PHP 7.4以降、64ビットPHP、`mysqli`を通じたMySQLまたはMariaDBが必要です。PHPのZIP拡張機能は不要です。
- 単一サイトではWordPressの`manage_options`権限を持つロールでサインインしてください。マルチサイトでは`manage_network_options`を持つネットワーク管理者を使用してください。
- 承認するdosyaアカウントは、選択したワークスペースのフォルダー範囲が制限されていないメンバーで、`create_folders`と`upload_files`の両方が必要です。フォルダーに制限されたメンバーはワークスペースのルートにサイトフォルダーを作成できません。
- プランには接続サイト数と保持・保護の上限があります。Freeは1サイト／7日／24時間、Starterは3／30／72、Plusは10／90／168、Proは25／180／336、Businessは無制限／365／720です。これらはプランの上限であり、接続に自動設定される値ではありません。新しい接続は現在、実効プランの上限内で7日間の保持と24時間の保護から始まります。実際の値は接続済みサイトの**Retention**と**Protection**を確認してください。

## 手順

1. wp-adminで**dosya Backup**を開き、**dosya**タブを選び、**Connect to dosya**を押してください。
2. dosyaにサインインを求められたら、そのブラウザでサインインしてください。保存済みの接続URLを再利用しないでください。WordPressは保留中のリクエストを15分間保持し、ワンタイム承認コード自体の有効期間は5分です。
3. **Connect _host_ to dosya**で、サイト名とホストを接続を開始したWordPressインストールと照合してください。
4. **バックアップの保存先ワークスペース**で目的のワークスペースを選んでください。ページにはプランのサイト数、保持日数、変更不可期間が表示されます。
5. **許可**を押してください。dosyaは`WordPress Backups/<site name> (<host>)`を作成します。その名前がある場合は`(2)`、`(3)`など利用可能な接尾辞を使います。
6. ブラウザがwp-adminに戻ったら**Connected to dosya**を探してください。バックアップを実行する前にアカウント、ワークスペース、**Folder**、**Retention**、**Protection**の値を確認してください。

発行されたサイトキーは、そのサイトのバックアップフォルダーへの書き込みとバックアップの登録ができます。ワークスペースの他の場所の閲覧、バックアップの上書き、保護されたコピーの削除はできません。

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="APIキーを貼り付ける代わりにAllowでキーを作成するWordPressとの違いを示すdosyaのZapier連携ページ。" width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>他の連携にはAPIキーの設定がある場合もありますが、WordPressは専用の**Connect to dosya**承認を使用します。手動で作成したフルアクセスキーを渡さないでください。<a href="/screenshots/zapier-setup-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できること

wp-adminカードに**Connected to dosya**と表示され、選択したワークスペースとサイトフォルダーが示されます。**Open in dosya ↗**と**Disconnect**を使用できます。最初のバックアップはサーバーに保存し、表示されたフォルダーに2つ目のコピーをアップロードできます。

## 接続できない場合

- **Your plan's connected site limit is reached.** 未使用のサイトを接続解除するか、サイト数の上限が高いプランを選んでください。
- **You don't have permission to back up a site into this workspace.** ワークスペースの管理者にフォルダー作成とアップロードの権限を依頼するか、すでに権限を持つワークスペースを選んでください。
- **This connect link expired or was already used. Start again.** プラグインの**dosya**タブに戻り、新しいリクエストを開始してください。
- **This connect link does not match the request this site started. Start again.** 同じwp-adminセッションと最新のブラウザタブを使用してください。状態は各リクエストに紐付いています。
- **The site's folder in dosya no longer exists. Connect the site again.** 再承認すると新しいサイトフォルダーと制限付きキーが作成されます。削除されたフォルダーは復元されません。
- **Connecting was cancelled. Nothing was changed.** 表示されたサイトとワークスペースを承認する準備ができてから再開してください。

## 関連ガイド

- [クラウドアカウントを接続する](/integrations/connect-cloud-account)
- [サポートに連絡する](/troubleshooting/contact-support)
