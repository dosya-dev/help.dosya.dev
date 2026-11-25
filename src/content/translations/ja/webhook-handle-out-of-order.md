---
{
  "articleId": "hc-webhook-handle-out-of-order",
  "locale": "ja",
  "revision": 1,
  "title": "順序どおりに届かないWebhookイベントを処理する",
  "summary": "イベントの発生情報とファイルのバージョン番号を使って古いWebhook処理を拒否し、順序を示す項目がない場合は現在の状態を照合します。",
  "category": "developers",
  "articleSlug": "webhook-handle-out-of-order",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/lib/webhooks/emit.ts、apps/api/src/lib/webhooks/retry.ts、apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts、apps/api/src/pages/api/upload/[sessionId]/complete.ts、apps/api/src/pages/api/files/[id]/index.ts、apps/api/src/pages/api/share/[token].tsを参照してローカルで実装を確認しました。この手順の本番環境での動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook 順序 処理",
    "Webhook受信側の信頼性",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "93399af806d441a81603b03a57e2f9c0ff58f63f6fdf4d15c7539ee16f64effa"
}
---
Webhookの到着順は状態の順序を保証しません。再試行の遅延や手動再配信により、古いペイロードが新しいイベントの後に届くことがあります。配信行の作成時刻は元の業務上の変更ではなく試行を記録します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" alt="イベントの発生情報を比較し、古いファイルバージョンを拒否し、バージョンのない削除を照合して、最新の受け入れ済み状態を確定する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>イベントの発生情報を比較し、古いファイルバージョンを拒否し、バージョンのない削除を照合して、最新の受け入れ済み状態を確定する4つのパネル。<a class="workflow-map-full" href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 署名を検証し、最上位のイベント`id`で重複を排除して、`type`、`created`、`workspace_id`、`data`を解析します。イベントIDは意味を持たない値であり、並べ替えに使用しないでください。
2. 最上位の`created`はイベントのUnix秒による発生時刻として保存し、全体の順序を示す番号として扱わないでください。別のイベントが同じ秒に発生する場合があり、再配信では古いペイロードが保持され、新しい配信行が作られます。
3. `file.uploaded`では`data.file_id`をキーに状態を保存し、整数の`data.version`を比較します。大きいバージョンを適用し、同じイベントIDは重複として扱い、新しいものの後に届いた小さいバージョンは無視してください。
4. `share.accessed`ではアクセスの発生に`data.accessed_at`を使用し、異なるイベントIDをすべて保持してください。1つのリンクへの2回の閲覧は、時刻が近くても別々のイベントです。
5. `file.deleted`の現在のペイロードには`file_id`、`name`、`permanent`がありますが、対象のバージョンはありません。元に戻せない後続の削除を実行する前に、別途認可されたAPI読み取りでdosyaの現在の状態を照合してください。
6. 古いアップロードイベントを遅延させ、先に大きいファイルバージョンを処理してから古いリクエストを解放してテストします。保存済みバージョンが後退せず、両方の試行に意図した応答が返ることを確認してください。

送信側はイベント間やエンドポイント間の順序を保証しません。信頼できる項目がある場合は対象ごとに後退しない状態を保持し、ない場合は現在の状態を照合してください。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="順序どおりに届かないWebhookイベントの処理に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>順序どおりに届かないWebhookイベントの処理に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

受信側は確認済みの最新ファイルバージョンに収束し、異なる共有アクセスを保持して、ランダムなIDや配信時刻から削除順序を推測しません。遅れて届いた再試行によって後続の状態が後退することはありません。

**2つのイベントが同じ`created`値を持っています。** 対象固有の項目を使うか現在の状態を照合してください。エンベロープのタイムスタンプの精度は1秒です。

**削除を照合できません。** 元に戻せない状態変更を推測せず、そのイベントを隔離して担当者に確認を依頼し、受信側の再試行ポリシーに従って応答してください。

## 関連ガイド

- [Webhook署名を検証する](/developers/webhook-signatures)
- [配信を確認する](/developers/webhook-deliveries)
