---
{
  "articleId": "hc-notifications-enable-browser-push",
  "locale": "ja",
  "revision": 1,
  "title": "ブラウザのプッシュ通知を有効にする",
  "summary": "ブラウザで許可し、安全なウェブプッシュの登録情報を作成してdosyaの配信設定を合わせ、拒否や非対応の状態を安全に診断します。",
  "category": "account",
  "articleSlug": "notifications-enable-browser-push",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/profile/notifications.tsx、apps/web/src/lib/web-push.ts、apps/web/public/sw.js、apps/api/src/pages/api/notifications/push/subscribe.ts、apps/api/src/lib/notifications/push.ts、apps/api/src/lib/notifications/logic.tsを使用して確認しました。ブラウザの許可は要求せず、本番環境のプッシュ登録や配信は作成していません。",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "通知 ブラウザ プッシュ 有効",
    "通知の配信設定",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "10d114bf7b91ece70fa4aee9f0aca4787bc9cea11f977077a8c3d4a3b5616030"
}
---
ブラウザのプッシュ通知には2つの独立した許可が必要です。ブラウザで通知を許可し、dosyaでそのブラウザをサインイン中のアカウントに登録する必要があります。配信にはさらに**ブラウザのプッシュ通知**の全体スイッチ、対象のイベントグループ、プッシュに対応するカタログ項目が必要です。

<figure class="help-screenshot"><a href="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp" alt="機能の対応と許可からdosyaへの登録、イベントの配信までのブラウザプッシュ設定手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>許可だけでは不十分です。登録とdosyaの配信条件も有効である必要があります。<a href="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp">スクリーンショットをフルサイズで開く</a>。</figcaption></figure>

## 要件

サービスワーカーと**PushManager**の両方を利用できるブラウザで、ウェブアプリにサインインしてください。通常のブラウザ動作では、サービスワーカーに安全なコンテキストが必要です。アカウントのプランとワークスペースのロールは登録に影響しません。

ブラウザがすでにdosyaの通知をブロックしている場合、許可を求める画面が再表示されないことがあります。まずブラウザ設定でサイトの権限を変更し、ウェブアプリに戻ってください。

## 手順

1. 通知を受信したいブラウザとアカウントで**Profile → Notifications**を開いてください。
2. **配信チャンネル**で**ブラウザのプッシュ通知**をオンにしてください。このスイッチは配信を制御しますが、ブラウザの登録情報自体は作成しません。
3. **ブラウザの通知を有効化**を選択してください。
4. ブラウザの確認画面で**許可**を選択してください。
5. dosyaがアプリケーションキーを取得し、ユーザーに表示されるプッシュ通知の登録情報を作成して、エンドポイントをアカウントに登録するまで待ってください。
6. 成功を示す通知**ブラウザの通知を有効にしました**を確認してください。
7. 必要なイベントグループを有効にしたまま、プッシュに対応するカタログ項目の影響のないイベントを1件発生させてください。

登録時には、エンドポイント、暗号化鍵、ブラウザのユーザーエージェントの先頭80文字までが端末名として保存されます。同じアカウントに同じエンドポイントを再登録すると、鍵が更新され、以前の取り消しが解除されます。別のアカウントに属するエンドポイントは再割り当てされず、拒否されます。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="ブラウザのプッシュエンドポイントを意図したユーザーに登録するためのdosyaアカウント確認画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>プッシュのエンドポイントはユーザーに紐づくため、意図しないアカウントからは許可する前にサインアウトしてください。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットをフルサイズで開く</a>。</figcaption></figure>

## 許可と配信の問題

- **権限がありません**と「Allow notifications in your browser settings」が表示される場合、許可の結果が`granted`ではなかったことを意味します。
- **対応していません**と「This browser can’t receive web push」が表示される場合、サービスワーカーまたはPushManagerに対応していないことを意味します。
- 公開プッシュキーが設定されていないサーバーは**Push not configured**を返します。必須項目の不足、未対応のエンドポイントホスト、別のアカウントに紐づくエンドポイントによっても登録ができない場合があります。

dosyaはウェブプッシュメッセージを有効期間60秒で送信します。配信はベストエフォートです。アプリを閉じても対応していますが、プッシュサービスやオフラインの端末がこの短い期間内に受信できないことがあります。プッシュプロバイダーから404または410の応答があると、保存された登録情報は自動的に取り消されます。その後、再び有効にすると有効な登録情報が作成または更新されます。

OSの通知を選択すると通知が閉じ、既存のdosyaウィンドウのうち最初のウィンドウにフォーカスしてイベントのパスに移動するか、新しいウィンドウを開きます。パスが指定されていない場合は`/notifications`に移動します。

**ブラウザのプッシュ通知**をオフにすると、対象の通知の配信は停止しますが、ブラウザの許可の取り消しやエンドポイントの登録解除は行われません。サイトの権限を削除するにはブラウザの設定を使用してください。再び許可すれば元に戻せます。

## 期待される結果

ブラウザで通知が許可され、dosyaで登録が確認されます。プッシュに対応したテストイベントによって、このアカウントにOSの通知が届きます。通知を選択すると、保存された移動先、または代替先の通知の受信トレイが開きます。

## 関連ガイド

- [通知設定を変更する](/account/notification-preferences)
- [通知を受け取るイベントグループを選ぶ](/account/notifications-event-groups)
- [セキュリティ通知を確認する](/account/security-notifications)
