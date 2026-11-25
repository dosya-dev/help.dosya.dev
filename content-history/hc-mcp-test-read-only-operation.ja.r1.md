---
{
  "articleId": "hc-mcp-test-read-only-operation",
  "locale": "ja",
  "revision": 1,
  "title": "dosya MCPの読み取り専用操作をテストする",
  "summary": "固定されたワークスペースに対してlist_workspacesとlist_folderを実行し、構造化されたページングフィールドを確認します。保存済みコンテンツが変更されないことも確認します。",
  "category": "developers",
  "articleSlug": "mcp-test-read-only-operation",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mcp/src/tools/list-folder.ts、apps/mcp/src/tools/simple-tools.ts、apps/mcp/src/tools/paging.ts、apps/mcp/src/tools/result.ts、apps/mcp/src/tools/index.unit.test.ts、apps/mcp/src/index.ts、apps/api/src/mcp-gateway.ts、apps/api/src/lib/plans.tsのコードをローカルで確認。「dosya MCPの読み取り専用操作をテストする」の本番動作は検証していません。この改訂は公開待ちです。2026-10-23に限定的なコード確認を実施：apps/api/src/mcp-gateway.tsのlistFolderとそのfolderListingCore/folderChildrenCore呼び出しを確認しました。folder_idを省略すると、フォルダーにアクセスが制限されたメンバーには許可された起点が返されます。アクセス可能なルートについて一覧表示と比較の手順および期待される結果を明確にしました。記事全体の元の確認日は維持しています。外部クライアントや本番環境での呼び出しは行っていません。",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "MCP読み取り専用操作テスト",
    "MCPクライアント操作の詳細",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 6,
  "sourceHash": "c9bb894ebb4bd99f768b83a052ef8c4355cb8a74e238a350d8ea5618306c0d2b"
}
---
最初のMCPテストには一覧取得の呼び出しを使ってください。ファイルのバイトデータをダウンロードせず、1日あたりのコンテンツ読み取り枠を消費することなく、認証、ワークスペースの制限、構造化された出力、読み取り専用の動作を確認できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" alt="list_workspacesの呼び出し、選択したワークスペースのルートの一覧表示、構造化されたページングフィールドの確認、保存済みファイルが変更されていないことの確認を示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>list_workspacesの呼び出し、選択したワークスペースのルートの一覧表示、構造化されたページングフィールドの確認、保存済みファイルが変更されていないことの確認を示す4つのパネル。<a class="workflow-map-full" href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp">スクリーンショットを拡大表示</a>。</figcaption></figure>

## 手順

1. 接続済みのMCPクライアントで、引数を指定せずに`list_workspaces`を呼び出してください。返された`workspace_id`を記録します。有効な認可では、OAuth同意画面で選択したワークスペースだけが一覧に表示されます。
2. その`workspace_id`を指定して`list_folder`を呼び出し、`folder_id`を省略してアクセス可能なルートを取得してください。フォルダーへのアクセスが制限されたメンバーの場合、ワークスペース全体のルートではなく許可された起点になります。ページング値も省略すると、標準の1ページ目に25件が表示されます。
3. `structuredContent.entries`を確認してください。フォルダーとファイルの行には`kind`、`id`、`name`、`folder_id`、アプリのURLが含まれます。ファイルには、利用可能な場合、バイト単位の容量、MIMEタイプ、更新日時も表示されます。
4. `page`と`next_page`を確認してください。`next_page`が数値の場合は、そのページを指定して同じツールを呼び出します。`null`になったら終了してください。クライアントは1ページあたり1〜100件を要求できます。
5. 同じアカウントでdosyaを別に開き、返された名前を選択したワークスペースのアクセス可能なルートと比較してください。フォルダーへのアクセスが制限されたメンバーの場合は、許可された起点と比較します。非表示または削除済みのコンテンツは除外されます。接続によって別のワークスペースやエンドツーエンドで暗号化されたスペースが見えてはいけません。
6. Webの一覧を更新し、ファイル、フォルダー、共有、バージョンが変更されていないことを確認してください。MCPサーバーに変更用のツールはなく、登録済みのすべての操作は読み取り専用かつ非破壊と宣言されています。

`list_folder`はAPIリクエストの枠を使いますが、コンテンツの読み取りには数えられません。後で`read_file`をテストする場合、現在の標準値は100,000文字の範囲、変換上限25 MiB、変換期限45秒です。Freeプランの標準値はUTCの日単位でファイル読み取り100回、画像変換25回です。有料プランの標準値は無制限です。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="「dosya MCPの読み取り専用操作をテストする」の参考画像。Get API KeyとView SDKsのリンクがあるdosya REST API概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「dosya MCPの読み取り専用操作をテストする」の参考画像。Get API KeyとView SDKsのリンクがあるdosya REST API概要ページ。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを拡大表示</a>。</figcaption></figure>

## 期待される結果

`list_workspaces`は固定されたワークスペースを返し、`list_folder`はメンバーがアクセス可能なルートの構造化されたページ単位の一覧を返します。フォルダーへのアクセスが制限されたメンバーの場合は、許可された起点が対象です。dosyaで再確認すると、この操作によって何も作成、変更、共有、削除されていないことがわかります。

**結果に`Not visible to this connection.`と表示される場合** 識別子がOAuth同意時に選択したワークスペースに属し、サインイン中のメンバーが引き続きアクセスできることを確認してください。

**サービスを利用できないと表示される場合** 再接続せず、少し待ってから再試行してください。一時的なゲートウェイの問題では、認証情報を無効にする代わりに`dosya could not be reached just now`が返されます。

## 関連ガイド

- [MCPクライアントを接続する](/developers/mcp-connect)
- [MCPの問題を解決する](/troubleshooting/mcp)
