---
{
  "articleId": "hc-mcp-choose-client-config",
  "locale": "ja",
  "revision": 1,
  "title": "dosya MCPクライアントの設定を選ぶ",
  "summary": "リモートOAuthに対応するMCPクライアントを選び、dosyaのコネクターURLを追加します。1つのワークスペースを承認し、APIキーを使わずに読み取り専用のファイルツールを確認します。",
  "category": "developers",
  "articleSlug": "mcp-choose-client-config",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にsrc/lib/mcp-integration.ts、src/lib/mcp-integration.unit.test.ts、apps/web/src/pages/profile/ai-apps.tsx、apps/mcp/src/index.ts、apps/mcp/src/server.ts、apps/mcp/src/tools/index.ts、apps/api/src/mcp-gateway.ts、apps/api/src/middleware.ts、apps/api/src/lib/oauth/token-shape.tsと照合してローカルで確認しました。本番環境のOAuthは承認していません。",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "MCPクライアント設定の選択",
    "MCPクライアントの操作詳細",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "b307e7b022330179a0e05a6c90daf5404c0b001b766f9237376bd70e41f8b889"
}
---
dosya MCPは`https://mcp.dosya.dev/mcp`で提供されるリモートOAuthコネクターです。ローカルのstdioサーバーではありません。クライアント設定にdosya REST APIキー、クライアントシークレット、シェルコマンドを指定することはできません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" alt="リモートOAuthクライアントの選択、1つのMCP URLの入力、1つのワークスペースの承認、読み取り専用検索のテストを4つのパネルで示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>図はリモートOAuthクライアントの選択、1つのMCP URLの入力、1つのワークスペースの承認、読み取り専用検索のテストを示しています。<a class="workflow-map-full" href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- リモートHTTP MCPサーバーとOAuthに対応するクライアントを選択してください。Claudeでは**Settings → Connectors → Add custom connector**を使用できます。ChatGPTでは開発者モードを有効にすると、プランに応じてカスタムコネクターまたはアプリを使用できます。
- 認可すると、接続先は1つのdosyaワークスペースに固定されます。
- コネクターは9つの読み取り専用ツールを提供します。基本的なファイル操作には`files.read`を使います。アカウント情報には別途`account.read`の追加認可が必要です。

## 手順

1. クライアントのコネクター設定を開いてください。ローカルコマンド、stdio実行ファイル、静的なBearerトークンしか受け付けない場合は、リモートOAuthに対応するクライアントを選択してください。
2. サーバーURLに正確に`https://mcp.dosya.dev/mcp`を指定したカスタムコネクターを1つ追加してください。APIキー、クライアントシークレット、コマンド、環境変数の各欄は空のままにしてください。
3. OAuthフローを開始し、dosyaにサインインして、要求されたスコープを確認し、目的のワークスペースを選択してください。名前を確認せずに手近なワークスペースを承認しないでください。
4. クライアントに戻り、コネクターが接続済みと表示されることを確認してください。利用可能なツールが表示される場合は、モデルにコンテキストを共有する前に、想定どおりの読み取り専用ツールが揃っていることを確認してください。
5. 影響の小さいファイル一覧取得または検索を実行してください。結果が接続先のワークスペースのものであり、作成、名前変更、移動、アップロード、共有、削除のツールが提供されていないことを確認してください。
6. アカウント情報は必要なときだけ要求し、`account.read`の追加認可を確認したうえで承認してください。接続先のワークスペースを変更するには、コネクターを外して再接続してください。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="dosya MCPクライアント設定の選択に関連するAPIとSDKの入口を示す開発者向け概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>開発者向け概要には「dosya MCPクライアントの設定を選ぶ」で参照するAPIとSDKの入口があります。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

クライアントがリモートOAuthを完了し、dosyaの読み取り専用ツールを一覧表示します。接続時に承認したワークスペースのデータだけが返されます。クライアント設定にREST APIキーは表示されません。

## トラブルシューティング

**クライアントがコマンドまたはstdioパッケージを要求する場合** dosyaのリモートコネクター形式に対応していません。リモートHTTP MCPとOAuthに対応するクライアントを使用してください。

**MCP URLでREST API認証が通らない場合** APIキーを外してください。MCPトークンの対象は`mcp.dosya.dev`に限定され、逆にREST APIミドルウェアもMCPトークンを受け付けません。

**別のワークスペースが表示される場合** 接続を解除し、OAuthで正しいワークスペースを選択して再度認可してください。ツールの引数で固定された認可の範囲外にアクセスすることはできません。

## 関連ガイド

- [MCPクライアントを接続する](/developers/mcp-connect)
- [MCPのトラブルシューティング](/troubleshooting/mcp)
