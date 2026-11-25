---
{
  "articleId": "hc-wordpress-connect-workspace",
  "locale": "ja",
  "revision": 1,
  "title": "WordPressサイトをdosyaワークスペースに接続する",
  "summary": "WordPressサイトを1つのdosyaワークスペースに承認し、範囲が制限されたサイトキーと、そのフォルダー、保持期間、保護を確認します。",
  "category": "integrations",
  "articleSlug": "wordpress-connect-workspace",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/connect/wordpress.tsx、apps/api/src/lib/wp/connect.ts、apps/api/src/pages/api/wp/connect/authorize.ts、apps/api/src/pages/api/wp/connect/exchange.ts、apps/wordpress/src/Wp/Connector.php、apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php、apps/wordpress/readme.txtの実装をローカルで確認しました。WordPressサイトを接続する本手順の本番環境の動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress ワークスペース 接続",
    "WordPressバックアップの操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "b47995de6f0d65efb97c5758448b8f0000c6dc354f5f760702e0d2edb22786ba"
}
---
接続手順では1つのWordPressインストールに、新しく作成されたサイトフォルダーに制限された専用の`wp_site`キーを付与します。プラグインにワークスペース全体へのアクセスを与えるものではありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" alt="Connect to dosyaを開始し、すべての所属ワークスペースから選択してAllow時に権限を確認し、制限されたフォルダーへの許可を承認して接続情報を確認する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>dosyaへの接続を開始し、所属するワークスペースから選択して承認時の権限確認を受け、制限されたフォルダーへの許可と接続情報を確認してください。<a class="workflow-map-full" href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. WordPress 6.0以降、PHP 7.4以降、MySQLまたはMariaDBの接続、64ビットPHPを確認してください。対象ワークスペースに所属するdosyaアカウントにサインインしてください。
2. wp-adminで**dosya Backup → dosya**を開き、**Connect to dosya**を選択してください。ブラウザの承認リクエストはWordPress側で15分後に期限切れになります。
3. **バックアップの保存先ワークスペース**で目的のワークスペースを選択してください。選択画面には所属するすべてのワークスペースが表示され、現在のワークスペースがあればそれが、なければ最初の行が標準で選択されます。バックアップ権限で事前に絞り込まれません。
4. 許可内容を読み、**許可**を1回選択してください。認可には別途`create_folders`と`upload_files`の両方が必要です。ロールの権限が不足すると**You don't have permission to back up a site into this workspace**が返され、接続は作成されません。承認されたサイトキーは新しい`WordPress Backups`サイトフォルダーに制限されます。
5. ワンタイム交換の有効期間内にwp-adminに戻ってください。認可コードは5分間有効で、再利用できません。期限切れの場合は**This connect link expired or was already used. Start again.**と表示されます。
6. **Connected to dosya**を確認し、**Folder**、**Retention**、**Protection**の値を記録してください。その後、手動バックアップを1回実行し、オフサイトのバッジを待ってください。

サイトはアドレス、名前、バックアップデータをdosyaに送信します。PHP sodiumが利用できない場合、保存されたサイトキーがWordPressのデータベースに暗号化されず保存されるという警告が表示されます。

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="WordPressサイトとdosyaワークスペースの接続に関するdosya WordPressプラグインの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>WordPressサイトをdosyaワークスペースに接続する際の参考となるdosya WordPressプラグインの概要ページ。<a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できること

サイトには`WordPress Backups`の下に専用の制限付き認証情報と固有のフォルダーが作成され、dosyaタブにアカウントとワークスペースが表示されます。現在の新規接続は7日間の保持と24時間の保護で始まります。プランページにより高い上限が表示されても、実際に表示された値が適用されます。

## 関連ガイド

- [WordPressを接続する](/integrations/wordpress-connect)
- [WordPressのバックアップを管理する](/integrations/wordpress-backups)
