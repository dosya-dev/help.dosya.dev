---
{
  "articleId": "hc-webhook-log-safe-diagnostics",
  "locale": "ja",
  "revision": 1,
  "title": "シークレットを含めずにWebhookの診断情報を記録する",
  "summary": "署名情報、非公開のペイロードデータ、受信側のシークレットを除き、Webhookのイベント、配信、種類、時刻、ステータスを記録します。",
  "category": "developers",
  "articleSlug": "webhook-log-safe-diagnostics",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/lib/webhooks/deliver.ts、apps/api/src/lib/webhooks/sign.ts、apps/web/src/pages/integrations/webhooks.tsx、apps/api/src/pages/api/share/[token].ts、apps/api/src/pages/api/share/[token]/download.ts、apps/api/src/pages/api/share/[token]/download-all.tsを参照してローカルで実装を確認しました。この手順の本番環境での動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook 安全な診断ログ",
    "Webhook受信側の信頼性",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "ff1575297296b09a451d64121b95caa9676b1e3382882ea4ee16b923e6a7c6d6"
}
---
Webhookの診断情報は認証情報や非公開データをコピーせずに試行を説明する必要があります。現在のペイロードに有効な共有トークンが含まれる`share.accessed`では特に重要です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" alt="安全なWebhook識別子を選び、ペイロードと署名情報を伏せ、機密情報を除いたレスポンスを返し、dosyaで配信を追跡する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>安全なWebhook識別子を選び、ペイロードと署名情報を伏せ、機密情報を除いたレスポンスを返し、dosyaで配信を追跡する4つのパネル。<a class="workflow-map-full" href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 署名を検証した後、`X-Dosya-Event-Id`、`X-Dosya-Delivery-Id`、`X-Dosya-Event-Type`、受信側の時刻、検証結果、内部の相関IDまたはキューIDを含む構造化ログを作成します。
2. エンドポイントの署名シークレット、生の`X-Dosya-Signature`、認証情報、リクエスト本文全体を除外してください。アップロードと削除のデータにはファイルIDと名前が含まれます。共有アクセスのデータには`share_id`と、保持者が使える`token`が含まれます。
3. 担当者にペイロードの内容が必要な場合は、イベントの種類ごとにシークレットでない項目を許可リストに登録し、ログに記録する前に値を伏せてください。将来追加される項目が自動でログに入る可能性のある汎用JSONシリアライザーに頼らないでください。
4. 永続的に受け入れた後、空または機密情報を除いた2xx応答を返します。dosyaは受信側のレスポンスの先頭500文字を保存するため、アプリケーションログが安全でもレスポンス本文から**最近の配信**にデータが公開される場合があります。
5. 失敗時はペイロードではなく、ローカルの例外クラスと内部トレースIDをログに記録してください。dosyaは別途HTTPステータスと切り詰めたレスポンスの一部、または応答がない場合は通信エラーを記録します。
6. **連携 → Webhook → 配信**を開き、イベントの種類、作成時刻、ステータス、試行回数、次の再試行で制御されたテストを照合します。受信側のログとdosyaのレスポンスのツールチップのどちらにもシークレットが表示されないことを確認してください。

送信される各リクエストには`Content-Type: application/json`と`User-Agent: dosya-webhooks/1`も含まれます。通信の確認には役立ちますが、配信の認証にはなりません。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Webhook診断情報の記録に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Webhook診断情報の記録に関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

担当者はイベント、配信、内部ジョブの識別子を使って、dosyaから受信側までWebhookを追跡できます。ログと保存されたレスポンスの一部には署名シークレット、共有トークン、ファイルのペイロード、その他の機密情報が含まれません。

**応答の下に非公開のテキストが表示されます。** 受信側のレスポンス本文から取り除いて変更をデプロイし、既存の表示内容をチケットやチャットにコピーしないでください。

**失敗にHTTPステータスがありません。** 保存されたエラーをDNS、TLS、ネットワーク、タイムアウトの経路として扱い、受信側プラットフォームのトレースIDと照合してください。

## 関連ガイド

- [Webhook署名を検証する](/developers/webhook-signatures)
- [配信を確認する](/developers/webhook-deliveries)
