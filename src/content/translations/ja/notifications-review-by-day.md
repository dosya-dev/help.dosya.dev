---
{
  "articleId": "hc-notifications-review-by-day",
  "locale": "ja",
  "revision": 1,
  "title": "通知を日ごとに確認する",
  "summary": "「今日」「それ以前」の区分、経過時間、未読を示す点、追加読み込みを使い、dosyaの通知をアカウントで受信した順にページごとに確認します。",
  "category": "account",
  "articleSlug": "notifications-review-by-day",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/notifications.tsx、apps/web/src/lib/notifications.ts、apps/api/src/pages/api/notifications/index.tsのコードをローカルで確認しました。本番環境の受信トレイのデータは確認していません。",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "通知を日ごとに確認",
    "通知の受信トレイ",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "0e6d1bd98f6b6df0e0b31e501a99f11aba2b49c1f8a828b91bba58666a42982b"
}
---
通知の受信トレイには個人宛ての通知と有効な一斉通知がまとめられ、新しい順に表示されます。最初のリクエストでは30件を取得します。サービスが受け付けるのは1ページあたり最大50件で、Webクライアントは**さらに読み込む**を使って次の30件を取得します。

<figure class="help-screenshot"><a href="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp" alt="ベルメニュー、今日とそれ以前のグループ、未読を示す点、通知を消す操作、追加読み込みによるページ送りを示す通知の受信トレイの手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>通知の作成時刻による区分と配信時刻の違いを確認し、30件ずつ追加読み込みして古い通知をたどります。<a href="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. ベルを開き、**通知**の全体表示を選択してください。
2. まず**今日**を確認してください。境界はブラウザの現地タイムゾーンの日付が変わる時刻です。デバイスの時計やタイムゾーンが変わると、通知の区分が変わる場合があります。
3. 現在読み込まれている、それより古い項目はすべて**それ以前**で確認してください。画面には「昨日」や日付別の区分は作成されません。
4. 小さく表示される時刻は経過時間です。**たった今**のほか、8mのような分、3hのような時間、2dのような整数の日数で表示されます。
5. 未読の項目には緑色の点が表示されます。移動先のある項目を開くと既読になり、そのパスに移動します。**閉じる**は項目を受信トレイから非表示にします。通知を消す操作は既読にする操作とは異なります。
6. さらに古い履歴が必要な場合は、ボタンが消えるまで**さらに読み込む**を選択してください。期限切れの通知、消した通知、**アプリ内**チャンネルをオフにしたため非表示になった通知は返されません。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="確認中の通知履歴がどのサインイン済みアカウントに属するかを確かめるためのdosyaアカウント識別画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>「今日」と「それ以前」の通知を比較する前に、プロフィールで使用中のアカウントを確認します。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

2つの日付の見出しは通知が作成された時刻を示しており、メールが届いた時刻やプッシュ通知が表示された時刻ではありません。配信方法はそれぞれ独立しており、完了時刻が異なる場合があります。

## 操作後の状態

読み込まれた通知は**今日**または**それ以前**の下に、作成時刻の新しい順で表示されます。次のページは日付の区分を変えずに既存の一覧の下に追加され、サーバーが次のカーソルを返さなくなると**さらに読み込む**が消えます。受信トレイに表示対象の通知がない場合は**まだ何もありません。**と表示されます。

## 関連ガイド

- [通知の設定を変更する](/account/notification-preferences)
- [通知の問題を解決する](/troubleshooting/notifications)
