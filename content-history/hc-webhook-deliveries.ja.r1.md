---
{
  "articleId": "hc-webhook-deliveries",
  "locale": "ja",
  "revision": 1,
  "title": "Webhookの配信を確認して再配信する",
  "summary": "Webhookの配信ステータス、レスポンスの詳細、再試行の時刻、識別子を確認し、受信サービスを修正してから安全に再配信します。",
  "category": "developers",
  "articleSlug": "webhook-deliveries",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に実装を確認しました。apps/web/src/pages/integrations/webhooks.tsx、apps/api/src/pages/api/webhooks/[id]/deliveries/index.ts、apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts、apps/api/src/lib/webhooks/deliver.ts、apps/api/src/lib/webhooks/deliver.unit.test.ts、apps/api/src/lib/webhooks/retry.ts、apps/api/src/lib/webhooks/retry.unit.test.ts、apps/api/src/pages/api/internal/webhooks/retry.tsで配信項目、UIラベル、ページ分割、再試行間隔、タイムアウト、レスポンスの保存、再配信の動作、回数制限、自動無効化を検証しました。ローカルのリポジトリ資料のみを確認し、本番環境へのリクエストは行っていません。",
  "related": [
    "hc-webhook-events",
    "hc-webhook-signature",
    "hc-webhook-troubleshoot"
  ],
  "keywords": [
    "Webhook 配信ログ",
    "Webhook 再試行",
    "Webhook 再配信",
    "Webhook 失敗 ステータス",
    "Webhook タイムアウト"
  ],
  "sourceRevision": 6,
  "sourceHash": "df1f66ae3c7a76f1be503c95aac1d1917e0893d73dfb02ec094720be7809770a"
}
---
配信ログにはdosyaが試行した内容、次の再試行の予定時刻、受信側が返した内容が表示されます。イベント生成の問題と、ネットワーク、署名、アプリケーションの問題を区別するために使用してください。手動でイベントを再配信する前に受信側を修正します。

## 手順

