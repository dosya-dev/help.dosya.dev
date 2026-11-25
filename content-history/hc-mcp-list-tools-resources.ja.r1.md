---
{
  "articleId": "hc-mcp-list-tools-resources",
  "locale": "ja",
  "revision": 1,
  "title": "dosya MCPのツールとリソースを一覧表示する",
  "summary": "dosyaの9つの読み取り専用MCPツール、スキーマ、必要なスコープを確認します。サーバーが現在MCPリソースを公開していない理由も説明します。",
  "category": "developers",
  "articleSlug": "mcp-list-tools-resources",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mcp/src/server.ts、apps/mcp/src/tools/index.ts、apps/mcp/src/tools/simple-tools.ts、apps/mcp/src/tools/list-folder.ts、apps/mcp/src/tools/search-files.ts、apps/mcp/src/tools/read-file.ts、apps/mcp/src/tools/research.ts、apps/mcp/src/tools/paging.ts、apps/mcp/src/index.ts、apps/api/src/mcp-gateway.tsと照合してローカルでソースコードを確認しました。「dosya MCPのツールとリソースを一覧表示する」の本番環境での動作は試していません。この改訂版は公開待ちです。",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "MCP ツール リソース 一覧",
    "MCPクライアントの操作詳細",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "172b56858dbb989f31d17305bf044de2a1eed10a93473d5efc5afdd63f72bbfd"
}
---
dosyaは現在、MCPリソースオブジェクトではなくMCPツールを公開しています。保護されたリソースURL`https://mcp.dosya.dev/mcp`はOAuthの対象を示すもので、`resources/list`にファイルが含まれることを意味しません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" alt="dosya MCPの機能の更新、9つのツール名の確認、読み取り専用アノテーションの確認、MCPリソースが公開されていないことの確認を4つのパネルで示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>dosya MCPの機能の更新、9つのツール名の確認、読み取り専用アノテーションの確認、MCPリソースが公開されていないことの確認を4つのパネルで示しています。<a class="workflow-map-full" href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. MCPクライアントで接続済みのdosyaサーバーを開き、機能を更新してください。サーバー名が**dosya**であり、必須の`files.read`アクセスで接続が認証されていることを確認してください。
2. 基本的な移動用ツール`list_workspaces`、`list_folder`、`search_files`、`get_file_info`があることを確認してください。`list_folder`では最上位を指定する場合は`folder_id`を省略でき、`list_workspaces`が返す`workspace_id`も任意で指定できます。
3. コンテンツ用ツール`read_file`と`get_download_link`を確認してください。`read_file`は長さが制限されたテキストと継続カーソルを返します。`get_download_link`は有効期間5分の新しいベアラーURLを作成するため、読み取り専用ですが冪等ではありません。
4. `get_account_info`を確認してください。現在、任意の`account.read`が必要なのはこのツールだけです。最初にその権限を認可していない場合、クライアントにOAuthスコープの確認画面が開くことがあります。
5. 調査用アダプター`search`と`fetch`を確認してください。調査クライアントが必要とする形式で名前検索とドキュメントのテキストを提供します。`search_files`と`read_file`に加えて、書き込み機能が提供されるわけではありません。
6. アノテーションとリソース表示を確認してください。9つのツールはすべて`readOnlyHint: true`と`destructiveHint: false`を宣言します。サーバーにリソースは登録されていないため、MCPリソース表示が空または非対応でも正常です。

一覧取得の既定値には上限があります。`list_folder`は既定で合計25件を返し、最大100件まで指定できます。`search_files`はフォルダーとファイルを別々にページ分割するため、既定ではそれぞれ最大25件、上限はそれぞれ100件です。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="「dosya MCPのツールとリソースを一覧表示する」の参考画面。Get API KeyとView SDKsのリンクがあるdosya REST API概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「dosya MCPのツールとリソースを一覧表示する」の参考画面。Get API KeyとView SDKsのリンクがあるdosya REST API概要ページです。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

クライアントに9つのdosyaツールとその入力スキーマ、読み取り専用アノテーションが表示されます。変更用ツールは表示されません。MCPリソースオブジェクトがないのは接続の問題ではなく、現在のサーバーの仕様です。

**ツールが表示されない場合** サーバー定義を更新するか、クライアントを再接続してください。`get_account_info`だけが動作しない場合は、接続全体をむやみに作り直さず、**プランとストレージの表示**を認可してください。

**Resourcesにファイルが表示されない場合** `list_folder`または`search_files`を使用してください。このリリースではdosyaのファイルはツールを通じて返されます。

## 関連ガイド

- [MCPクライアントを接続する](/developers/mcp-connect)
- [MCPのトラブルシューティング](/troubleshooting/mcp)
