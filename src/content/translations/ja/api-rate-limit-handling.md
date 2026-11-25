---
{
  "articleId": "hc-api-rate-limit-handling",
  "locale": "ja",
  "revision": 1,
  "title": "dosya APIのリクエスト制限に対処する",
  "summary": "dosyaのリクエスト制限ヘッダーを読み、Retry-Afterに従い、上限付きのランダムな待機を加えて安全に再試行します。一時的な429でリクエストを繰り返し続けないようにします。",
  "category": "developers",
  "articleSlug": "api-rate-limit-handling",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/middleware.ts、apps/api/src/lib/rate-limit.ts、apps/api/src/lib/usage/enforce.ts、apps/cli/src/client.tsをもとにローカルで確認しました。本番環境での負荷テストは行っていません。",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "API リクエスト制限 対処",
    "開発者向け操作",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "fe4cb1bca8462b684624914506b35e7d00ba6208b9437aff247f3da7f0daf2d3"
}
---
dosyaには複数の制限があります。一般の認証済み通信とアップロード通信はユーザーあたり毎分300リクエスト、一覧取得は毎分600リクエスト、認証済みIP通信はデスクトップ同期の例外を除き毎分600リクエストに制限されます。APIキーにも独自の毎分リクエスト数の上限を設定できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" alt="リクエスト制限ヘッダーとRetry-Afterの確認、安全な操作のみの再試行、3回の待機のそれぞれを60秒以内にする流れを4つのパネルで示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>リクエスト制限ヘッダーとRetry-Afterの確認、安全な操作のみの再試行、3回の待機のそれぞれを60秒以内にする流れを図で示しています。 <a class="workflow-map-full" href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- 呼び出し元でレスポンスのステータスとヘッダーを保持してください。JSONパーサーだけでは再試行の指示が失われます。
- リクエストを安全に再送できるか判断してください。通常、読み取りは安全ですが、変更操作にはルート固有の受領情報または冪等性の保証が必要です。
- 再試行によるフロー制御に頼らず、同時実行数を記載された上限未満に保ってください。

## 手順

1. すべてのレスポンスで`X-RateLimit-Limit`、`X-RateLimit-Remaining`、`X-RateLimit-Reset`を確認してください。一般の制限では成功したリクエストにもこれらのヘッダーが含まれます。
2. ステータスが429の場合、本文を解析する前に`Retry-After`を読んでください。キーごとの拒否では`This API key has exceeded its requests-per-minute limit`と表示される場合があり、必ず含まれるのは`Retry-After`のみです。
3. サーバーが指定した時間待機し、並列ワーカーが同時に再開しないよう短いランダムな待機時間を加えてください。不正な値や過大な待機時間にはジョブの期限に応じた上限を設けます。
4. 待機後に読み取りまたは冪等なアップロードを再試行してください。移動、名前の変更、ゴミ箱への移動などの結果が不明な変更操作は自動で再送せず、リモートの状態を確認します。
5. 再試行回数を制限してください。dosya CLIでは最大3回再試行し、代替の待機時間は1秒、3秒、8秒で、有効な`Retry-After`の値は最大60秒です。
6. 認証情報をログに記録せず、ルート、ステータス、試行回数、待機時間を記録してください。リセットの時間枠をすべて経過しても429が繰り返される場合は同時実行数を減らします。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="APIとSDKへのリンクがあるdosyaの開発者向け概要画面です。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>開発者向け概要画面には、このガイドで参照するAPIとSDKへのリンクがあります。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

クライアントは連続してリクエストを送らずに待機し、制限に余裕ができると再試行に成功し、定めた再試行回数を使い切ると停止します。自動処理はヘッダーが同一だと仮定せず、キー単位の上限とユーザーまたはIP単位の広い制限を区別します。

## トラブルシューティング

**`Retry-After`がない場合** ランダムな待機を加えた控えめな指数バックオフを使用してください。CLIの代替値は1秒、3秒、8秒です。

**変更操作のステータスが届く前にタイムアウトした場合** 対象または受領情報のエンドポイントを読み取ってください。その操作で冪等性が明記されている場合にのみ再送します。

**リセット後も429が続く場合** 同時実行数を減らし、APIキーに設定された毎分リクエスト数の上限を確認してください。新しいキーを作成してもユーザーまたはIP単位の保護は解除されません。

## 関連ガイド

- [REST APIクイックスタート](/developers/rest-api-quickstart)
- [Webhookの配信を確認する](/developers/webhook-deliveries)
