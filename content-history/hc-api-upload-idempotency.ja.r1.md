---
{
  "articleId": "hc-api-upload-idempotency",
  "locale": "ja",
  "revision": 1,
  "title": "APIアップロードに冪等性キーを使用",
  "summary": "UUID v4の冪等性キーで一括アップロードを保護し、再送と処理中のリクエストを区別して、異なるバイトへの誤ったキーの再利用を拒否します。",
  "category": "developers",
  "articleSlug": "api-upload-idempotency",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/pages/api/upload/file.ts、apps/api/src/lib/upload/idempotency.ts、apps/api/src/lib/upload/idempotency.unit.test.tsを照合してローカルで確認しました。本番環境でアップロードは作成していません。",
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
  "sourceHash": "dae4684e1ca9732a7e7890fdcd4af5d04df88fb91eeb2a021c10693462530d53"
}
---
dosyaの冪等性は一括アップロードの`PUT /api/upload/file`ルートに適用されます。`X-Dosya-Idempotency-Key`にUUID v4値を指定して送信してください。マルチパートセッションルートには独自のパート番号による再開の仕組みがあります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" alt="四つのパネルに、1つのUUID v4キーの紐付け、最初の201受領情報の保持、同一リクエストの再送の識別、キーが再利用された場合の停止が表示されています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>四つのパネルに、1つのUUID v4キーの紐付け、最初の201受領情報の保持、同一リクエストの再送の識別、キーが再利用された場合の停止が表示されています。 <a class="workflow-map-full" href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- 1つの論理アップロードにつき新しいUUID v4を1つ生成し、結果を検証するまでジョブとともに保持します。
- 再試行時もワークスペース、フォルダー、生のファイル名、`Content-Length`を変更しないでください。これらの値がリクエストのフィンガープリントを構成します。
- 自動再試行を有効にする前に、リクエストボディを再送可能にする必要があります。

## 手順

1. `3fa85f64-5717-4562-b3fc-2c963f66afa6`のようなUUID v4を作成し、ローカルの元ファイルのパスと予定する保存先に紐付けます。
2. 正確な`Content-Length`、Bearerキー、ボディ、`X-Dosya-Idempotency-Key`を指定して`PUT /api/upload/file?file_name=report.pdf&folder_id=folder_id`を送信します。
3. HTTP 201が返されたら、ファイルの受領情報を保存します。サーバーは完了した冪等性レコードを86,400秒間保持するため、一致する再試行でレスポンスを復旧できます。
4. 結果が不明な通信障害の後は、同一のキーで同一のリクエストを繰り返します。HTTP 200と`X-Dosya-Idempotent-Replay: true`は、dosyaが2つ目のファイルを作らず以前の結果を返したことを示します。
5. HTTP 409と`Retry-After: 5`が返された場合、別の一致するリクエストがまだ処理中です。待ってから再試行してください。放棄された処理の所有権は600秒後に引き継げます。
6. コード`idempotency_key_reused`を伴う409の場合は停止します。キーが別のワークスペース、フォルダー、生のファイル名、または宣言した長さと組み合わされています。新しいキーは本当に新しいアップロードの場合にのみ生成してください。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="APIアップロードでの冪等性キーの使用に必要なAPIとSDKへのリンクがあるdosya開発者向け概要ページです。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>APIアップロードでの冪等性キーの使用に必要なAPIとSDKへのリンクがあるdosya開発者向け概要ページです。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

最初に受け付けられたアップロードは201を返します。同一の再送ではステータス200と再送ヘッダーとともに同じ論理結果が返されます。フィンガープリントが一致しない場合は、不確かなデータを作成せず拒否されます。

## トラブルシューティング

**ボディを再送できない。** 最初のリクエスト前に一時ファイルに保存するか、自動再試行を無効にしてください。

**再利用コードのない409が返される。** `Retry-After: 5`に従ってください。元の操作が完了する可能性がある間は新しいキーを作成しないでください。

**ファイルのバイトが変わったが長さは変わっていない。** 整合性確認に`X-Dosya-Sha256`を使用し、新しい論理アップロードには新しい冪等性キーを使用してください。

## 関連ガイド

- [APIでアップロード](/developers/api-upload-file)
- [REST APIクイックスタート](/developers/rest-api-quickstart)