[連携 → Webhook](https://app.dosya.dev/integrations/webhooks)を開き、目的のワークスペースを有効にしてエンドポイントを探し、**配信**を選択してください。**最近の配信**には各ページに10行が表示され、列は次のとおりです。

- **イベント**は`file.uploaded`など購読した`event_type`です。
- **作成日時**は配信レコードが追加された時刻です。
- **状態**は**保留中**、**成功**、**失敗**のいずれかです。
- **応答**にはHTTPステータス、通信エラーが記録された場合は`Error`、結果がまだ保存されていない場合は`-`が表示されます。
- **試行回数**は最初のリクエストを含む完了したリクエストの数です。
- **次の再試行**は失敗した配信が保留中の間だけ表示されます。

**応答**セルにカーソルを合わせると記録されたエラーやレスポンスの一部を読めます。dosyaはレスポンスの先頭最大500文字を保持するため、`ok`など短い内容の応答を返してください。トークン、個人情報、スタックトレース、リクエストのペイロードを応答に含めないでください。

送信される各リクエストには`X-Dosya-Event-Id`と`X-Dosya-Delivery-Id`の両方が含まれます。保持された配信の自動試行は同じ識別子を使用します。手動の**再配信**は元のイベントIDとJSONペイロードを保持して新しい配信IDを作成します。どちらの場合も安全に処理できるよう、イベントIDで業務処理の重複を排除してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" alt="dosyaのWebhook配信行から受信側の修正、再配信、重複を防ぐ確認までのトラブルシューティング手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>イベントIDと配信IDから始め、記録された問題を修正し、同じイベントで業務操作が2回発生しないことを確認します。<a class="workflow-map-full" href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 自動再試行について

HTTPステータス200〜299はすべて成功です。2xx以外のレスポンス、ネットワークエラー、拒否されたエンドポイントURL、または受信側が**10秒**以内に完了しない場合は失敗した試行としてカウントされます。dosyaは許可されたHTTPSリダイレクトを1回たどれます。さらにリダイレクトされると2xx以外の失敗になります。

試行は**合計6回**です。即時の初回試行が失敗した後、**30秒、2分、10分、1時間、6時間**後に後続の試行が予定されます。キューとネットワークの時間により実際の遅延は長くなる場合があります。6回目の試行が失敗すると配信は**失敗**になり、次の再試行はありません。

エンドポイントはイベントをまたいで15回連続で配信試行が失敗すると**無効**になります。1回成功すると連続失敗のカウントはリセットされます。カードに**配信が繰り返しできなかったため、自動で無効化されました。**と表示されたら、先に受信側を修正してから**再度有効化**を選択してください。カウンターはクリアされますが、送られなかった製品イベントがさかのぼって配信されることはありません。

## 失敗した試行を調べる

1. イベントID、配信ID、イベントの種類、HTTPレスポンス、記録時刻をインシデントの記録にコピーします。署名と署名シークレットは含めないでください。
2. 配信IDを受信側のアクセスログと照合します。通常、リクエストが届いていない場合はDNS、TLS、公開アドレスの検証、ファイアウォール、タイムアウトの問題が考えられます。
3. 4xxレスポンスでは署名の解析と受信側のルートまたは認証ミドルウェアを確認してください。5xxレスポンスでは再試行前にアプリケーションの問題を修正します。
4. ハンドラーが変更されていない本文を読み、JSONを解析する前に`X-Dosya-Signature`を検証することを確認します。
5. 記録したペイロードの再実行は制御されたテスト環境でのみ行い、意図的に無効な署名を使った否定テストを実施します。行を緑色にするために本番環境で検証を回避しないでください。
6. 受信側が2xxを返す前に重複排除レコードとキューに入れたジョブを永続化するようにしてください。

**配信**を開けない場合、Webhookの管理にはそのワークスペースのメンバーシップと`manage_settings`権限が必要です。REST APIにはさらにフルアクセス認証情報が必要で、なければ`API key scope 'full' required`が返されます。

## 修正後に再配信する

対象行の**再配信**を選択してください。トーストの**再配信を待機中にしました。**は新しい配信レコードが作成されたことを意味し、受信側が受け入れた証拠ではありません。1ページ目に戻って**最近の配信**を更新し、新しい行を探してください。成功した場合は2xxレスポンスと1回の試行が表示されます。

RESTでの手順は次のとおりです。

```bash
curl --fail-with-body --silent --show-error \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries?page=1&per_page=25" \
  -H "Authorization: Bearer $DOSYA_API_KEY"

curl --fail-with-body --silent --show-error --request POST \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries/$DOSYA_DELIVERY_ID/redeliver" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
```

一覧エンドポイントは`page`を受け付け、`per_page`を**10〜100**に制限します。標準は25です。エンドポイントが存在しない場合は`Webhook not found`、そのエンドポイントに属さない配信には`Delivery not found`が返されます。手動再配信は**ユーザーごとに300秒あたり20回**までで、超えると`Retry-After`付きの429が返される場合があります。

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="dosyaのZapier設定画面。カスタムWebhookエンドポイントの配信履歴は含まれません。" width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>カスタムWebhookの配信ステータスは別のZapier設定ページではなく**Integrations → Webhooks**にあります。<a href="/screenshots/zapier-setup-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

新しい配信が**成功**に達し、受信側のログがその配信IDとイベントIDに一致し、後続の状態が1回だけ変わります。元の失敗行はインシデントの証拠として保持してください。Webhookを削除するとエンドポイントと配信履歴全体が完全に削除されます。

## 関連ガイド

- [購読するイベントの種類を選ぶ](/developers/webhook-events)
- [処理前に署名を検証する](/developers/webhook-signatures)
- [Webhook配信の問題を解決する](/troubleshooting/webhooks)
