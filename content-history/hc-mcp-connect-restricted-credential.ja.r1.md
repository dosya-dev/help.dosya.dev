---
{
  "articleId": "hc-mcp-connect-restricted-credential",
  "locale": "ja",
  "revision": 1,
  "title": "制限された認証情報でMCPを接続する",
  "summary": "dosya OAuthでAIクライアントを接続し、接続先を読み取り可能な1つのワークスペースに固定します。任意のアカウントデータへのアクセスを制限し、認可された読み取り範囲を確認します。",
  "category": "developers",
  "articleSlug": "mcp-connect-restricted-credential",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/connect/ai.tsx、apps/web/src/pages/profile/ai-apps.tsx、apps/api/src/lib/oauth/consent.ts、apps/api/src/pages/api/oauth/consent.ts、apps/api/src/lib/oauth/server.ts、apps/api/src/mcp-principal.ts、apps/api/src/mcp-gateway.ts、apps/mcp/src/tools/index.tsと照合してローカルでソースコードを確認しました。「制限された認証情報でMCPを接続する」の本番環境での動作は試していません。この改訂版は公開待ちです。",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "MCP 制限された認証情報 接続",
    "MCPクライアントの操作詳細",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "1370e546737330a0c4ccf8e93f7416da4f1d05ee5ec05a1fc5d4a00e2e37f7c7"
}
---
dosya MCPではAPIキーを貼り付ける代わりにOAuthを使用します。認可は読み取り可能な1つのワークスペースに固定され、ファイルの読み取り権限が必要です。保存されたコンテンツの変更、共有、削除はできません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" alt="dosya MCPサーバーURLの入力、読み取り可能な1つのワークスペースの選択、任意のアカウントアクセスの制限、OAuth接続の許可を4つのパネルで示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>dosya MCPサーバーURLの入力、読み取り可能な1つのワークスペースの選択、任意のアカウントアクセスの制限、OAuth接続の許可を4つのパネルで示しています。<a class="workflow-map-full" href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. MCPクライアントにサーバーURL`https://mcp.dosya.dev/mcp`を追加してください。クライアントが開くブラウザでサインインしてください。dosyaはAPIキーとモバイルトークンをMCP認証情報として受け付けないため、`dos_…` APIキーを作成したり貼り付けたりしないでください。
2. 同意画面で要求元のアプリと接続先を確認してください。認識済みのコールバックには**確認済み**が表示されます。ローカルクライアントではコンピューター上のアプリにアクセスが渡るという警告が表示され、それ以外の自己登録アプリでは**未確認**とリダイレクト先のホストが表示されます。
3. **読み取り可能なワークスペース**で、この接続に必要なワークスペースを1つ選択してください。エンドツーエンド暗号化されたスペースは、dosyaがファイルを復号できないため対象外です。現在のリリースではフォルダー単位のMCP認可はありません。
4. 必須の**_workspace_のファイルを検索して読み取る**権限は選択したままにしてください。クライアントに`get_account_info`が必要な場合を除き、任意の**プランとストレージの表示**の選択を解除してください。選択すると必須の`files.read`スコープに`account.read`が追加されます。
5. 10分の同意期限が切れる前に**アクセスを許可（_app_）**を選択してください。**拒否**を選ぶと認可は作成されず、元の画面に戻ります。期限切れのリクエストには`This request expired. Go back to your AI app and connect again.`が表示されます。
6. クライアントに戻り、`list_workspaces`を実行してください。構造化された結果には同意時に選択したワークスペースだけが表示されます。これにより、接続から他のワークスペースやVaultを列挙できないことを確認できます。

OAuthアクセストークンはMCPクライアントに保持されます。dosyaの同意ページに手動で保存して再利用できるシークレットは表示されません。クライアントが送信した不明なスコープは認可されず、破棄されます。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="「制限された認証情報でMCPを接続する」の参考画面。Get API KeyとView SDKsのリンクがあるdosya REST API概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「制限された認証情報でMCPを接続する」の参考画面。Get API KeyとView SDKsのリンクがあるdosya REST API概要ページです。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

クライアントが`files.read`でdosya MCPリソースに接続し、選択した暗号化されていないワークスペースを1つ表示します。変更操作はできません。`get_account_info`は**プランとストレージの表示**が認可された場合にのみ動作します。

**利用できるワークスペースがない場合** 同意ページに`You have no workspace this app can read. End-to-end encrypted Spaces cannot be connected.`と表示されます。通常のワークスペースに参加するか作成してから、AIクライアントでやり直してください。

**見覚えのないコールバックが表示される場合** **拒否**を選択してください。見覚えのあるクライアントとリダイレクト先からのみやり直してください。

## 関連ガイド

- [MCPクライアントを接続する](/developers/mcp-connect)
- [MCPのトラブルシューティング](/troubleshooting/mcp)
