---
{
  "articleId": "hc-ai-app-connect",
  "locale": "ja",
  "revision": 1,
  "title": "AIアプリをdosyaに接続する",
  "summary": "AIクライアントを読み取り可能なワークスペース1つに接続し、確認済みの接続先と権限を調べてから、非公開ファイルを使用する前に保存された許可を確認します。",
  "category": "integrations",
  "articleSlug": "ai-app-connect",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/connect/ai.tsx；apps/web/src/pages/profile/ai-apps.tsx；apps/api/src/pages/authorize.ts；apps/api/src/pages/api/oauth/consent.ts；apps/api/src/pages/api/oauth/consent.unit.test.ts；apps/api/src/lib/oauth/consent.ts；apps/api/src/lib/oauth/consent.unit.test.ts；apps/api/src/lib/oauth/server.ts；apps/api/src/mcp-principal.ts；apps/api/src/mcp-gateway.ts；apps/api/src/lib/plans.ts；apps/api/src/lib/oauth/connections.tsでローカルの実装を確認しました。本番環境の認可リクエストや実際の認証情報を使わず、リポジトリの画面、OAuth、権限の仕様を確認しました。",
  "related": [
    "hc-ai-app-permissions",
    "hc-ai-app-disconnect",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "AIアプリ 接続",
    "ChatGPT 接続",
    "Claude 接続",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "f45368bcff031d6289b9945c053429d53317fd0e5b2d36c5ad8f38de0858e5e5"
}
---
AIクライアントは`https://mcp.dosya.dev/mcp`のOAuthを使ってdosyaに接続します。承認により1つのワークスペースへの読み取りアクセスが付与されます。アプリにパスワードやAPIキーは渡されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" alt="クライアントのリクエストからワークスペースと権限の承認、保存されたdosyaの許可までのAIアプリ接続手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>AIクライアントから開始し、dosyaで条件を満たすワークスペースを1つ承認して、Connected AI appsの結果の行を確認してください。<a class="workflow-map-full" href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 接続する前に

- 使用するクライアントから開始し、dosya MCPサーバーURLを入力してください。ブラウザでURLを開くだけでは接続リクエストになりません。
- 対象ワークスペースに所属するdosyaアカウントにサインインしてください。同意の取引は**10分**有効です。期限切れの場合はAIクライアントからやり直してください。
- 発行されるアクセストークンの有効期間は**1時間**です。リフレッシュによって接続を維持できるのは**30日**に少なくとも1回使用する間だけで、すべての許可には絶対的な**180日**の再接続上限があります。
- 最初の読み取りには無害なファイルを使用してください。外部アプリが内容を読んだ後は、接続を解除してもそのアプリが保持するコピーを削除できません。
- メンバーである通常のワークスペースを選べます。サーバーがファイルを読み取れないエンドツーエンド暗号化スペースは除外されます。承認に有料プランの要件はなく、ワークスペースのメンバーシップも回避できません。
- 製品カタログではFreeプランの各接続にUTC日ごとに**テキストファイルの読み取り100回**と**画像変換25回**が付与されます。現在の有料プランの既定値ではこの2つは無制限で、プラン変更は次の呼び出しで反映されます。

## 手順

1. Claude、ChatGPT、その他のMCPクライアントでサーバーとして`https://mcp.dosya.dev/mcp`を追加し、接続手順を開始してください。
2. 求められたらdosyaにサインインしてください。ページに**そのリンクは無効です**と表示された場合はクライアントに戻ってやり直してください。URLを再利用したり編集したりしないでください。
3. IDのバッジを確認してください。ClaudeとChatGPTは認可コードが認識されたClaudeまたはChatGPTのホスト名に返る場合にのみ確認済みと表示されます。別のリモートクライアントには**未確認 · _host_に送信**、ループバックのコールバックには**パソコン上のアプリにアクセス権を付与します。そのアプリから連携を開始した場合のみ続行してください。**という警告が表示されます。
4. **読み取り可能なワークスペース**で目的のワークスペースを選択してください。対象が1つならdosyaが自動選択し、複数ある場合は選ぶまで**許可**が無効です。対象がない場合は**このアプリが読み取れるワークスペースがありません。エンドツーエンド暗号化されたスペースは連携できません。**と表示されます。
5. 権限の一覧を確認してください。**_workspace_のファイルを検索して読み取る**は必須で選択を解除できません。クライアントが`account.read`を要求した場合は任意の**プランとストレージの表示**が選択済みで表示され、解除できます。
6. 画面に表示された除外事項を確認してください。この許可では変更、共有、削除はできず、他のワークスペースやVaultも開けません。
7. **アクセスを許可（_app name_）**を選択してください。許可を作らず中止するには代わりに**拒否**を選択してください。その後dosyaは画面に表示されたコールバックホストに認可結果を返します。

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="OAuth接続されたAIアプリとは別の認証情報の仕組みを示すdosyaのAPIキー制限ダイアログ。" width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>AIアプリの承認にはこのAPIキーフォームを使用しません。再利用可能なAPIシークレットを作成・公開せず、Connected AI appsでOAuthの許可を管理してください。<a href="/screenshots/api-key-restrictions-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

認可後にクライアントが再開し、選択したワークスペース内のファイルだけを探して読み取れます。アカウントメニューを開いて**プロフィール**、続いて**連携済みのAIアプリ**を選択してください。行にはクライアント名、ワークスペース、接続時刻、**ファイルの読み取り**や許可した場合の**プランとストレージ**などの権限が表示されます。

機密でない項目の読み取りを1回試してください。他のワークスペース、E2EEスペース、Vaultのファイルは利用できず、コネクターに書き込み、共有、削除の権限もありません。

## 接続に失敗した場合

- **このリクエストの有効期限が切れています。AIアプリに戻り、もう一度連携してください。**は10分間の同意ハンドルが使えなくなったことを示します。
- **アプリを連携できませんでした。もう一度お試しください。**は予期しないクライアントまたはネットワークの失敗を示します。再試行で同じリクエストに戻れない場合はクライアントからやり直してください。
- **サーバーから予期しない移動先が返されました**は返されたホストが承認前に表示されたホストと異なったことを示します。中止して新しい接続を開始し、別のアドレスに手動で進まないでください。
- 手順中の`401`ではdosyaのサインインに進みます。承認は同意リクエストを開いたユーザーと同じサインイン済みユーザーに属する必要があります。
- 行を確認できない場合、**連携済みアプリを読み込めませんでした。もう一度お試しください。**は一覧の取得失敗を示し、許可が存在しない証拠ではありません。

## 関連ガイド

- [AIアプリの権限を確認する](/integrations/ai-app-permissions)
- [AIアプリの接続を解除する](/integrations/disconnect-ai-app)
- [不審なアクティビティに対応する](/account/suspicious-activity)
