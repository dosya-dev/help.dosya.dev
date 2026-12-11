---
{
  "articleId": "hc-api-key-upload-only",
  "locale": "ja",
  "revision": 2,
  "title": "アップロードのみ可能なdosya APIキーを作成する",
  "summary": "アップロードのみのRESTキーを作成し、一覧へのアクセスなしでファイル転送を開始・完了して、応答または別の信頼できる画面で結果を確認します。",
  "category": "developers",
  "articleSlug": "api-key-upload-only",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-12-11にapps/web/src/lib/api-keys.ts、apps/api/src/lib/access/rest-scope.ts、apps/api/src/lib/access/create-only.ts、apps/api/src/pages/api/upload/init.create-only.unit.test.tsを照合してローカルで確認しました。同名のアップロードを拒否する動作は本番に反映済みです。この改訂の例は実サービスでは実行していません。",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-api-key-backup"
  ],
  "keywords": [
    "APIキー アップロードのみ",
    "APIキーの操作",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 6,
  "sourceHash": "7d549988f2ebec5acea0718b4959210b0ef977afc754564b5cd4fa74e6d12508"
}
---
**アップロードのみ**のREST認証情報では、フォルダーの作成と、状態の問い合わせを含むアップロード処理ができます。同じキーで後からファイルの一覧を表示することはできません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" alt="4つのパネルに、Upload onlyのRESTキーの作成、固有の名前を付けた転送の開始、完了時の受領情報の保存、GET filesが拒否されることの確認が表示されています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>4つのパネルに、Upload onlyのRESTキーの作成、固有の名前を付けた転送の開始、完了時の受領情報の保存、GET filesが拒否されることの確認が表示されています。 <a class="workflow-map-full" href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 対応する設定

権限カードには**新しいファイルの追加のみ可能です。既存のファイルは読み取りも削除もできません。**と表示されます。**REST API**を選択し、可能であればワークスペースに固定してください。フォルダーを指定するとRESTは完全に使えなくなるため、代わりに各アップロード開始リクエストの本文で`folder_id`を使って転送先を指定してください。

通常のRESTアップロードには、ワークスペースのロールに`upload_files`と`access_upload`の両方が必要です。SFTPだけは`access_sftp`がゲートウェイを制御するため、`access_upload`を経由しません。転送先フォルダーの作成にはさらに`create_folders`が必要です。

## 手順

1. **プロフィール → API（APIキー）**を開き、**API：APIキーを作成**を押して、取り込みジョブに名前を付け、**アップロードのみ**を選択してください。
2. **制限と有効期限**で**REST API**を有効にし、転送先のワークスペースに固定して、フォルダーは指定しないでください。
3. 一度だけ表示されるシークレットを生成し、`POST /api/upload/init`と対象の`folder_id`を使って固有の名前の小さなテストを開始してください。
4. 返された単一PUTまたはマルチパートのURLでデータを送信し、完了応答の`file.id`と実際の`size_bytes`を保存してください。
5. アップロード用の認証情報で`GET /api/files?workspace_id=wks_…`を試し、一覧ではなくスコープによる拒否が返ることを確認してください。
6. 完了時の受領情報、dosyaの画面、または別の信頼できる読み取り用認証情報で新しいファイルを確認し、使い捨てのテストキーであれば取り消してください。

## 許可される操作と拒否される操作

`/api/upload`プレフィックスのすべてはGETの状態確認ルートも含めて書き込み操作に分類されるため、セッションを作成したキーで再開できます。`POST /api/folders`も書き込み操作です。通常の読み取り、移動、削除、管理操作はアップロードのみの権限には含まれません。

拒否された一覧リクエストには`This credential's scope is 'upload' and cannot perform GET /api/files`と表示されます。プロトコル、固定先、ロール、ファイル容量、容量、拡張子、ロック、同時実行のルールによって、アップロードがそれ以前に別のメッセージとともに拒否される場合もあります。

アップロードのみのキーが、すでにあるファイルを変更することはありません。転送先フォルダーに同じ名前の有効なファイルがある場合や、リクエストで既存のファイルIDを指定した場合、アップロードはデータが保存される前に`This API key can only upload new files; it cannot replace an existing file.`で拒否されます。ゴミ箱にある同名のファイルはアップロードを妨げず、新しいファイルがその隣に作成されます。変更されたファイルを新しいバージョンとして送り直す必要があるジョブでは、代わりに[バックアップ用のキー](/developers/api-key-backup)を使用してください。アップロードしたファイルを後で削除するには、通常のゴミ箱への移動が必要です。

## 期待される結果

アップロードの受領情報で保存されたファイルを特定し、別の画面で転送先を確認できます。同じキーでワークスペースのファイル一覧を取得しようとすると403が返ります。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="「アップロードのみ可能なdosya APIキーを作成する」の参考画面。Get API KeyとView SDKsのリンクがあるdosya REST APIの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「アップロードのみ可能なdosya APIキーを作成する」の参考画面。Get API KeyとView SDKsのリンクがあるdosya REST APIの概要ページ。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 関連ガイド

- [APIキーを作成する](/developers/api-key)
- [キーのスコープを選ぶ](/developers/api-key-scopes)
- [バックアップ用のAPIキーを作成する](/developers/api-key-backup)
