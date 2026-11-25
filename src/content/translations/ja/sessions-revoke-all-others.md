---
{
  "articleId": "hc-sessions-revoke-all-others",
  "locale": "ja",
  "revision": 1,
  "title": "現在以外のすべてのアクティブなセッションを無効にする",
  "summary": "現在のdosya認証情報を維持し、他のすべてのブラウザ、モバイル、リンク済みデバイスのセッションを無効にしてから、一覧とアクセスを確認します。",
  "category": "account",
  "articleSlug": "sessions-revoke-all-others",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/profile/sessions.tsx、apps/api/src/pages/api/me/sessions/index.ts、apps/api/src/lib/notifications/catalog.tsのコードをローカルで検証しました。本番環境でのセッションの動作は試していません。限定的なコード修正を2026-10-23にapps/api/src/pages/api/me/sessions/index.ts、apps/api/src/pages/api/me/sessions/[id].ts、apps/api/src/pages/api/me/password.ts、apps/api/src/lib/auth/credential-revocation.ts、apps/api/src/lib/kv-cache.tsに照らして確認しました。一括無効化の説明に、呼び出し元にリンクされた認証情報の維持とキャッシュの伝播に関する条件を加えました。既存の全記事のレビュー日とキャプチャーは元の範囲のままです。本番アカウントでの操作は行っていません。",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "他のすべてのセッションを無効化",
    "アクティブなセッションの管理詳細",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "4850c04d558014106f4519ae2554543e6b7ff95dcfa10dac942c37d8ac834089"
}
---
**他のすべてのセッションを無効化**は、呼び出し元の認証情報と同じデバイスに直接リンクされた認証情報を維持し、他のアクティブなブラウザセッションとモバイル認証情報を無効にします。読み込まれた一覧に複数行ある場合にのみボタンが表示されます。

<figure class="help-screenshot"><a href="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp" alt="Active sessions、他のセッションを無効にする操作、意図したセッションが1件残った状態、更新後の確認を示す4段階のセッション図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>図はActive sessionsを開き、一括操作の内容を読んで確定し、意図したセッションが残っていることを確認して画面を開き直す流れを示しています。<a href="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 維持するデバイスから**プロフィール → セッション**を開き、緑色の**現在のセッション**バッジを確認してください。
2. 他の行が何件あるか確認してください。呼び出し元だけが残っている場合、一括無効化ボタンは表示されません。
3. **他のすべてのセッションを無効化**を選択してください。リクエストの処理中は操作が無効になります。
4. 成功したら、**セッションを無効化しました**と**他のすべての場所からサインアウトしました。**を確認してください。ページの一覧が再読み込みされます。
5. **無効化できませんでした。**が表示された場合はサーバーのメッセージを控えてください。代替メッセージは**他のセッションを無効化できませんでした。**です。有効なCookieまたはBearerトークンがない呼び出し元には**No active session**が表示されます。
6. 意図した現在のデバイスとリンクされた拡張機能が引き続き使えることを確認してください。他のセッションのCookieが削除され、モバイルトークンが無効になった後、キャッシュの無効化が始まります。別のワーカーアイソレートやエッジキャッシュには一時的に認可が残ることがあります。無効化が行き渡った後、管理下にある無効化対象のデバイスから新たに認証済みリクエストを送り、拒否されることを確認してください。

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Revoke all other sessions、2行のUnknown deviceブラウザ項目、2行目のCurrentを示すActive sessionsページ。" width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>スクリーンショットでは、2件のブラウザ認証情報の上に一括無効化ボタンがあり、下の項目にCurrentが付いています。<a href="/screenshots/sessions-review-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

この操作でクラウド上のファイル、ワークスペースのコンテンツ、ダウンロード済みのコピーは削除されません。これらの認証情報の無効化は取り消せません。削除された各デバイスでは再度サインインする必要があります。

## 期待される結果

現在のブラウザまたはモバイルアプリと、それに直接リンクされたローカル認証情報は引き続き使えます。キャッシュの無効化が行き渡ると、他のデバイスからの認証済みアクセスはできなくなります。dosyaは必須のセキュリティ通知**All sessions were signed out**を送信します。その件数にはブラウザセッションとモバイルトークンが含まれます。

## 関連ガイド

- [アクティブなセッションを確認する](/account/sessions)
- [他のセッションを無効にする](/account/revoke-other-sessions)
