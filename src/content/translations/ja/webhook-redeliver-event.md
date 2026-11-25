---
{
  "articleId": "hc-webhook-redeliver-event",
  "locale": "ja",
  "revision": 1,
  "title": "失敗したWebhookイベントを再配信する",
  "summary": "保存されたWebhookイベント1件の新しい配信を待機中にし、保持されたイベントIDと新しい配信IDを区別して受信側の結果を確認します。",
  "category": "developers",
  "articleSlug": "webhook-redeliver-event",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts、apps/web/src/pages/integrations/webhooks.tsx、apps/api/src/lib/webhooks/deliver.ts、apps/api/src/lib/webhooks/retry.tsを参照してローカルで実装を確認しました。この手順の本番環境での動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook イベント 再配信",
    "Webhookエンドポイントの管理",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "4928fb85a9322b276ba9f50063f1aae54a3022025aa1d1d060ba745c8d3d96f3"
}
---
手動再配信では、保存済みイベントの新しい試行レコードが作成されます。完全に同じペイロードとイベントIDをコピーし、新しい配信IDを割り当てて、通常の再試行サイクルをもう一度開始します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" alt="失敗した配信を1件選び、Redeliverを待機中にし、保持されたイベントIDと新しい配信IDを区別して、新しい行を確認する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>失敗した配信を1件選び、Redeliverを待機中にし、保持されたイベントIDと新しい配信IDを区別して、新しい行を確認する4つのパネル。<a class="workflow-map-full" href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 再配信する前に受信側を修復し、イベントIDによる冪等性を確認してください。受信側が配信IDだけで重複を排除している場合、手動再配信で後続の処理が重複する可能性があります。
2. **連携 → Webhook**を開き、エンドポイントを選んで**配信**を展開します。イベントの種類、作成時刻、レスポンスまたはエラー、試行回数から必要な**失敗**行を特定してください。
3. 応答が失敗していてもイベントがすでに後続の状態を変更したか確認します。変更済みの場合はその状態を保持し、再配信を冪等性レコードで処理してください。
4. 選択した行の**再配信**を選びます。UIではどのステータスにもこの操作がありますが、意図的な2回目の配信が安全な場合を除き**成功**行を再配信しないでください。
5. **再配信を待機中にしました。 — 新たな配信の試行を予約しました。**は予定されたことの確認として扱ってください。このルートは元の`evt_…` IDと本文を保持し、試行回数0の新しい`whd_…`配信を作成します。
6. **最近の配信**の1ページ目を更新し、新しい行が**成功**または予定された再試行を示すまで確認します。受信側で新しい配信IDを照合し、イベントIDによって処理が重複していないことを確認してください。

手動再配信はそれぞれ標準のバックオフで最大6回試行できます。dosyaはエンドポイントが大量の送信元になるのを防ぐため、この操作をユーザーごとに5分間で20リクエストに制限します。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="失敗したWebhookイベントの再配信に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>失敗したWebhookイベントの再配信に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

新しい配信レコードが元のイベントを運び、修復された受信側に届きます。追跡用の配信IDは変わり、冪等性に使うイベントIDは変わらず、後続の結果は1回だけ存在します。

**再配信できませんでした。**は信頼できる再配信の受領確認が返されなかったことを意味します。応答の遅れによって不要な重複が待機中にならないよう、再度クリックする前に配信一覧を再読み込みしてください。

**新しい行が保留中のままです。** **次の再試行**を確認してください。2xx以外のレスポンスや10秒のタイムアウトは、すぐに成功するのではなく通常のスケジュールに従います。

## 関連ガイド

- [Webhookを作成する](/developers/webhook-create)
- [配信を確認する](/developers/webhook-deliveries)
