---
{
  "articleId": "hc-webhook-reenable-endpoint",
  "locale": "ja",
  "revision": 1,
  "title": "繰り返し失敗したWebhookを再度有効にする",
  "summary": "自動で無効になったWebhook受信側を修復してテストしてから再度有効にし、後続システムにまだ必要な失敗イベントだけを再配信します。",
  "category": "developers",
  "articleSlug": "webhook-reenable-endpoint",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/lib/webhooks/deliver.ts、apps/api/src/lib/webhooks/retry.ts、apps/api/src/pages/api/webhooks/[id]/index.ts、apps/api/src/pages/api/webhooks/[id]/test.ts、apps/web/src/pages/integrations/webhooks.tsxを参照してローカルで実装を確認しました。この手順の本番環境での動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook エンドポイント 再有効化",
    "Webhookエンドポイントの管理",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c11bccfb1a0fa506879587a4c04f329b4c7d84c6844d366e145ad267337c621"
}
---
dosyaは配信試行が15回連続で失敗するとWebhookを自動的に無効化します。先に受信側を確認してください。テストルートは通常のイベント通信を再開せずに無効なエンドポイントを呼び出せます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" alt="自動で無効になった受信側を修復し、無効なままテストを送信してSuccessを確認し、今後のイベントのためにRe-enableを選択する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>自動で無効になった受信側を修復し、無効なままテストを送信してSuccessを確認し、今後のイベントのためにRe-enableを選択する4つのパネル。<a class="workflow-map-full" href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 対象のワークスペースで**連携 → Webhook**を開き、**配信が繰り返しできなかったため、自動で無効化されました。**付きの**無効**カードを探します。表示された失敗回数と無効化時刻を控えてください。
2. DNS、TLS、ルーティング、署名検証、永続的なキューへの追加、応答処理を修復します。URLは公開HTTPSのままにし、受信側は10秒以内に2xxを返す必要があります。
3. エンドポイントがまだ無効な間に**テストイベントを送信**を選択します。dosyaは署名付きの`file.uploaded`サンプルを作成し、**テストイベントを送信しました。 — 結果は下の配信ログで確認してください。**と表示します。
4. **配信**を開き、新しい行に**成功**が表示されるまで待ってください。トーストは作成の証拠にすぎません。**保留中**、**失敗**、`Error`、2xx以外のレスポンスは受信側の準備ができていないことを示します。
5. **再度有効化**を選択します。サーバーはエンドポイントを有効にし、`consecutive_failures`をクリアして`disabled_at`を削除し、**Webhookを再び有効にしました。**を表示します。
6. 制御された購読イベントを1件発生させ、別の**成功**を確認してください。有効化しても古い行は復活も再配信もされないため、以前の**失敗**行は別に確認します。

失敗のしきい値はエンドポイント全体の試行を数えるため、1つのイベントが6回の試行を使い切る前に、複数の問題あるイベントで15回に達することがあります。テストが成功すると継続中の失敗状態はクリアされますが、それだけでは無効なエンドポイントは有効になりません。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="繰り返し失敗したWebhookの再有効化に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>繰り返し失敗したWebhookの再有効化に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

今後の通信を再開する前に、受信側で署名付きリクエストの成功を確認できます。エンドポイントは失敗状態がクリアされた**有効**に戻り、明示的に再配信した過去のイベントだけが再実行されます。

**再度有効化できませんでした。**と表示された場合、エンドポイントは無効のままです。カードを再読み込みし、ロールに引き続き`manage_settings`があることを確認して、テストを繰り返し送らずに再試行してください。

**エンドポイントが再び無効になります。** 最新のレスポンスステータスまたは通信エラーを確認し、受信側の根本的な問題を修正するまで再有効化をやめてください。

## 関連ガイド

- [Webhookを作成する](/developers/webhook-create)
- [配信を確認する](/developers/webhook-deliveries)
