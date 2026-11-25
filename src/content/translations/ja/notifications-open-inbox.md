---
{
  "articleId": "hc-notifications-open-inbox",
  "locale": "ja",
  "revision": 3,
  "title": "dosyaの通知の受信トレイを開く",
  "summary": "通知ベルと受信トレイ全体を使い、未読や通知がない状態の表示を確認します。引き続き必要なアカウントのアクティビティは、受信トレイから消さないようにします。",
  "category": "account",
  "articleSlug": "notifications-open-inbox",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/notifications/notification-bell.tsx、apps/web/src/components/notifications/notification-card.tsx、apps/web/src/stores/notifications.ts、apps/web/src/pages/notifications.tsx、apps/api/src/lib/notifications/query.tsを確認し、検証しました。読み取り専用の調査であり、本番環境の受信トレイで通知を開く、読む、消す操作は行っていません。",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "通知の受信トレイを開く",
    "通知の受信トレイ",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "be9cab11ecae0c927f61f951e2d68b6fe9c445d91470a5bedf2c34e53db4cdb4"
}
---
ベルのポップオーバーにはアカウントの最近の通知が表示されます。**すべて表示**を選ぶとページ分割された受信トレイ全体が開きます。どちらも現在選択中のワークスペースに絞らず、サインイン中のアカウントの対象となるアクティビティをまとめて表示します。

<figure class="help-screenshot"><a href="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp" alt="通知ベルから最近の通知のポップオーバーを開き、新しい順の受信トレイ全体に進む経路。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>まずベルから最近のアクティビティを確認し、アカウントの履歴をページごとに見る場合は「すべて表示」を使います。<a href="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## ベルに表示される内容

ボタンには**通知**というラベルが付いています。バッジには未読の合計が表示され、表示上の上限は**99+**です。開くと、端末の現地時間で日付が変わる時刻を基準に最近の項目が**今日**と**それ以前**に分けて表示されます。

ポップオーバーには**すべて既読にする**、**すべて表示**、**設定**があります。**すべて既読にする**を使うと、画面上のバッジがすぐに消え、画面に読み込まれていない古いページを含む現在のアカウントのすべての通知が既読として記録されます。未読に戻す操作はありません。**設定**を選択すると`/profile/notifications`が開きます。

移動先のあるカードを選択すると、その項目が既読になり、保存されているパスに移動します。カードの**閉じる**ボタンまたはカード内の通知を消す操作では、項目が受信トレイから消え、元に戻す操作はありません。重要なセキュリティ、請求、共有に関するアクティビティを消す前に、タイトル、本文、操作した人、移動先を確認してください。

## 手順

1. プロフィール画像のメニューでアカウントを確認し、アクセシビリティラベルが**通知**のベルを選択してください。
2. ポップオーバーに**読み込み中…**と表示されている間は待ってください。対象の項目がない場合は**すべての通知を確認済みです。**に変わります。
3. 未読を示す点、**たった今**、**5m**、**2h**、**3d**などの経過時間、日付による区分を確認してください。
4. **すべて表示**を選択して`/notifications`を開いてください。
5. 最新のページが読み込まれるまで待ってください。全画面で結果が空の場合は**まだ何もありません。**と表示されます。
6. 移動先を開いて既読にしたい場合にのみ、通知を選択してください。
7. 表示対象の古い項目が残っている場合は、項目のあるページの下で**さらに読み込む**を使ってください。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="受信トレイが目的のサインイン済みdosyaユーザーのものか確認するためのアカウントプロフィール画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>受信トレイはユーザーごとに分かれています。通知が表示されない予想外の状態は、別のアカウントを使用中であることが原因の場合もあります。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## アクティビティが表示されない場合

**プロフィール → 通知**を確認し、**アプリ内**が有効になっていることを確認してください。受信トレイの取得では、消した記録、期限切れの個人宛て通知、グループ設定でミュートした一斉通知は表示されません。概要や一覧を一時的に取得できなかった場合、クライアントは以前の状態を保持します。設定を変更する前に接続し直し、ベルを再度開いてください。

どちらの受信トレイも、開いただけですべての項目が既読になることはありません。状態が変わるのは、カードからの移動、**すべて既読にする**、または明示的な操作を行った場合だけです。

## 操作後の状態

ベルには現在の未読数と対象となる最近のアクティビティが表示されます。**すべて表示**を選択すると、日付の見出しとページ送りがある、新しい順のアカウント履歴が開きます。該当する操作を行うまで、既読の状態や通知の表示・非表示は変わりません。

## 関連ガイド

- [dosyaの古い通知を読み込む](/account/notifications-load-older)
- [通知を受け取るイベントグループを選ぶ](/account/notifications-event-groups)
- [通知の問題を解決する](/troubleshooting/notifications)
