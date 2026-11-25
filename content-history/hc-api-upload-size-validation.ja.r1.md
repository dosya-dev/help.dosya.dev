---
{
  "articleId": "hc-api-upload-size-validation",
  "locale": "ja",
  "revision": 1,
  "title": "APIアップロード時のファイルサイズを検証",
  "summary": "宣言サイズと実測サイズの制限を適用し、SHA-256による整合性確認を追加して、dosyaの保存済みファイルの受領情報から最終的な実測バイト数を読み取ります。",
  "category": "developers",
  "articleSlug": "api-upload-size-validation",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/pages/api/upload/file.ts、apps/api/src/pages/api/upload/init.ts、apps/api/src/lib/upload/init-gates.ts、apps/api/src/lib/upload/body-pipeline.ts、apps/api/src/lib/upload/measured-body.ts、apps/api/src/lib/upload/extension-policy.ts、apps/api/src/lib/usage/enforce.ts、apps/api/src/middleware.tsを照合してローカルで確認しました。本番環境でアップロードは作成していません。",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API アップロード",
    "REST API アップロードセッション",
    "dosya ヘルプ",
    "クラウドストレージ API"
  ],
  "sourceRevision": 5,
  "sourceHash": "251a7cae0491712dd52977208d244bb9ebbd6fb2561d898ccd38b87d815f0c20"
}
---
dosyaはバイトを受け入れる前に宣言サイズを確認し、読み取りながらボディを測定します。一括アップロードには十進数の`Content-Length`が必要です。50 MiBを超えるファイルにはアップロードセッションの手順を使用してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" alt="四つのパネルに、元ファイルのサイズ測定、一括転送または再開可能な転送の選択、SHA-256の確認、保存サイズの受領情報の検証が表示されています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>四つのパネルに、元ファイルのサイズ測定、一括転送または再開可能な転送の選択、SHA-256の確認、保存サイズの受領情報の検証が表示されています。 <a class="workflow-map-full" href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- APIキーの`max_file_size_bytes`、ワークスペースのストレージ容量の上限、ワークスペースの`max_file_size_gb`設定を確認します。RESTアップロードにはロール単位のファイルサイズ上限は適用されません。
- キーが選択したワークスペースにアクセスでき、メンバーロールがこのRESTアップロードに対して`upload_files`と`access_upload`を許可している必要があります。
- エンドツーエンドでバイトの一致が重要な場合は、小文字64文字のSHA-256ダイジェストを計算します。
- `Content-Length`は制限として扱い、保存サイズの証明とは見なさないでください。最終的な受領情報には実際に受信したバイト数が反映されます。

## 手順

1. 転送前に元ファイルを測定します。50 MiB以下は一括アップロードを使用し、それを超える場合は再開可能なアップロードを初期化します。
2. 一括転送では数字のみの`Content-Length`を送信します。長さの欠落や不正な形式には411、50 MiBを超える場合は`Files over 50 MB use /api/upload/init and the resumable upload`とともに413が返されます。
3. 利用できる場合は`X-Dosya-Sha256: digest`を追加します。不一致の場合は`hash_mismatch`、期待値、受信値とともに400が返されます。
4. ステータスとJSONエラーを保持しながらボディを送信します。実測したボディが許容バッファーを超えると、`upload_declared_size_mismatch`とともに413が返されることがあります。
5. ポリシーによる拒否はその内容に従って対処します。`This API key does not permit files larger than N bytes (max_file_size_bytes)`、`File exceeds the X GB size limit for this workspace`、またはストレージ容量の上限に関するレスポンスを確認してください。
6. 成功したら受領情報の実際の保存サイズとファイルIDを読み取り、メタデータを取得します。宣言より受信バイトが少ないという理由だけで成功したアップロードを拒否せず、実測結果とダイジェストに基づいて判断します。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="APIアップロード時のファイルサイズ検証に使用するAPIとSDKへのリンクがあるdosya開発者向け概要ページです。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>APIアップロード時のファイルサイズ検証に使用するAPIとSDKへのリンクがあるdosya開発者向け概要ページです。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

許可されたボディでは、実測サイズがメタデータと一致するファイルの受領情報が返されます。任意のSHA-256でバイトを確認できます。サイズ超過、許可されていない入力、破損した入力は、信頼できる結果になる前に拒否されます。

## トラブルシューティング

**サーバーが411を返す。** 実際のバイト長を十進数で指定してください。チャンク化された一括転送でもこの指定は必要です。

**ファイルが50 MiBを超えている。** `/api/upload/init`、10 MiBのパート、完了ルートを使用してください。

**宣言サイズと保存サイズが異なる。** 受領情報を正とし、ダイジェストを比較して、続行する前に送信元を調査してください。

## 関連ガイド

- [APIでアップロード](/developers/api-upload-file)
- [REST APIクイックスタート](/developers/rest-api-quickstart)
