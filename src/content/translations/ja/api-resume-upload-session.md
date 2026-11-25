---
{
  "articleId": "hc-api-resume-upload-session",
  "locale": "ja",
  "revision": 1,
  "title": "中断したAPIアップロードを再開",
  "summary": "記録されたパート番号からマルチパートAPIアップロードを再開し、不足チャンクを安全に再試行して、予定された10 MiBのパートがすべて届いてから完了します。",
  "category": "developers",
  "articleSlug": "api-resume-upload-session",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/pages/api/upload/init.ts、apps/api/src/pages/api/upload/[sessionId]/status.ts、apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts、apps/api/src/pages/api/upload/[sessionId]/complete.ts、apps/api/src/lib/upload/session-id.ts、apps/api/src/lib/upload/stale-multiparts.ts、apps/api/src/pages/api/billing/cron.ts、apps/api/src/middleware.tsを照合してローカルで確認しました。本番環境での確認は行っていません。",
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
  "sourceHash": "777de161380dbd335869eb669a81f937c8acbe93b1faa7b2e882b985891e9179"
}
---
dosyaは50 MiBを超えるとマルチパートアップロードを選択します。それ以下の空でないファイルでも`force_multipart: true`で指定できます。マルチパートセッションは10 MiBのパートを使用し、生のバイトオフセットではなくアップロード済みパート番号から再開します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" alt="四つのパネルに、セッションのステータスの読み込み、不足するパート番号のアップロード、重複パートの安全な受け入れ、予定された全パート受信後の完了が表示されています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>四つのパネルに、セッションのステータスの読み込み、不足するパート番号のアップロード、重複パートの安全な受け入れ、予定された全パート受信後の完了が表示されています。 <a class="workflow-map-full" href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- 完了するまで`session_id`、元ファイル、宣言した`file_size`、コンテンツハッシュがあればそれも保持します。
- 同じdosyaユーザーとワークスペースで、元のセッションと変更されていないファイルを使って再開します。認証情報は許可された代替APIキーでもかまいません。セッションの初期化に使用したキーである必要はありません。
- 未開始の保留中セッションは10分後にクリーンアップ対象となり、マルチパート作業はパートが届かないまま24時間経つと削除されることがあります。バケットの7日間のマルチパートライフサイクルは最後の安全策にすぎず、完了または失敗したセッションの行は7日後に削除されることがあります。保証された有効期限ではなく、ステータスを基準にしてください。

## 手順

1. `GET /api/upload/session_id/status`を呼び出します。`status`、`size_bytes`、`part_size`、`total_parts`、`bytes_uploaded`、`uploaded_parts`、`has_multipart`、完了によって生成済みの場合は`file_id`を読み取ります。
2. ステータスがすでに完了を示し、`file_id`がある場合は、追加でアップロードせずそのファイルを確認します。アクティブなセッションでは1から`total_parts`までの不足する整数を計算します。
3. ローカルの元ファイルの`(partNumber - 1) × part_size`に移動し、不足する各パートのみ`PUT /api/upload/session_id/part/partNumber`にアップロードします。最後のパートは10 MiBより短くてもかまいません。
4. パート再送の成功レスポンスにある`already_uploaded: true`は重複ではなく確認として扱います。通信障害後はステータスを再確認してください。接続が切れる前にサーバーがパートを保存した可能性があります。
5. ステータスに予定された全パートが表示されてから`POST /api/upload/session_id/complete`を送信します。`Only N of M parts uploaded. Upload remaining parts before completing.`が返された場合は不足パートの計算に戻ります。
6. 完了時の受領情報にファイルIDがあることを確認し、メタデータを取得して最終的な実測サイズまたは設定したハッシュを比較します。検証後にのみローカルの再開記録を削除します。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="中断したAPIアップロードの再開に使用するAPIとSDKへのリンクがあるdosya開発者向け概要ページです。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>中断したAPIアップロードの再開に使用するAPIとSDKへのリンクがあるdosya開発者向け概要ページです。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

予定されたすべてのパート番号がステータスに表示され、完了時に保存済みファイルの受領情報が返されます。メタデータを読み取ると完成したオブジェクトが表示されます。記録済みパートを再送してもパートは重複しません。

## トラブルシューティング

**ステータスが存在しないか期限切れ。** 古いセッションを再開できなくなったことを確認してから、新しいセッションを開始してください。

**ローカルの元ファイルが変更された。** 再開を中止してください。あるバイト列のパート番号を別のバイト列の完了に安全に使用することはできません。

**完了時にパート不足が報告される。** `uploaded_parts`を基準に不足する番号のみアップロードし、再度完了を呼び出してください。`bytes_uploaded`をバイトオフセットによる再開として扱わないでください。

## 関連ガイド

- [APIでアップロード](/developers/api-upload-file)
- [REST APIクイックスタート](/developers/rest-api-quickstart)
