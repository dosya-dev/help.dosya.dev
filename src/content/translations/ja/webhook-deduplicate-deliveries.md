---
{
  "articleId": "hc-webhook-deduplicate-deliveries",
  "locale": "ja",
  "revision": 1,
  "title": "Webhook配信の重複を排除する",
  "summary": "dosyaのイベントIDをトランザクションの冪等性キーとして使用し、自動再試行や手動再配信による後続処理の重複を防ぎます。",
  "category": "developers",
  "articleSlug": "webhook-deduplicate-deliveries",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/lib/webhooks/deliver.ts、apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts、apps/api/src/lib/webhooks/emit.ts、apps/web/src/pages/integrations/webhooks.tsxを参照してローカルで実装を確認しました。この手順の本番環境での動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook 配信 重複排除",
    "Webhook受信側の信頼性",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "e07eb19ec2efe5a15b4d9219b916e9bce21bd3d9961b8c042ccda8b485a9d1fe"
}
---
業務処理の冪等性にはイベントIDを使用してください。自動再試行は両方のIDを再利用しますが、手動の再配信では同じイベントIDと完全に同じペイロードを保持しながら、意図的に新しい配信IDを作成します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" alt="イベントIDと配信IDを読み取り、イベントIDをトランザクションで取得し、重複イベントをスキップして、各配信試行を別々に追跡する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>イベントIDと配信IDを読み取り、イベントIDをトランザクションで取得し、重複イベントをスキップして、各配信試行を別々に追跡する4つのパネル。<a class="workflow-map-full" href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 生の本文に対して`X-Dosya-Signature`を検証し、`X-Dosya-Event-Id`を読み取って、本文の最上位の`id`と一致することを確認してください。値がない場合や一致しない場合は不正な入力として扱います。
2. データベーストランザクションを開始し、一意制約のあるテーブルにイベントIDを挿入します。通常のログにペイロードを公開せず、イベントの種類、最初の配信ID、受信時刻、処理状態を保存してください。
3. 挿入が競合した場合は既存レコードの確定を確認してから2xxを返します。`X-Dosya-Delivery-Id`が異なるという理由だけで後続の変更を再適用しないでください。
4. 挿入に成功した場合は、同じトランザクションまたは原子的な処理で状態変更を適用し、冪等性レコードを確定します。副作用とその記録の間でクラッシュすると重複が起こり得ます。この設計はその隙間を防ぎます。
5. 診断用に各配信IDを試行ログに保持してください。自動再試行では元の配信IDを保持します。**再配信**は新しい`whd_…`値を作成しますが、元の`evt_…`イベントIDをコピーします。
6. 受信側で1回失敗させ、再試行を待ってから、その行で**再配信**を使用してください。すべてのリクエストを追跡でき、共通のイベントIDに対して業務テーブルが正確に1回だけ変更されることを確認します。

dosyaのイベントIDは発行されたイベントごとに1回生成されます。1つのイベントが複数の購読エンドポイントに配信される場合があるため、イベントに基づく重複排除は、誤って複数回登録された受信側も保護します。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Webhook配信の重複排除に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Webhook配信の重複排除に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

最初の検証済みイベントが後続の処理を1回確定します。自動試行と手動でキューに入れた再配信には、その処理を重複させずに2xx応答が返され、配信IDは運用上の追跡に利用できます。

**重複が引き続き発生します。** 一意のイベントIDの取得と業務上の変更が同じトランザクションにあるか確認してください。「後で処理済みにする」別の書き込みは、変更後に失敗する場合があります。

**手動の再実行が意図せず無視されました。** すでに完了したイベントでは正しい動作です。オペレーターが本当に2回目の処理を意図する場合は、新しい業務コマンドを作成してください。

## 関連ガイド

- [Webhook署名を検証する](/developers/webhook-signatures)
- [配信を確認する](/developers/webhook-deliveries)
