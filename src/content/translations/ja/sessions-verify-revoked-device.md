---
{
  "articleId": "hc-sessions-verify-revoked-device",
  "locale": "ja",
  "revision": 1,
  "title": "無効にしたセッションが終了したことを確認する",
  "summary": "無効にしたdosyaのブラウザまたはモバイル認証情報が一覧から消え、キャッシュの無効化が行き渡った後に新たな認証済みリクエストが拒否されることを確認します。",
  "category": "account",
  "articleSlug": "sessions-verify-revoked-device",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/api/src/pages/api/me/sessions/[id].ts、apps/api/src/pages/api/me/sessions/index.ts、apps/api/src/lib/mobile-auth.tsのコードをローカルで検証しました。本番環境でのセッションの動作は試していません。限定的なコード修正を2026-10-23にapps/api/src/pages/api/me/sessions/index.ts、apps/api/src/pages/api/me/sessions/[id].ts、apps/api/src/pages/api/me/password.ts、apps/api/src/lib/auth/credential-revocation.ts、apps/api/src/lib/kv-cache.tsに照らして確認しました。直後の次のリクエストが拒否されると断定せず、キャッシュの伝播を踏まえた無効化の確認に修正しました。既存の全記事のレビュー日とキャプチャーは元の範囲のままです。本番アカウントでの操作は行っていません。",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "無効にしたデバイスのセッションを確認",
    "アクティブなセッションの管理詳細",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "bdfd6ad48d04b87c03cb6b3d06330b9d43b87c23ea0ce7b02eeea9f76f9e3959"
}
---
無効化が成功すると、ブラウザセッションの行が削除されるか、モバイルのトークンファミリーが無効とマークされ、対応する認証キャッシュの無効化が始まります。別の稼働中のワーカーアイソレートやエッジキャッシュには、一時的にキャッシュされた認可が残ることがあります。現在リクエストを送信している認証情報は対象にできません。

<figure class="help-screenshot"><a href="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp" alt="更新したセッション一覧から削除されたデバイス上の認証済みリクエストとサインイン失敗までを示す無効化の確認図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>以前に表示された画面はそのまま見えることがあるため、対象の行がないこととサーバーへのリクエストが拒否されることの両方を確認する必要があります。<a href="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 信頼できるデバイスで、無効化後に**プロフィール → セッション**を再読み込みし、対象の行が表示されなくなったことを確認してください。
2. **他のすべてのセッションを無効化**を使用した場合は、一覧に**現在のセッション**が残っていることを確認してください。呼び出し元にリンクされた拡張機能は同じデバイスを表すため、残ることもあります。
3. 無効にしたデバイスで、非公開のページを更新するか、別の認証が必要な操作を試してください。表示済みの画面はサーバーに接続するまで見えたままになることがあります。画面が見えるだけではアクセスできる証拠にはなりません。
4. キャッシュの無効化が行き渡った後、新しいリクエストでサインインを求められるか、認証が拒否されることを確認してください。無効にしたスマートフォンでは、リンクされたファイル拡張機能の認証情報を含むトークンファミリーが使えなくなります。
5. アプリ内通知またはプッシュ通知の**A session was signed out**を確認してください。保存されたブラウザとOS、経過時間、場所または代わりのIPを使って対象が示されます。この通常の通知はメールでは送信されません。
6. 新たなサインイン後に行が再び表示された場合は、新しい時刻を比較してください。正当にサインインすると新しい認証情報が作成されます。

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="2行のUnknown deviceブラウザ項目、Currentバッジ、Revoke all other sessionsボタンがあるActive sessionsページ。" width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>画像の一覧では、一括無効化の操作の下に、場所、IP、現在のアクティブ状態の詳細が付いた2件のFirefox認証情報が表示されています。<a href="/screenshots/sessions-review-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

キャッシュの無効化が行き渡ると、以後のサーバーへのアクセスは止まりますが、その端末にすでにキャッシュまたはダウンロードされたコンテンツは回収できません。その端末に残ったデータが懸念される場合は、デバイスの遠隔消去を使用してください。

## 期待される結果

更新した一覧に無効化された項目は表示されません。キャッシュの無効化が行き渡ると、古い認証情報では新たな認証済みリクエストを完了できず、再度サインインする必要があります。単一デバイスの通知には、無効化を開始した信頼できるデバイスではなく、終了した認証情報が表示されます。一括無効化では、代わりにデバイスの合計数が通知されます。

## 関連ガイド

- [アクティブなセッションを確認する](/account/sessions)
- [他のセッションを無効にする](/account/revoke-other-sessions)
