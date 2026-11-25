---
{
  "articleId": "hc-api-key-folder",
  "locale": "ja",
  "revision": 1,
  "title": "APIキーをワークスペースのフォルダーに制限",
  "summary": "WebDAVまたはS3用の認証情報を1つのフォルダーに固定し、マウントされたサブツリーを確認します。アンカーをゴミ箱に移動または完全に削除した場合の影響も説明します。",
  "category": "developers",
  "articleSlug": "api-key-folder-access",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/pages/webdav/[...path].ts、apps/api/src/pages/webdav/[...path].anchor-homes.unit.test.ts、apps/api/src/pages/s3/[...path].ts、apps/api/src/pages/s3/[...path].unit.test.ts、apps/api/src/pages/api/me/api-keys/s3-credentials.ts、apps/api/src/lib/access/gate.ts、apps/api/src/middleware.ts、apps/api/src/lib/access/folder-scoped-keys.ts、apps/ftp-server/src/sftp.ts、apps/web/src/components/api-keys/api-keys-section.tsxを照合してローカルで確認しました。本番環境の状態：アンカーの動作は公開後に再確認が必要です。",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "フォルダーに制限されたAPIキー",
    "ワークスペースキー",
    "フォルダーアンカー",
    "制限された認証情報",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "ec9e9d1aaa4740e5769171a4bfb75305bc80a2b3cc5a8cec62661e2a179c6404"
}
---
フォルダーアンカーを設定すると、選択したサブツリーが認証情報から見えるルートになります。この制限はWebDAVとS3のゲートウェイで実装され、RESTとSFTPには適用されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" alt="フォルダーアンカーの選択、WebDAVまたは一度だけ表示されるS3認証情報の準備、プロトコルのロール権限の確認、同階層のパスへのアクセス拒否を4つのパネルで示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>フォルダーアンカーの選択、WebDAVまたは一度だけ表示されるS3認証情報の準備、プロトコルのロール権限の確認、同階層のパスへのアクセス拒否を4つのパネルで示しています。<a class="workflow-map-full" href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 対応する組み合わせ

**プロフィール → API（APIキー）**を開き、**API：APIキーを作成**を選んで**制限と有効期限**を展開してください。**アクセス範囲はどこまでですか？**でワークスペースを1つ選び、**フォルダーを選択…**を使用してください。選択画面のタイトルは**キーのアクセス範囲をフォルダーに制限**、確定ボタンは**フォルダーを選択**です。

Protocolsで**WebDAV**または**「S3」ゲートウェイ**を選択してください。ワークスペースのロールには、WebDAVでは`access_webdav`、S3では`access_s3`が必要です。通常のRESTは`This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway`を含むJSONを返します。SFTPクライアントには、代わりにゲートウェイ認証またはリクエストの失敗が報告されます。

## 手順

1. アンカーにするフォルダー内と同階層の別フォルダー内にそれぞれ1件のファイルを含む、使い捨てのワークスペースツリーを作成してください。
2. キーのダイアログで必要な操作権限を選び、ワークスペースを固定し、**フォルダーを選択…**からアンカーを選んでWebDAVまたはS3を許可してください。
3. WebDAV用の`dos_…`シークレットを生成してください。S3の場合は保存したキーを展開し、**「S3」の認証情報**の**有効化**を選び、一度だけ表示される**アクセスキーID**、**シークレットアクセスキー**、**エンドポイント**、**リージョン**をコピーしてください。
4. メンバーのロールに該当するプロトコル権限があることを確認し、WebDAVをマウントするかS3のワークスペースにアクセスして、そのルートが選択したフォルダーから始まることを確認してください。
5. 選択したキーの権限に応じて、そのサブツリー内で許可されたテスト項目を読み取るか書き込んでください。
6. 同階層のパスをリクエストして拒否されることを確認し、検証した範囲を記録してから使い捨てキーを取り消してください。

## アンカーのライフサイクル

スコープ、プロトコル、現在のメンバーロール、ロック、その他のキー条件は引き続き適用されます。WebDAVは`This API key is not permitted to use WebDAV`や`This role is not permitted to use WebDAV`などのテキストを返します。S3は同等のゲートウェイまたはロールのメッセージを含むXMLの`AccessDenied`応答を返します。メンバー自身のフォルダー制限によって認証情報の範囲がさらに狭まる場合があります。両者の範囲に互換性がない場合は`This API key is anchored outside your permitted folder`が返されます。

アンカーをゴミ箱に移動すると、WebDAVとS3は`This API key's anchor folder is no longer available`を返します。そのフォルダーを元に戻すと、IDを再び使用できる場合があります。アンカーまたはそれを含むサブツリーを完全に削除すると、そこに固定されたすべてのキーが削除され、REST/S3認証キャッシュが消去されます。キーの削除は取り消せません。

有効なアンカーを移動または名前を変更しても保存済みのフォルダーIDは変わりません。クライアントは新たな範囲の認証情報を受け取るのではなく、同じサブツリーを新しい場所または名前で参照します。

## 期待される結果

プロトコルのルートには選択したフォルダーとその配下が表示され、同階層のデータにはアクセスできません。アンカーをゴミ箱に移動または完全に削除すると、アクセス範囲を広げずにアクセスが拒否されます。

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="ワークスペース、フォルダー、プロトコルの範囲を設定するdosyaのAPIキー制限画面。" width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>フォルダーアンカーと適切な操作権限を組み合わせてください。<a href="/screenshots/api-key-restrictions-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 関連ガイド

- [APIキーの作成と管理](/developers/api-key)
- [キーの権限を選択](/developers/api-key-scopes)
- [メンバーをフォルダーに制限](/workspaces/folder-access)
