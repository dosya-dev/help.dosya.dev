---
{
  "articleId": "hc-zapier-inspect-failed-run",
  "locale": "ja",
  "revision": 1,
  "title": "失敗したZapier実行を調べる",
  "summary": "失敗したZapierタスクを調べ、dosyaの認証、範囲、回数制限、入力のエラーを分類し、安全な再試行に必要な証拠を保存します。",
  "category": "integrations",
  "articleSlug": "zapier-inspect-failed-run",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/zapier/src/middleware.js、apps/zapier/src/authentication.js、apps/zapier/src/lib/files.js、apps/zapier/test/middleware.test.jsでローカルの実装を確認しました。このZapierの手順の本番動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "Zapier 失敗した実行を調べる",
    "Zapier ワークフローの信頼性",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "b9a59fe304bc89c0198e355cfc1c5355f8d17fad7f118058910eb03b61a73d32"
}
---
dosyaのステップはほとんどの失敗についてAPIのエラー文とHTTPステータスを保持します。認証、フォルダーに制限されたキー、回数制限のレスポンスは異なるZapierエラーに変換されるため、応答の種類で次の操作を判断します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" alt="最初に失敗したdosyaステップを開く、機密情報を除いた実行の証拠を記録する、401を再接続が必要な状態として扱う、再実行前にdosyaを確認する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>最初に失敗したdosyaステップを開く、機密情報を除いた実行の証拠を記録する、401を再接続が必要な状態として扱う、再実行前にdosyaを確認する4つのパネル。<a class="workflow-map-full" href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. Zapierの履歴で失敗したZapの実行を開き、後続のスキップされたステップではなく、最初に失敗したdosyaステップを選択してください。
2. Zap名、実行ID、ステップ名、時刻、HTTPステータス、機密情報を除いたdosyaのレスポンスを記録してください。`dos_…` APIキー、Authorizationヘッダー、アクセスコード、受信者の秘密情報は絶対にコピーしないでください。
3. `401`は接続の失敗として扱ってください。連携はZapierの再接続が必要なエラーを返します。認証情報を現在有効なフルアクセスでフォルダー制限のないキーに交換してください。
4. `403`は正確なメッセージを確認してください。フォルダーに制限されたキーには**Create a key with no folder anchor and full scope, then reconnect.**という修正方法が表示されます。読み取り専用またはアップロード専用キーもWebhookトリガーには不十分です。
5. `429`では`Retry-After`の値を保持してください。dosyaはその待機時間を使う回数制限エラーを返し、使用できるヘッダーがない場合は60秒を使用します。
6. その他のステータスでは再実行前に保存したdosyaのメッセージやマッピングした入力を修正してください。タイムアウト後はdosyaに結果がすでに作成されていないか確認してください。Zapierが応答を失う前に一部の操作が成功した可能性があります。

認証情報を扱うミドルウェアは正確なdosya APIオリジンにのみキーを付け、認証済みリクエストではリダイレクトを追跡しません。そのため、サードパーティのファイル元での失敗はdosyaの再接続問題と誤表示されず、そのプロバイダーのエラーとして扱われます。

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="失敗したZapier実行の調査に関する参考画面。dosyaのZapier連携の概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>失敗したZapier実行の調査に関する参考画面。dosyaのZapier連携の概要。<a href="/screenshots/zapier-integration-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

失敗した実行を1つのステップ、リクエストの種類、秘密情報を含まない証拠に結び付けられます。認証失敗では再接続し、回数制限では指定された時間を待ち、入力や権限の問題を修正し、成否が不明な書き込みは再実行前に確認します。

## 関連ガイド

- [dosyaをZapierに接続する](/integrations/zapier)
- [Zapierの問題を解決する](/troubleshooting/zapier)
