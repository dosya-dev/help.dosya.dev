---
{
  "articleId": "hc-mcp-disconnect-rotate-credential",
  "locale": "ja",
  "revision": 1,
  "title": "MCPの接続を解除して認証情報を更新する",
  "summary": "接続済みAIアプリからMCPのOAuth認可を取り消し、検証キャッシュの期限が切れるのを待ってから、新しい認可で安全に再接続します。",
  "category": "developers",
  "articleSlug": "mcp-disconnect-rotate-credential",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/profile/ai-apps.tsx、apps/api/src/pages/api/me/ai-connections/[id].ts、apps/api/src/lib/oauth/token-cache.ts、apps/mcp/src/tools/result.ts、apps/api/src/lib/oauth/connections.tsと照合してローカルでソースコードを確認しました。「MCPの接続を解除して認証情報を更新する」の本番環境での動作は試していません。この改訂版は公開待ちです。",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "MCP 接続解除 認証情報 更新",
    "MCPクライアントの操作詳細",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "05147ff912aefe719ec74ba54930640bf6b47e10fa9aa6218bcea38f4ae33cd7"
}
---
MCP接続はAPIキーではなくOAuth認可です。ローカルクライアントの項目を外してもdosyaへのアクセスは取り消されません。**連携済みのAIアプリ**でサーバー側の認可を無効にし、連携を続ける必要がある場合は再接続してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" alt="接続済みAIアプリの該当行の特定、OAuth認可の接続解除、検証キャッシュの期限待ち、新しい同意による再接続を4つのパネルで示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>接続済みAIアプリの該当行の特定、OAuth認可の接続解除、検証キャッシュの期限待ち、新しい同意による再接続を4つのパネルで示しています。<a class="workflow-map-full" href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 対話型のブラウザセッションで**設定 → 連携済みのAIアプリ**を開いてください。APIキーや接続済みAIアプリを使って、これらの認可を一覧表示したり管理したりすることはできません。
2. クライアント名、ワークスペース名、接続からの経過時間、**ファイルの読み取り**や**プランとストレージ**などのスコープチップで該当行を特定してください。各行は1つのワークスペースに固定された1件の認可を表します。
3. そのAIクライアントでの作業を停止し、該当行の**接続を解除**を選択してください。dosyaが認可を取り消し、**アプリの連携を解除しました**と`_client_ can no longer read _workspace_.`を表示します。
4. 取り消したトークンをテストする前に最大60秒待ってください。最近トークンを検証したワーカーは、1分間のキャッシュが期限切れになるまで検証結果を使う場合があります。その後、ツール呼び出しは`This connection is not authenticated. Sign in to dosya again to reconnect.`を返します。
5. 引き続きアクセスが必要な場合は、MCPクライアントから`https://mcp.dosya.dev/mcp`を使って新しい接続を開始してください。目的のワークスペースと任意のアカウントスコープを再度選択してください。既存の認可をそのまま更新する操作はありません。
6. 新しい接続で`list_workspaces`を実行し、キャッシュ期間が過ぎてから古い接続も再試行してください。新しい認可では選択したワークスペースが一覧に表示され、取り消した認可は認証されないままになります。

接続解除後にアクセスを再開するには、新たに同意する必要があります。ファイルは削除されず、無関係なAPIキーも変更されませんが、古いOAuth認可自体は復元できません。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="「MCPの接続を解除して認証情報を更新する」の参考画面。Get API KeyとView SDKsのリンクがあるdosya REST API概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「MCPの接続を解除して認証情報を更新する」の参考画面。Get API KeyとView SDKsのリンクがあるdosya REST API概要ページです。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

選択した認可が**連携済みのAIアプリ**から消え、遅くとも検証キャッシュ期間の終了までにMCP呼び出しは認可されなくなります。再接続では、新たに選択したワークスペースとスコープを持つ別の認可が作成されます。

**接続を解除できませんでした。**は、その時点でdosyaが認可を取り消せなかったことを意味します。クライアントを停止したまま**連携済みのAIアプリ**を再読み込みし、行が残っている場合にのみ再試行してください。

**古いクライアントが短時間動作する場合** 取り消しができなかったと判断する前に、60秒間待ってください。トークンの検証成功は意図的に1分間キャッシュされます。

## 関連ガイド

- [MCPクライアントを接続する](/developers/mcp-connect)
- [MCPのトラブルシューティング](/troubleshooting/mcp)
