---
{
  "articleId": "hc-webhook-delete-endpoint",
  "locale": "ja",
  "revision": 1,
  "title": "使用していないWebhookエンドポイントを削除する",
  "summary": "必要な配信の証拠を記録してから選択したWebhookエンドポイントを削除します。履歴と保留中の再試行も完全に削除されます。",
  "category": "developers",
  "articleSlug": "webhook-delete-endpoint",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/integrations/webhooks.tsx、apps/api/src/pages/api/webhooks/index.ts、apps/api/src/pages/api/webhooks/[id]/index.ts、apps/api/src/pages/api/internal/webhooks/retry.ts、apps/api/src/lib/webhooks/guard.ts、apps/api/src/lib/notifications/integrations.tsを参照してローカルで実装を確認しました。この手順の本番環境での動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook エンドポイント 削除",
    "Webhookエンドポイントの管理",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "1e03ee7cbed1a2f8c4efa498a5174f6bd60a14e948a490f0c5e2b8a2c6a16bc5"
}
---
Webhookエンドポイントを削除すると、新しいイベントが停止するだけでなく、配信履歴と保留中の再試行も削除されます。dosyaに復元操作はないため、必要な証拠は先に記録してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" alt="対象のエンドポイントを開き、必要な配信の証拠を記録し、取り消せないDelete webhookの警告を読んで削除を確定する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>対象のエンドポイントを開き、必要な配信の証拠を記録し、取り消せないDelete webhookの警告を読んで削除を確定する4つのパネル。<a class="workflow-map-full" href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 対話形式でサインインし、ワークスペースを選択して**連携 → Webhook**を開いてください。ワークスペースのロールには`manage_settings`が必要です。スコープ付きキーでAPIリクエストを行う場合は**フルアクセス**が必要です。
2. 完全なHTTPS URL、説明、購読イベントのバッジ、**有効**または**無効**の状態でエンドポイントを照合してください。エンドポイントは新しい順に表示されるため、位置だけで判断しないでください。
3. **配信**を開き、監査に必要なイベントID、レスポンスのステータス、試行回数、失敗の証拠を記録してください。削除すると、このエンドポイントのすべての配信行が削除されます。
4. エンドポイントカードの**削除**を選択します。**Webhookを削除**でURLを確認し、`This can’t be undone and its delivery history will be lost.`を読んでください。
5. 削除操作の**削除**ボタンを選択します。APIはエンドポイントの配信行とエンドポイントのレコードを一緒に削除し、以後のイベント作成と再試行の選択を停止します。ワーカーがすでに選択または開始した試行はキャンセルできないため、受信側に最後の実行中リクエストが届く場合があります。
6. **Webhookを削除しました。**を確認してページを再読み込みし、安全な場合に限り、制御された購読イベントを1件発生させてください。削除したエンドポイントの新しい配信行は表示されません。最後の実行中リクエストの可能性に注意し、別の有効なエンドポイントが同じ受信URLを使用している場合は引き続きリクエストが届くことも考慮してください。

使用していないエンドポイントを削除すると、ワークスペースあたり16件、無料ユーザーがすべてのワークスペースで合計3件という上限の枠を空けられる場合があります。他のワークスペース管理者には削除のアプリ内通知が届きます。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Webhookエンドポイントの削除に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Webhookエンドポイントの削除に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

エンドポイントカードと保存された配信履歴が消えます。dosyaはそのエンドポイントの新しい配信行を作成せず、再試行も選択しません。ただし、すでに実行中の試行は受信側に1回届く場合があります。

**削除できませんでした。**と表示された場合、エンドポイントがまだ存在する可能性があります。応答の遅延により誤った行を操作しないよう、再試行前に再読み込みしてください。

**操作が利用できません。** 選択したワークスペースを確認し、`manage_settings`を持つロールを依頼してください。カスタムロールもその権限を持てるため、オーナーや管理者だけが有効なロールではありません。

## 関連ガイド

- [Webhookを作成する](/developers/webhook-create)
- [配信を確認する](/developers/webhook-deliveries)
