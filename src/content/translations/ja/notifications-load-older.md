---
{
  "articleId": "hc-notifications-load-older",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaの過去の通知を読み込む",
  "summary": "カーソルを使って次の30件を追加し、Load moreが消える条件と、過去のアカウント通知が受信トレイに表示されない場合の対処を確認します。",
  "category": "account",
  "articleSlug": "notifications-load-older",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/notifications.tsx、apps/web/src/api/notifications.ts、apps/web/src/lib/notifications.ts、apps/api/src/pages/api/notifications/index.ts、apps/api/src/lib/notifications/query.tsとローカルで照合しました。ページ送りの確認では本番APIを呼び出さず、ユーザーの通知を既読にしたり消去したりしていません。",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "通知 過去 読み込み",
    "通知の受信トレイ",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "c1beea49de8a79e2da3651744321b4bd11417ecbe60cb2b8276c646761d89a7d"
}
---
通知一覧ページは一度に30件を取得します。**さらに読み込む**は現在のページの最後のタイムスタンプより厳密に前に作成された項目をリクエストし、個人通知と一斉通知を新しい順にまとめ、返されたページを表示中の一覧に追加します。

<figure class="help-screenshot"><a href="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp" alt="最後に表示された通知から読み込み中を経て、過去のページが追加されるまでのページ送りの流れ。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>過去のページのリクエスト中は、現在の一覧を表示したままサーバーのカーソルをたどります。<a href="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

正しいアカウントにサインインして`/notifications`を開いてください。一覧には、そのアカウントが受け取れる通知がワークスペースをまたいで表示されます。アクティブなワークスペースを変更しても、別の履歴は作成されません。このアカウントページはプランやワークスペースの権限に左右されません。

サーバーは消去済みの項目、期限切れの個人通知、**アプリ内**の配信設定で非表示になった項目を除外します。一斉通知にも、該当するイベントグループのミュート設定が適用されます。これらの条件により、表示できる履歴が予想より短くなる場合があります。

## 手順

1. **通知**と表示されたベルを選択し、**すべて表示**を選びます。
2. 最初のページの読み込みが終わるまで待ちます。対象の項目は新しい順に、ブラウザのローカル時刻の深夜を基準とした**今日**と**それ以前**に表示されます。
3. 現在の一覧の下までスクロールし、**さらに読み込む**を選択します。
4. リクエスト中はボタンが**読み込み中…**と表示され、操作できないことを確認します。
5. 過去の項目が既存の項目の下に追加されるまで待ちます。
6. ボタンが消えるまで繰り返します。サーバーが次のカーソルを返さなくなると、ボタンは消えます。

ウェブクライアントにはページごとの件数の選択欄がありません。APIでは最大50件を指定できますが、この画面では常に標準の30件をリクエストします。次のページの読み込みは参照のみで、項目を既読にしたり消去したりしません。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="過去の受信トレイ履歴がどのアカウントに属するかを確認するための、サインイン中のdosyaアカウント。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>通知履歴は認証済みユーザーに紐づきます。見つからない項目が別のアカウントにあると思われる場合は、アカウントを確認してください。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 次のページが表示されない場合

**さらに読み込む**が表示されない場合、現在の結果に次のカーソルはありません。過去の項目があるはずの場合は、消去済みまたは期限切れになっていないか、**アプリ内**でブロックされていないか、グループがミュートされていないかを確認してください。接続の失敗後にボタンが元に戻っても項目が追加されない場合は、ネットワークを復旧して再度選択してください。現在のページは表示されたままです。再読み込みすると、最新の30件からやり直します。

カーソルはタイムスタンプを基準に比較し、最後に返された項目より厳密に古い記録を取得します。特定できる通知がページ送りで繰り返し抜けたり重複したりする場合は、サポートに連絡する前に表示時刻とタイトルを記録してください。

## 確認できる結果

選択が成功するたびに、現在の通知の下に過去のページが時系列順に追加されます。既読状態は変わりません。対象となる最も古い結果の後には**さらに読み込む**は表示されません。

## 関連ガイド

- [dosyaの通知受信トレイを開く](/account/notifications-open-inbox)
- [通知設定を変更する](/account/notification-preferences)
- [通知の問題を解決する](/troubleshooting/notifications)
