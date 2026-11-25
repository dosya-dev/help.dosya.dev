---
{
  "articleId": "hc-api-key-upload-only",
  "locale": "ja",
  "revision": 1,
  "title": "アップロードのみ可能なdosya APIキーを作成する",
  "summary": "アップロードのみのRESTキーを作成し、一覧へのアクセスなしでファイル転送を開始・完了して、応答または別の信頼できる画面で結果を確認します。",
  "category": "developers",
  "articleSlug": "api-key-upload-only",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/lib/access/rest-scope.ts、apps/api/src/lib/upload/init-gates.ts、apps/api/src/lib/upload/upload-page-gate.unit.test.ts、apps/api/src/pages/api/upload/init.ts、apps/api/src/pages/api/upload/[sessionId]/status.ts、apps/api/src/pages/api/upload/[sessionId]/complete.ts、apps/api/src/pages/api/folders/index.ts、apps/web/src/lib/api-keys.tsを照合してローカルで確認しました。アップロードのみの処理と拒否の確認は本番環境では再実施していません。",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "APIキー アップロードのみ",
    "APIキーの操作",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "044a824191533f00ef2040c21cec6d811b506e99344750ca3350f931bcd722be"
}
---
**アップロードのみ**のREST認証情報では、フォルダーの作成と、状態の問い合わせを含むアップロード処理ができます。同じキーで後からファイルの一覧を表示することはできません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" alt="4つのパネルに、Upload onlyのRESTキーの作成、固有の名前を付けた転送の開始、完了時の受領情報の保存、GET filesが拒否されることの確認が表示されています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>4つのパネルに、Upload onlyのRESTキーの作成、固有の名前を付けた転送の開始、完了時の受領情報の保存、GET filesが拒否されることの確認が表示されています。 <a class="workflow-map-full" href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 対応する設定

権限カードには**新しいファイルを追加してください。既存のファイルは読み取りも削除もできません。**と表示されます。**REST API**を選択し、可能であればワークスペースに固定してください。フォルダーを指定するとRESTは完全に使えなくなるため、代わりに各アップロード開始リクエストの本文で`folder_id`を使って転送先を指定してください。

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

同じ名前の既存ファイルがある場合、完了時に新しいバージョンになることがあります。新規作成のみを目的とする取り込みには固有の転送先名を使用してください。完了するとストレージとファイルのメタデータが確定します。後で削除するには通常のゴミ箱への移動が必要です。

## 期待される結果

アップロードの受領情報で保存されたファイルを特定し、別の画面で転送先を確認できます。同じキーでワークスペースのファイル一覧を取得しようとすると403が返ります。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="「アップロードのみ可能なdosya APIキーを作成する」の参考画面。Get API KeyとView SDKsのリンクがあるdosya REST APIの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「アップロードのみ可能なdosya APIキーを作成する」の参考画面。Get API KeyとView SDKsのリンクがあるdosya REST APIの概要ページ。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 関連ガイド

- [APIキーを作成する](/developers/api-key)
- [キーのスコープを選ぶ](/developers/api-key-scopes)
