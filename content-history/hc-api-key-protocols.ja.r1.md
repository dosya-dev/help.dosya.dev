---
{
  "articleId": "hc-api-key-protocols",
  "locale": "ja",
  "revision": 1,
  "title": "APIキーを選択したプロトコルに制限",
  "summary": "1つのAPIキーを選択したREST、WebDAV、SFTP、S3の接続先に制限します。許可された接続と拒否される接続をテストし、サーバーで強制できない組み合わせを避けます。",
  "category": "developers",
  "articleSlug": "api-key-protocols",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/web/src/lib/api-keys.ts、apps/web/src/components/api-keys/create-key-dialog.tsx、apps/web/src/components/api-keys/api-keys-section.tsx、apps/api/src/pages/api/me/api-keys/s3-credentials.ts、apps/api/src/pages/webdav/[...path].ts、apps/api/src/pages/s3/[...path].ts、apps/api/src/lib/access/gate.ts、apps/api/src/lib/access/credential.ts、apps/api/src/middleware.ts、apps/ftp-server/src/access.ts、apps/ftp-server/src/sftp.tsを照合してローカルで確認しました。本番環境の状態：プロトコルの互換性一覧は実サービスでの確認を待っています。",
  "related": [
    "hc-api-key",
    "hc-webdav-connect",
    "hc-rclone-copy"
  ],
  "keywords": [
    "プロトコル制限キー",
    "WebDAVキー",
    "S3キー",
    "SFTPキー",
    "REST APIキー",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "a528b89d1ae7935e55e12000baaa152927711e80fad42efaf82102aff5273a89"
}
---
プロトコルの設定は、どのネットワーク接続先がシークレットを受け付けるかを決めます。操作権限、ワークスペースの範囲、ロールの確認、接続元の条件、使用量の上限と併せて適用されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" alt="必要なプロトコルの選択、別のS3認証情報とロール権限の準備、許可された接続のテスト、未選択の接続でJSON、DAV、S3またはクライアントによる拒否を確認する流れを4つのパネルで示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>必要なプロトコルの選択、別のS3認証情報とロール権限の準備、許可された接続のテスト、未選択の接続でJSON、DAV、S3またはクライアントによる拒否を確認する流れを4つのパネルで示しています。<a class="workflow-map-full" href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 使用可能な接続先

**制限と有効期限** → **アクセス範囲はどこまでですか？**で、**すべてのプロトコル**または**選択したもののみ**を選択してください。選択できる接続先は**WebDAV**、**SFTP**、**「S3」ゲートウェイ**、**REST API**です。

個別にプロトコルを選ぶ場合は、少なくとも1つにチェックを入れてください。何も選ばないと、作成時に制限が送信されず、サーバーはすべての接続先へのアクセスに制限がないものとして保存します。

## 手順

1. ツールの製品名から推測せず、クライアントが実際に使う接続先を確認してください。
2. **API：APIキーを作成**を開き、必要最小限の操作権限を選んで**制限と有効期限**を展開してください。
3. **選択したもののみ**を選び、必要な接続先にそれぞれチェックを入れ、関係のない接続先は選択しないでください。
4. ワークスペースの範囲を確認してください。フォルダーアンカーとRESTまたはSFTPは組み合わせないでください。他の項目を選択していても、アンカー付きの認証情報はWebDAVとS3でのみ使えます。
5. キーを生成して保存してください。S3の場合は別途、**「S3」の認証情報**の**有効化**を選び、一度だけ表示されるアクセスキーIDとシークレットをエンドポイントとリージョンとともにコピーしてください。
6. チェックした接続先で安全なリクエストを完了し、次に未選択の接続先をテストして、操作が成功せずそのプロトコルで拒否されることを確認してください。

## 互換性のルール

接続先を選んでも、読み取りや書き込みの権限は付与されません。**読み取り専用**キーでは有効なプロトコルでも変更はできず、**アップロードのみ**には一覧表示の権限が与えられません。現在のロールには、それぞれのゲートウェイに応じて`access_webdav`、`access_sftp`、`access_s3`も必要です。RESTのルートにはそれぞれのロール権限が適用されます。

フォルダーアンカーはWebDAVとS3でのみ強制されます。RESTやSFTPを追加しても、その組み合わせは使用できません。S3は表示された`dos_…`の値では認証されず、別途有効にしたアクセスキーIDとシークレットアクセスキーが必要です。SFTPサーバーはユーザーに代わって接続するため、**許可するIP範囲**が設定されたキーではSFTPを使用できません。拒否時には接続元アドレスを確認できないことが説明され、別のプロトコルの使用またはIP制限の解除が案内されます。

拒否時の応答本文は接続先ごとに異なります。RESTは`This API key is not permitted to use the api surface`などのJSONを返します。WebDAVはテキストメッセージを含むDAVのXMLエラーを返し、S3はXMLの`AccessDenied`を返します。SFTPではRESTのJSONではなく、クライアントに認証または操作の失敗が表示されます。

保存された認証情報は変更できないため、プロトコルへのアクセスを変更するにはキーを作り直す必要があります。元のキーを取り消すと元に戻せないため、その前に新しい接続先を検証してください。

## 期待される結果

クライアントに必要な選択済みの接続先すべてで認証が成功します。除外した接続先はプロトコル固有の403応答を返すか、クライアントで失敗します。どの選択も認証情報の操作権限を広げません。

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="プロトコルとアクセス先を選択できるdosyaのAPIキー制限画面。" width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>接続先を選択したキーを使うと、誤って再利用した場合の影響を抑えられます。<a href="/screenshots/api-key-restrictions-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 関連ガイド

- [APIキーの作成と管理](/developers/api-key)
- [WebDAVで接続](/integrations/webdav)
- [rcloneを使用](/integrations/rclone)
