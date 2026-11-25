---
{
  "articleId": "hc-n8n-test-dosya-credential",
  "locale": "ja",
  "revision": 1,
  "title": "n8nのdosya認証情報をテスト",
  "summary": "フォルダーアンカーのないフルアクセスのdosya API認証情報をn8nで作成してテストします。スコープの問題を切り分け、キーのオーナーとアクセスできるワークスペースを確認します。",
  "category": "integrations",
  "articleSlug": "n8n-test-dosya-credential",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/n8n/credentials/DosyaApi.credentials.ts、apps/n8n/nodes/Dosya/transport.ts、apps/n8n/test/package.test.mts、apps/n8n/test/transport.test.mts、apps/web/src/components/api-keys/create-key-dialog.tsxと照合してローカルで原文を確認しました。「n8nのdosya認証情報をテスト」の本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "n8n dosya 認証情報 テスト",
    "n8n ワークフロー 操作の詳細",
    "dosya ヘルプ",
    "クラウドストレージ 連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "9644675e69bb8f452ebd21b4924e1754f8e9d01be59e287f12d5b2580d4626ef"
}
---
n8nの認証情報は**API Key**というシークレットフィールドを1つ保存し、Bearerトークンとして`https://api.dosya.dev`に送信します。テストでは`GET /api/me`を呼び出します。HTTP応答が成功しても、キーが読み取り専用の場合はテストの条件を満たしません。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" alt="n8n用APIキーの作成、一度だけ表示されるシークレットのコピー、dosya.dev API認証情報のテスト、Workspace一覧の確認までの4ステップの手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>n8n用APIキーの作成、一度だけ表示されるシークレットのコピー、dosya.dev API認証情報のテスト、Workspace一覧の確認までの4ステップの手順です。<a class="workflow-map-full" href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. dosyaで**プロフィール → API（APIキー）**を開き、**API：APIキーを作成**を選択してください。このn8nインスタンスが分かるラベルをキーに付けます。
2. **フルアクセス**を選択し、REST/APIの使用を有効にして、フォルダーアンカーは空のままにしてください。ワークフローがキーのオーナーの他のワークスペースにアクセスしないようにするには、1つのワークスペースに固定します。
3. キーを生成し、シークレット全体をその場でコピーしてください。n8nにdosyaのパスワードを入力しないでください。
4. n8nのCredentialsで**dosya.dev API**を作成し、**API Key**にシークレットを貼り付けて、**Test connection**を実行してください。
5. **This key is read-only. Uploads, folders and share links need a key with Full access scope.**と表示された場合、`/api/me`を読み取れたとしても、このパッケージでは認証情報のテストが失敗したものとして扱ってください。
6. dosyaノードを追加し、認証情報を選択してWorkspace一覧を開いてください。本番用ワークフローを保存する前に、目的のワークスペースが表示されることを確認します。

アップロード専用キーでは、認証が必要な`/api/me`のテストに合格できません。フォルダーアンカー付きのキーはこのRESTノードには適さず、アンカーのないキーを作成するよう案内する403が返されます。n8nに認証情報が保存されていても、キーを無効化するか有効期限が切れると、その後のリクエストは無効になります。


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="「n8nのdosya認証情報をテスト」の参考画面：dosyaのn8n連携の概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「n8nのdosya認証情報をテスト」の参考画面：dosyaのn8n連携の概要ページ。<a href="/screenshots/n8n-integration-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 実行結果

n8nが認証情報を受け付け、dosyaノードが目的のワークスペースを読み込めます。書き込み操作は、キーに固定されたワークスペースとメンバーの権限の範囲に制限されます。シークレットは認証情報の画面でマスクされたままです。

**dosya.dev did not accept the API key**は、値の入力間違い、期限切れ、または無効化を示します。スコープに関するメッセージが表示された場合は、Full accessキーを新たに生成してください。n8nの認証情報の名前だけを変えても権限は変わりません。

## 関連ガイド

- [dosyaをn8nに接続](/integrations/n8n-connect)
- [n8nワークフローを作成](/integrations/n8n-workflow)
