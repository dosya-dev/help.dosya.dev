---
{
  "articleId": "hc-webdav-mount-finder",
  "locale": "ja",
  "revision": 1,
  "title": "macOS FinderでdosyaのWebDAVをマウントする",
  "summary": "dosyaのWebDAV URL、ユーザー名としてのメールアドレス、制限付きAPIキーを使って、アクティブなワークスペースをmacOS Finderにマウントし、接続できない場合の原因を調べます。",
  "category": "integrations",
  "articleSlug": "webdav-mount-finder",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/integrations/webdav.tsx、apps/web/src/lib/integrations.ts、apps/web/src/components/api-keys/create-key-dialog.tsx、apps/api/src/lib/webdav/auth.ts、apps/api/src/pages/webdav/[...path].tsおよびWebDAVのメソッドハンドラーをローカルの実装で確認しました。Finderのマウントと本番環境の認証情報は使用していません。",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "WebDAV Finder マウント",
    "macOS クラウドストレージ マウント",
    "dosya WebDAV URL",
    "制限付きWebDAVキー"
  ],
  "sourceRevision": 5,
  "sourceHash": "b70ebd1815f6ec8eeff1d55c6c73bccd463dc9c678d91e695bb0a9fcb597b626"
}
---
Finderでは、dosyaのワークスペースを1つネットワークボリュームとしてマウントできます。そのワークスペースの**連携 → WebDAV**に表示されたエンドポイントを使います。エンドポイントにはワークスペースID、エンコードされた表示ラベル、末尾のスラッシュが含まれます。IDでワークスペースが選択されます。末尾の名前はマウントされたボリュームのラベルに使われるだけなので、ワークスペース名を変更しても既存のマウントは無効になりません。

<figure class="help-screenshot"><a href="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp"><img src="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp" alt="dosyaのワークスペースエンドポイント、ユーザー名に使うアカウントのメールアドレス、パスワードに使うAPIキー、マウントされたワークスペースボリュームを示すFinderのWebDAV接続手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>ワークスペース固有のHTTPSアドレスとHTTP Basic認証情報を使い、Finderに目的のdosyaのツリーが表示されることを確認してください。<a href="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

ワークスペースのロールには**WebDAV access**が必要です。権限がない場合、連携ページに**このロールではWebDAVを使用できません**と表示され、認証情報が拒否されることが説明されます。Finderのトラブルシューティングを始める前に、オーナーまたは管理者にロールの変更を依頼してください。

**プロフィール → API（APIキー）**で専用のキーを作成してください。**制限と有効期限 → アクセス範囲はどこまでですか？**で**選択したもののみ**を選択し、**WebDAV**を有効にします。**読み取り専用**キーでは一覧表示とダウンロードができます。Finderでアップロード、移動、名前の変更、削除が必要な場合に限り、**フルアクセス**を使ってください。キーをこのワークスペースに固定することもできます。任意のフォルダーアンカーを設定すると、そのフォルダーがマウントのルートになり、`Documents`、`Videos`、`Images`、`Shared`、`Deleted`のスマートビューを含め、その上位や同階層の項目は表示されません。

キーが表示されたらコピーし、安全に保管してください。Finderでは、キーのオーナーのdosyaアカウントのメールアドレスをユーザー名に、完全な`dos_…`キーをパスワードに使います。

## 手順

1. dosyaでマウントするワークスペースに切り替え、**連携 → WebDAV**を開きます。
2. **エンドポイントと認証情報**の下にあるアドレスをコピーします。形式は`https://api.dosya.dev/webdav/mount/WORKSPACE_ID/WORKSPACE_LABEL/`です。末尾のスラッシュも含めてください。
3. Finderで**移動 → サーバへ接続…**を選択するか、<kbd>Command</kbd>+<kbd>K</kbd>を押します。
4. コピーしたHTTPSアドレスを貼り付け、**接続**を選択します。
5. Finderに認証方法を求められたら、登録ユーザーを選択します。**名前**にAPIキーのオーナーのアカウントメールアドレスを入力し、**パスワード**に`dos_…`キーを貼り付けます。
6. 接続を完了し、新しいFinderボリュームを開きます。既知のフォルダーを確認し、小さなテストファイルをダウンロードします。書き込み可能なキーの場合は、確認用のフォルダーを作成し、確認後に削除します。

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="ワークスペースのエンドポイントとmacOS Finderの接続手順が表示されたdosyaのWebDAV連携ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>連携ページには、アクティブなワークスペースの正確なエンドポイントと、メールアドレスとAPIキーによる認証方法が表示されます。<a href="/screenshots/developer-webdav-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## トラブルシューティング

- 認証情報を繰り返し求められる場合、通常はBasic認証の組み合わせが拒否されています。ユーザー名がキーのオーナーのメールアドレスであること、パスワードが`dos_`で始まること、キーが有効でプロトコル一覧にWebDAVが含まれることを確認してください。不正な形式または無効な組み合わせには`Unauthorized`が返されます。
- **This API key is pinned to a different workspace**は、アドレスとキーが異なるワークスペースを指定していることを示します。キーが固定されたワークスペースに切り替え、エンドポイントをもう一度コピーしてください。
- **This role is not permitted to use WebDAV**はロールの権限の問題です。Finderの設定を変更してもアクセス権は付与されません。
- **This API key's anchor folder is no longer available**は、認証情報のフォルダーがゴミ箱に移動されたか削除されたことを示します。そのフォルダーを復元するか、利用可能なアンカーを指定した代わりのキーを発行してください。
- アンカー付きキーはRESTとSFTPでは意図的に拒否されますが、WebDAVとS3では有効です。Finderに目的のフォルダーではなくワークスペースのルートが表示された場合は、操作を止め、キーの**ワークスペース**と**フォルダー**の制限を確認してください。
- `Read only`キーは書き込みを拒否します。Finderでボリュームが通常どおり表示されても、作成、名前の変更、削除ができない場合があります。読み取りテストを通すためだけにスコープを広げないでください。

Finderのボリュームを接続解除してもクラウドのデータは変わりません。フルアクセスのマウントを通じて削除するとdosyaのコンテンツが変更され、メンバーの削除権限とロックのルールが適用されます。

## 期待される結果

Finderにエンドポイント末尾のラベルを名前とするボリュームが表示され、認証情報で許可されたワークスペースまたはアンカー配下のツリーだけが一覧表示されます。小さなファイルの読み取りテストが成功します。書き込みを試みた場合は、キーのスコープとロールのファイル権限の両方に従います。

## 関連ガイド

- [WebDAVに接続する](/integrations/webdav)
- [Cyberduckを使う](/integrations/webdav-cyberduck)
