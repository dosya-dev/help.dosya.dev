---
{
  "articleId": "hc-ai-app-disconnect",
  "locale": "ja",
  "revision": 1,
  "title": "AIアプリの接続を解除する",
  "summary": "保存済みのAIアプリの権限を1件解除し、トークンのキャッシュ期間である1分が過ぎた後にアクセスが拒否されることを確認します。キー、セッション、保存済みコピーの安全は別途確保します。",
  "category": "integrations",
  "articleSlug": "disconnect-ai-app",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に実装コードを確認しました。根拠：apps/web/src/pages/profile/shared.tsx、apps/web/src/pages/profile/index.tsx、apps/web/src/pages/profile/ai-apps.tsx、apps/web/src/pages/profile/ai-apps.test.tsx、apps/api/src/pages/api/me/ai-connections/index.ts、apps/api/src/pages/api/me/ai-connections/[id].ts、apps/api/src/lib/oauth/connections.ts、apps/api/src/lib/oauth/connections.unit.test.ts、apps/api/src/lib/oauth/token-cache.ts、apps/api/src/lib/oauth/token-cache.unit.test.ts、apps/api/src/lib/oauth/server.ts。一覧取得、権限の解除、検証済みトークンの1分間のキャッシュをリポジトリのコードとテストで確認しました。本番環境の権限は解除していません。",
  "related": [
    "hc-ai-app-connect",
    "hc-sessions"
  ],
  "keywords": [
    "AIアプリ 接続解除",
    "アプリ アクセス権 解除",
    "接続済みアプリ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "c54272846e7b04050cf6454deb2edd928e551d4909e424a1b55a048be2ecd0fd"
}
---
接続を解除すると、OAuthの権限が1件削除されます。稼働中のサーバーインスタンスで検証済みのトークンは最大60秒間使用できる場合があります。キャッシュ期間が過ぎると、新たな検証は拒否されます。接続を解除しても、ブラウザのセッションからサインアウトされず、APIキーも無効になりません。ほかのAIアプリの行には影響せず、dosyaの外にコピー済みのデータも消去されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" alt="接続を解除するAIクライアントとワークスペースの行を特定し、権限を解除して元の接続をテストする流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>画像にある**Disconnect**を選択する前に、アプリ名とワークスペースの両方を確認してください。最後のアクセステストは、検証済みトークンのキャッシュが期限切れになってから行ってください。<a class="workflow-map-full" href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## アクセスを解除する前に

- 読み取りが途中で終わると困る場合は、クライアントで実行中の処理を停止してください。このサーバーインスタンスが検証済みのトークンは、権限の解除後も最長60秒間受け付けられる場合があります。
- 削除する行を控えてください。一覧にはアプリ名、ワークスペース名、接続からの経過時間、スコープが新しい接続順に表示されます。
- クライアント側で必要なデータを保存してください。dosyaが管理するのは認可情報であり、アプリのチャット履歴、ローカルキャッシュ、エクスポート、保存済みコピーではありません。
- この設定にはサインイン済みの操作セッションが必要です。APIキーや接続済みアプリのトークンでは、ほかの権限を一覧表示または管理できません。

## 手順

1. アカウントメニューを開き、**プロフィール**を選択してください。
2. プロフィールのナビゲーションで**連携済みのAIアプリ**を選択してください。`/profile/ai-apps`から直接開くこともできます。
3. 解除する接続のアプリ名とワークスペースに一致する行を探してください。似た名前の行がある場合は、**ファイルの読み取り**と任意の**プランとストレージ**の表示も確認してください。
4. その行の**接続を解除**を選択してください。この画面には2回目の確認ダイアログがなく、クリックすると権限が解除されます。
5. **アプリの連携を解除しました**が表示されるのを待ってください。通知にはクライアント名と、ワークスペースを読み取れなくなったことが表示されます。その後、接続一覧が再読み込みされます。
6. 60秒以上待ってからAIクライアントに戻り、影響のない読み取りを再試行してください。新しい認可が必要になるか、アクセスできないことが表示されるはずです。
7. クライアントがdosyaのAPIキーも使っている場合は、**プロフィール → API（APIキー）**を開き、その認証情報を別途処理してください。不審なサインインも懸念される場合は、別のアカウント管理項目である**セッション**を確認してください。

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="AIアプリのOAuth接続とは別の認証情報であるAPIキーの制限画面。" width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>OAuth接続を解除しても、このAPIキー画面で作成された認証情報は無効になりません。同じクライアントに別のキーも設定している場合に限り、そのキーを別途無効にしてください。<a href="/screenshots/api-key-restrictions-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 操作後の状態

一覧の再読み込み後、選択した行が消え、関係のないクライアントやワークスペースは残ります。サーバー上では権限が削除されています。検証済みトークンのキャッシュが60秒以内に期限切れになると、発行済みのトークンは検証に失敗します。dosyaは、そのワークスペースに対する`mcp_grant_revoked`監査イベントの成功も記録します。

同じ権限の解除を取り消すことはできません。アクセスを再開するには、AIクライアントから新たに接続を開始し、同意画面を確認してください。新しい承認では必要に応じてアクセス権を改めて選択できますが、以前の接続が取得済みのデータを回収したり、その利用を制限したりすることはできません。

## 接続を解除できない場合

- **接続を解除できませんでした。 · Not found**は、現在のユーザーの一覧にその権限がないことを示します。すでに削除されたか、画面が古い可能性があります。別の行を操作する前に再読み込みしてください。
- **Could not disconnect right now. Try again in a moment.**は、権限の一覧取得またはプロバイダーでの解除ができなかった場合に表示されます。再試行が成功して行が消えるまでは、権限が有効なものとして扱ってください。
- **Connected apps could not be loaded. Try again in a moment.**は、dosyaが一覧を取得できなかったことを示します。この場合、接続がないことを示す文は表示されません。
- **AIアプリは接続されていません。**は、一覧の取得に成功し、権限が0件だった場合にのみ表示されます。次回の接続に使うMCPアドレスも表示されます。
- 解除成功の通知直後に元のクライアントが読み取れる場合は、60秒を超えるまで待って新たに読み取りを試してください。それ以降もアクセスできる場合は、別の接続行、別のAPIキー、キャッシュ済みファイル、別のdosyaアカウントを確認してください。

## 関連ガイド

- [AIアプリを接続する](/integrations/ai-app-connect)
- [セッションを確認する](/account/sessions)
