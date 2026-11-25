---
{
  "articleId": "hc-notifications-fix-reverting-preferences",
  "locale": "ja",
  "revision": 1,
  "title": "通知設定が元に戻る問題を解決する",
  "summary": "先行表示される保存状態、セッションとネットワークのエラー、端末の登録、サーバーで確認された値を調べ、元に戻る通知スイッチを修正します。",
  "category": "account",
  "articleSlug": "notifications-fix-reverting-preferences",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/notification-settings.tsx、apps/mobile/src/notifications/api.ts、apps/web/src/pages/profile/notifications.tsx、apps/api/src/pages/api/me/notifications.tsと設定エンドポイントのテストを使ってローカルで検証しました。本番環境のスイッチは変更していません。",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "通知設定 元に戻る 修正",
    "通知配信の診断",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "31f5c7f74720598140b479bad7b4c691ee2877edb087f15c8e10c947748a756a"
}
---
通知スイッチはすぐに切り替わり、その後dosyaが1つのキーをサーバーに保存します。リクエストが失敗すると、クライアントは保存されなかった変更を以前の値に戻します。

<figure class="help-screenshot"><a href="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp" alt="先行表示されたスイッチから保存失敗時のロールバック、サーバーからの再取得までの通知設定の復旧手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>1項目を変更したら再読み込みし、保存された設定と一時的な表示を区別します。<a href="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. アカウントのメールアドレスを確認し、安定した接続で通知設定を開きます。
2. グループまたは配信方法を1つだけ変更します。モバイルでは変更が先行表示され、ウェブでもPUTの応答前にスイッチが切り替わります。
3. モバイルでは**保存できませんでした。もう一度お試しください。**、ウェブではサーバーエラーを伴う**Couldn’t save**の通知が表示されないか確認します。
4. エラーが表示されなければ、設定画面を離れて開き直し、`/api/me/notifications`からGETで再取得します。
5. プッシュ通知では端末の許可も確認します。モバイルでは端末を登録する前にサーバーに配信方法が保存されます。OSで許可を拒否しても正常に応答が返り、設定の通知が表示され、クエリが再取得されます。保存済みのアカウント値は元に戻らず、先行表示も明示的には削除されません。
6. 認証済みセッションまたはネットワークを復旧してから再試行します。1件の書き込み失敗を調べている間は、複数の値を素早く切り替えないでください。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="先行表示された変更を保存できなかった後、通知設定を開き直すためのdosyaプロフィール画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>アカウント設定を再取得すると、サーバーに保存されたスイッチの状態を確認できます。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

エンドポイントは部分的なマップを受け付け、認識された配信方法、14個のグループキー、または対応する`type:`の個別設定のみを保存します。APIキーではこれらのアカウント設定を変更できません。このルートにはセッション認証が必要です。別の開いているセッションでの編集を上書きしないよう、クライアントはリクエストごとに変更したキーを1つだけ送信します。

## 確認できる結果

画面を開き直すと、サーバーで確認された意図どおりの値が表示されます。プッシュ通知では、OSの許可と端末の登録もアカウントの配信設定と一致します。

## トラブルシューティング

**値がすぐに元に戻る場合** 保存リクエストが失敗し、先行表示された画面が元に戻りました。必要に応じて再認証し、再接続して、1項目の変更をやり直してください。

**許可を拒否した後もプッシュ通知が有効と表示される場合** 端末の設定で通知を許可し、プッシュ通知をオフにしてからオンにしてください。配信設定の保存と端末への登録は別の操作です。

**別の端末で設定が変更された場合** 両方のセッションを再読み込みしてください。部分的な書き込みにより、古い画面から古い設定マップ全体が意図的に送信されることはありませんが、同じキーには最後に保存された値が適用されます。

## 関連ガイド

- [ロールバック後に設定の仕組みを確認する](/account/notification-preferences)
- [設定の保存後に配信をテストする](/troubleshooting/notifications)
