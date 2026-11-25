---
{
  "articleId": "hc-webhook-recover-after-downtime",
  "locale": "ja",
  "revision": 1,
  "title": "受信側の停止後にWebhook配信を復旧する",
  "summary": "Webhook受信側を復旧して制御されたテストで確認し、エンドポイントを再度有効にして、必要な失敗イベントを重複させずに手動で再配信します。",
  "category": "developers",
  "articleSlug": "webhook-recover-after-downtime",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/lib/webhooks/retry.ts、apps/api/src/lib/webhooks/health.ts、apps/api/src/pages/api/internal/webhooks/retry.ts、apps/api/src/pages/api/webhooks/[id]/test.ts、apps/api/src/pages/api/webhooks/[id]/index.ts、apps/web/src/pages/integrations/webhooks.tsxを参照してローカルで実装を確認しました。この手順の本番環境での動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook 停止後 復旧",
    "Webhook受信側の信頼性",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "46dec69ff106807160ddd4d28a7cfb83bd981d2bcf01c6f8b79138aaa8b2b7ca"
}
---
受信側の復旧には、今後の配信を再開することと、過去の失敗イベントのうち再配信がまだ必要なものを判断することの2つがあります。エンドポイントを再度有効にしても、最終状態になった保留分は自動で処理されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" alt="受信側を復旧し、無効なエンドポイントでのテストで確認し、配信を再度有効にして、必要な失敗イベントだけを手動で再配信する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>受信側を復旧し、無効なエンドポイントでのテストで確認し、配信を再度有効にして、必要な失敗イベントだけを手動で再配信する4つのパネル。<a class="workflow-map-full" href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 公開HTTPS受信側を復旧し、現在の署名シークレットで検証し、イベントを永続的に確定して、dosyaの10秒のタイムアウト内に2xxを返せることを確認してください。
2. **連携 → Webhook**でエンドポイントを探します。長く続いた問題では**配信が繰り返しできなかったため、自動で無効化されました。**、失敗した試行の回数、無効化時刻、**再度有効化**が表示されます。
3. エンドポイントがまだ無効な間に**テストイベントを送信**を選択してください。テストルートは`active`がfalseでも実際の署名付きリクエストを送信します。待機中のトーストだけを信じず、**配信**を開いて新しい行に**成功**が表示されるまで待ってください。
4. それを確認してから**再度有効化**を選択します。更新により`consecutive_failures`と`disabled_at`はクリアされますが、すでに**失敗**と表示された配信は変わりません。
5. 過去の行を新しい順に確認し、受信側にまだ必要な業務イベントだけに**再配信**を選択してください。各再配信は新しい配信IDを持ちますが、元のイベントIDとペイロードを保持するため、イベントIDによる重複排除を有効にしておく必要があります。
6. 制御された購読イベントを1件発生させ、通常の**成功**を確認します。復旧した業務上の状態を1回確認し、意図的に再配信しなかった失敗イベントを記録してください。

配信の試行は最大6回です。最初の試行に続き、30秒、2分、10分、1時間、6時間後に予定されます。エンドポイントで十五回連続の試行が失敗すると無効になります。その後10分ごとの健全性確認で、そのエンドポイントに残る保留行が`endpoint auto-disabled after sustained delivery failure`付きの失敗としてマークされます。各確認では健全でないエンドポイントを最大50件調べるため、大規模な問題ではすべての無効なエンドポイントのキューが最終状態になるまで後続の確認が必要な場合があります。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="受信側の停止後のWebhook配信の復旧に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>受信側の停止後のWebhook配信の復旧に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

今後の通信を再開する前に、修復された受信側が制御されたテストに成功します。再有効化で障害のカウンターがクリアされ、手動で選んだ過去のイベントは後続の変更を重複させずに復旧されます。

**再有効化後も失敗行が失敗のままです。** 想定どおりの動作です。業務上の影響を確認してから、そのイベントに**再配信**を使用してください。

**テストは成功しますが、新しいイベントが届きません。** カードが**有効**であり、目的のイベントバッジが選択されたままで、イベントを発生させる操作が同じワークスペースで行われたことを確認してください。

## 関連ガイド

- [Webhook署名を検証する](/developers/webhook-signatures)
- [配信を確認する](/developers/webhook-deliveries)
