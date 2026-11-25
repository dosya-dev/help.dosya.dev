---
{
  "articleId": "hc-webhook-acknowledge-promptly",
  "locale": "ja",
  "revision": 1,
  "title": "Webhookの配信に速やかに応答する",
  "summary": "生の本文でdosyaのWebhook署名を検証し、イベントを永続的に保存して、10秒の配信タイムアウト前に2xxレスポンスを返します。",
  "category": "developers",
  "articleSlug": "webhook-acknowledge-promptly",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/lib/webhooks/sign.ts、apps/api/src/lib/webhooks/deliver.ts、apps/api/src/lib/webhooks/deliver.unit.test.ts、apps/api/src/lib/webhooks/retry.ts、apps/cron/src/index.ts、apps/help/src/content/articles/webhook-signature.md、apps/help/src/content/articles/webhook-create.md、apps/web/src/pages/integrations/webhooks.tsxを参照してローカルで実装を確認しました。この手順の本番環境での動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook 速やかに応答",
    "Webhook受信側の信頼性",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "01184590b80c5b7b8174fa2243e09f34225ce42089dab600d3a5378beeff2d16"
}
---
dosyaはHTTPの2xxレスポンスをすべて成功とみなします。受信側にはリクエストの検証と応答に10秒あるため、リクエストの処理中に永続的な受け入れを行い、時間のかかる業務処理はその後に実行してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" alt="300秒のタイムスタンプと生の本文の署名を確認し、作業を永続的に確定し、10秒以内に2xxを返してSuccessを確認する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>300秒のタイムスタンプと生の本文の署名を確認し、作業を永続的に確定し、10秒以内に2xxを返してSuccessを確認する4つのパネル。<a class="workflow-map-full" href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. JSONを解析する前に、変更されていないリクエストのバイトデータと`X-Dosya-Signature`ヘッダーを読み取ります。`t=<unix-seconds>,v1=<hex>`の値を分割し、エンドポイントの署名シークレットを使って`${t}.${rawBody}`のHMAC-SHA256を計算してください。
2. `t`を安全な整数として解析し、受信側の時刻との差が300秒を超える場合は拒否してください。次に計算したダイジェストと`v1`を定数時間の操作で比較します。古い、不正な、または一致しない署名のペイロードはキューに追加しないでください。
3. `X-Dosya-Event-Id`、`X-Dosya-Delivery-Id`、`X-Dosya-Event-Type`を取得し、検証済みの生のイベントとイベントIDの冪等性レコードを永続ストレージに確定します。
4. トランザクションが確定したら、空または安全な内容の2xxレスポンスを速やかに返してください。後続のAPI呼び出し、メディア処理、通知など時間のかかる処理は応答後にワーカーで実行します。
5. リクエスト全体を10秒未満に収めてください。タイムアウト、ネットワークエラー、dosyaが許可する1回のリダイレクト後も残る3xx、2xx以外のステータスは失敗した試行として記録されます。
6. **連携 → Webhook**で**配信**を開き、**成功**、レスポンスのステータス、試行が1回であることを確認してください。dosyaはレスポンスを最大500文字保存するため、応答本文にシークレットや非公開のペイロードを返さないでください。

最初の失敗後の再試行は30秒後に予定され、その後は2分、10分、1時間、6時間の間隔です。再試行の確認処理は10分ごとに実行されるため、最も早い予定時刻より後になる場合があります。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Webhookの配信への応答に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Webhookの配信への応答に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

有効な配信が1回だけ永続的に受け入れられ、10秒の期限前に2xxが返されます。**最近の配信**には**成功**が表示され、時間のかかる処理は再試行を発生させずに別途続行されます。

**有効なリクエストがタイムアウトします。** 永続キューへの確定後に処理を移し、プロキシやプラットフォームのタイムアウトを確認してください。受信側の処理時間を増やしてもdosyaの10秒の上限は変わりません。

**署名が一致しません。** 再シリアライズしたJSONではなく、空白を含めて受信した正確なバイトデータをハッシュし、現在のエンドポイントシークレットで検証してください。

## 関連ガイド

- [Webhook署名を検証する](/developers/webhook-signatures)
- [配信を確認する](/developers/webhook-deliveries)
