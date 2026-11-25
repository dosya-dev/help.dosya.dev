---
{
  "articleId": "hc-api-complete-upload-session",
  "locale": "ja",
  "revision": 1,
  "title": "APIアップロードの完了と確認",
  "summary": "マルチパートの全セグメントをアップロードしてセッションを1回完了し、失われたレスポンスをステータスから復旧して、返されたファイルレコードを安全に確認します。",
  "category": "developers",
  "articleSlug": "api-complete-upload-session",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/pages/api/upload/[sessionId]/complete.ts、apps/api/src/pages/api/upload/[sessionId]/status.ts、apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts、apps/api/src/lib/upload/stale-multiparts.ts、apps/api/src/pages/api/billing/cron.tsを照合してローカルで確認しました。本番環境での再確認は未実施です。",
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
  "sourceHash": "5d2c18d1e0ec1d6cd4a7b2f4bfd9d54f4696d0c8cab27bc4484864716ccc500e"
}
---
マルチパートの完了処理により、アップロード済みパートがファイルレコードになります。これはセッション作成時にnullでない`resumable`オブジェクトが返された場合にのみ適用されます。小さな単一PUTアップロードはアップロードURLで完了します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" alt="四つのパネルに、アップロード済みパート番号の確認、マルチパート完了の送信、ステータスによる失われた受領情報の復旧、返されたファイルIDとバイト数の検証が表示されています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>四つのパネルに、アップロード済みパート番号の確認、マルチパート完了の送信、ステータスによる失われた受領情報の復旧、返されたファイルIDとバイト数の検証が表示されています。 <a class="workflow-map-full" href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 完了前に

パートを`PUT /api/upload/:sessionId/part/:partNumber`にアップロードしてください。パート番号は1から始まり、`total_parts`を超えることはできません。最後以外の各ボディは返された`part_size`と完全に同じサイズにします。最後のボディは空にできず、`part_size`より短くてもかまいません。現在のパートサイズは10 MiBで、どのボディもこの上限を超えることはできません。受け付け済みのパート番号を再送すると、バイトを再送する代わりに保存済みETagと`already_uploaded:true`が返されます。

`GET /api/upload/:sessionId/status`は`status`、`size_bytes`、`part_size`、`total_parts`、`bytes_uploaded`、数値の`uploaded_parts`配列、`has_multipart`を返します。`file_id`は完了が成功するまでnullのままです。

## 手順

1. セッションのステータスを取得し、`uploaded_parts`を1から`total_parts`までのすべての番号と比較します。
2. 不足パートのみ再送します。最後以外の`part_size`を正確に保ち、以前の再試行に対する`already_uploaded:true`は成功として扱います。
3. 必要なパートがすべて揃ったら、JSONボディなしで`POST /api/upload/:sessionId/complete`を呼び出します。
4. HTTP 201レスポンスの`file.id`、実際の`size_bytes`、`version`、`etag`、名前、拡張子、MIMEタイプ、リージョン、作成日時を保存します。
5. 完了レスポンスが失われた場合は再試行前にステータスエンドポイントを照会します。`status:"complete"`とnullでない`file_id`で結果を復旧できます。
6. 読み取り可能な認証情報で`GET /api/files/:fileId`を取得するか、dosyaで結果を確認し、保存先、ファイル名、実際のバイト数を比較します。

## 完了レスポンス

マルチパートの完了に成功すると`content_hash:null`と`hash_verified:false`が返されます。この真偽値は、結合されたパートがクライアントのダイジェストと照合されなかったことを示し、チェックサムの不一致を意味しません。

不明なセッションは`Upload session not found`で拒否されます。ストレージにマルチパートが存在しない場合は`No multipart upload in progress - upload at least one part first`、パートが揃っていない場合は`Only X of Y parts uploaded. Upload remaining parts before completing.`が返されます。完了を繰り返すと409 `Upload session is already complete`が返されます。古くなった要求には`Upload session is no longer active - start the upload again`が返されることがあります。

保留中、アップロード中、または失敗したマルチパートセッションは、24時間操作がないと古いセッションのクリーンアップ対象になります。実際に削除される時刻は保証されません。その後のアップロード初期化でクリーンアップが予定されることがあり、1時間ごとの請求ジョブはD1-homeを対象に上限付きの処理を実行します。Durable Object-homeのセッションはその後のメンバーの操作に依存します。バックストップとして、ストレージのライフサイクルは開始から7日後に未完了のマルチパート状態を中止します。

D1-homeワークスペースでは、請求ジョブが完了済みおよび失敗したセッションの行を7日後に削除するため、失われた完了レスポンスをステータスから復旧できるのはその保持期間内です。引用したクリーンアップ処理では、Durable Object-homeセッションに同じ行の保持期間があることは確認できません。ステータスルートが応答するうちに受領情報を速やかに復旧してください。保留中の行にはクリーンアップ処理で別途600秒の期限があり、更新されない認証情報の転送枠は15分後に自動回復します。完了時にはその枠が解放されます。最終的なストレージとデータベースへの書き込みはアップロードセッションから取り消せません。その後の削除には通常のファイルのゴミ箱移動と完全削除を使用します。

既存の同名ファイルに新しいバージョンとして追加されることがあります。別のファイルが必要な場合は、保存先に一意の名前を使用してください。

## 期待される結果

HTTP 201レスポンスが完了したファイルを特定し、アップロードされたパートから数えたバイト数を返します。その後のステータスリクエストは`status:"complete"`と同じファイル識別子を返します。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="「APIアップロードの完了と確認」の参照画面。Get API KeyとView SDKsのリンクがあるdosya REST API概要ページです。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「APIアップロードの完了と確認」の参照画面。Get API KeyとView SDKsのリンクがあるdosya REST API概要ページです。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 関連ガイド

- [APIでアップロード](/developers/api-upload-file)
- [REST APIクイックスタート](/developers/rest-api-quickstart)
