---
{
  "articleId": "hc-zapier-reconnect-dosya-account",
  "locale": "ja",
  "revision": 1,
  "title": "Zapierでdosyaを再接続する",
  "summary": "有効なフルアクセスでフォルダー制限のないAPIキーを使ってZapierをdosyaに再接続し、失敗した自動化を再実行する前にワークスペースへのアクセスを確認します。",
  "category": "integrations",
  "articleSlug": "zapier-reconnect-dosya-account",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/zapier/src/authentication.js、apps/zapier/src/middleware.js、apps/zapier/src/dropdowns/workspace.js、apps/zapier/test/authentication.test.jsでローカルの実装を確認しました。このZapier再接続の手順の本番動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "Zapier dosya アカウント 再接続",
    "Zapier ワークフローの信頼性",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "c14317b71252be8844c030ff980b2ae2f9ab8aafb5f6de39d939a960f7912426"
}
---
dosyaはAPIの`401`をZapierの再接続が必要なエラーに変換します。復旧には代替APIキーが必要です。読み取り専用、アップロード専用、またはフォルダーに制限されたキーで再接続しても、接続が不完全になるか、Zapの登録やREST呼び出し時に失敗します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" alt="影響を受けるZapの一覧、フォルダー制限のないフルアクセスのワークスペースキーの作成、接続テストの解決、失効前の各Zapの再テストを示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>影響を受けるZapの一覧、フォルダー制限のないフルアクセスのワークスペースキーの作成、接続テストの解決、失効前の各Zapの再テストを示す4つのパネル。<a class="workflow-map-full" href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 影響を受けたZapier接続を開き、それを使うZapを記録してください。dosyaで目的のアカウントの`https://app.dosya.dev/profile/api`を開いてください。
2. **full**権限の新しいキーを作成してください。フォルダー制限は選ばないでください。フォルダーに制限された認証情報はWebDAVまたはS3でのみ機能し、Zapier連携はREST APIを使用します。
3. アクセスを限定する必要がある場合は、Zapが必要とする1つのワークスペースにキーを限定してください。作成時にシークレットをコピーし、Zapierの**dosya API key**欄に保存してください。Zapの入力には入れないでください。
4. 接続テストを実行してください。フルアクセスでないキーでは**This key has “<scope>” scope… Create a full-scope key and reconnect.**と表示されます。フォルダーに制限されたキーでは制限のないフルアクセスキーの作成を求められます。
5. 書き込みを有効にする前に、各トリガーのワークスペースの選択欄と読み取り専用の検索を1つ再テストしてください。ワークスペースに限定したキーでは、対象のワークスペースが表示され、無関係なワークスペースは拒否されるはずです。
6. 依存するすべてのZapが新しい接続を使用してから、dosyaで古いキーを失効させてください。その後、最初の実際のイベントまたは管理された操作を監視し、成功以外のステータスを保存してください。

連携は`/api/me`が返すdosyaユーザーのメールアドレスを接続名に表示します。この表示でアカウントを確認し、ワークスペースの選択欄や限定キーの拒否を使って実際の範囲を確認してください。

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Zapierでdosyaを再接続するための参考画面。dosyaのZapier連携の概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Zapierでdosyaを再接続するための参考画面。dosyaのZapier連携の概要。<a href="/screenshots/zapier-integration-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

Zapierがフルアクセスキーで目的のdosyaアカウントとして認証され、選択したワークスペースにアクセスできます。古いキーを失効させる前に既存のZapが再テストされ、認証情報の交換によってWebhookや書き込みステップが気付かれず停止することを防げます。

## 関連ガイド

- [dosyaをZapierに接続する](/integrations/zapier)
- [Zapierの問題を解決する](/troubleshooting/zapier)
