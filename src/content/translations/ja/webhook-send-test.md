---
{
  "articleId": "hc-webhook-send-test",
  "locale": "ja",
  "revision": 1,
  "title": "テスト用Webhookを送信する",
  "summary": "署名付きのdosyaのfile.uploadedサンプルを送信し、受信側と最近の配信を確認して、待機中のテストと成功したレスポンスを区別します。",
  "category": "developers",
  "articleSlug": "webhook-send-test",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/pages/api/webhooks/[id]/test.ts、apps/web/src/pages/integrations/webhooks.tsx、apps/api/src/lib/webhooks/deliver.ts、apps/api/src/lib/webhooks/retry.tsを参照してローカルで実装を確認しました。この手順の本番環境での動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook テスト 送信",
    "Webhookエンドポイントの管理",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "ea8aed8dfafd656fc1a0a3ba1fb93926526334c35cf85ab6453acbf829c3a695"
}
---
テストは実際の署名付きWebhook配信ですが、直後のトーストは作成を示すもので、受信側の成功を示すものではありません。配信の確認には作成された行と受信側のログを使用してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" alt="Send test eventを選択して固定の署名付きサンプルを作成し、予定されたことを示す確認を読み、Recent deliveriesを開いて受信側の結果を確認する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Send test eventを選択して固定の署名付きサンプルを作成し、予定されたことを示す確認を読み、Recent deliveriesを開いて受信側の結果を確認する4つのパネル。<a class="workflow-map-full" href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **連携 → Webhook**を開き、ワークスペースを選んで完全なURLから対象のエンドポイントを探します。この操作には`manage_settings`を持つロールが必要です。エンドポイントが無効でもテストルートを使用できます。
2. 安全な識別子を記録し、現在の署名シークレットを検証するよう受信側を準備してください。テスト中はリクエスト本文全体や署名をログに記録しないでください。
3. **テストイベントを送信**を選択します。dosyaは`file_id: "test_file"`、`name: "test.txt"`、`size: 12`、`folder_id: null`、`version: 1`、`is_new_version: false`、`test: true`を含む`file.uploaded`イベントを作成します。
4. **テストイベントを送信しました。 — 結果は下の配信ログで確認してください。**を確認します。これは`whd_…`行が作成され、初回試行が予定されたことを意味します。エンドポイントが2xxを返したとは示していません。
5. **最近の配信**を開いて新しい`file.uploaded`行を確認します。受信側で`X-Dosya-Event-Id`と`X-Dosya-Delivery-Id`を照合し、**成功**、2xxレスポンス、期待する試行回数を確認してください。
6. 行が**保留中**の場合はテストを繰り返し送信せず**次の再試行**を使用してください。**失敗**の場合は保存されたレスポンスまたは通信エラーを修正し、新しい制御されたテストを1件作成して一連の動作を確認します。

各テストは通常の合計6回の再試行スケジュールに従う場合があり、エンドポイントの健全性に関する失敗にも加算されます。dosyaはテストの作成をユーザーごとに5分間で20リクエストに制限します。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="テスト用Webhookの送信に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>テスト用Webhookの送信に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

署名付きサンプルが1件受信側に表示され、**最近の配信**で**成功**に達します。固定の`test_file`ペイロードは実際のアップロードと明確に区別でき、シークレットはログに入りません。

**テストできませんでした。**はdosyaがテストリクエストを作成できなかったことを意味します。返されたエラーを読み、権限と回数制限の状態を確認し、行がないことを受信側の問題とみなさないでください。

**行にErrorと表示されます。** DNS、TLS、公開HTTPSの検証、リダイレクトの動作、受信側のタイムアウトを確認してください。通信エラーにはHTTPステータスがありません。

## 関連ガイド

- [Webhookを作成する](/developers/webhook-create)
- [配信を確認する](/developers/webhook-deliveries)
