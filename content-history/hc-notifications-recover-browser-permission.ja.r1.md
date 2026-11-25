---
{
  "articleId": "hc-notifications-recover-browser-permission",
  "locale": "ja",
  "revision": 1,
  "title": "拒否後にブラウザのプッシュ通知を復旧する",
  "summary": "サイトの権限を変更し、ブラウザを再登録して、両方の配信スイッチを安全に確認することで、拒否後にdosyaのブラウザプッシュ通知を復旧します。",
  "category": "account",
  "articleSlug": "notifications-recover-browser-permission",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/lib/web-push.ts、apps/web/src/pages/profile/notifications.tsx、apps/api/src/pages/api/notifications/push/subscribe.tsのコードをローカルで確認しました。本番環境での配信は試していません。",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "通知 ブラウザ権限 復旧",
    "通知配信の診断",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "eb67d7cbed329742ea875b1d6c88b65edf359a9bf5542d1c1b1ab44732f7bc26"
}
---
ブラウザのプッシュ通知には、サービスワーカーとPushManagerへのブラウザの対応、dosyaサイトへの許可、dosyaの**ブラウザのプッシュ通知**配信チャンネルの3つが同時に必要です。以前に拒否していると、dosyaが登録情報を作成する前に権限の要求がブロックされます。

<figure class="help-screenshot"><a href="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp" alt="app.dosya.devの通知権限を許可に変更し、ブラウザの通知が有効になったことを確認するまでの手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>復旧の手順では、サイトごとの通知のルール、ブラウザのプッシュ通知チャンネル、通知を有効化するボタン、有効化の確認を調べます。<a href="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. ブラウザでapp.dosya.devのサイト設定を開き、**通知**を**Block**から**許可**に変更してください。ブラウザによって表記は異なります。すべてのサイトに適用されるシステム全体の設定ではなく、サイトごとの権限を使ってください。
2. dosyaを再読み込みしてください。**プロフィール → 通知**を開き、**配信チャンネル**の**ブラウザのプッシュ通知**をオンにしたままにしてください。
3. **ブラウザの通知を有効化**を選択してください。登録に成功すると**ブラウザの通知を有効にしました**が表示されます。
4. dosyaに**権限がありません — ブラウザの設定で通知を許可してください。**と表示された場合は、サイトのルールを再確認して再読み込みしてください。**対応していません — このブラウザはWebプッシュを受信できません**は、ブラウザに必要なAPIがないことを意味します。代わりにメールまたはアプリ内の配信を使ってください。
5. 通知カタログがプッシュで送信する、影響のないイベントを発生させてください。テスト中はタブとOSの通知設定を確認できる状態にしておいてください。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="ブラウザのサイト権限を変更した後に通知の画面を開くためのdosyaプロフィールのナビゲーション。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>サインイン中のプロフィールから通知画面を開き、サイトの再読み込み後にブラウザを再登録します。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

dosyaの配信チャンネルのスイッチを変更しても、ブラウザ側の拒否は解消されません。逆に、サイトを許可しても、オフにしたdosyaの配信チャンネルはオンになりません。再度有効にすると、サインイン中のアカウントのブラウザ登録情報が作成または更新されます。すでに別のアカウントが所有するエンドポイントは拒否されます。

## 確認できる結果

サイトの権限が**許可**になり、**ブラウザのプッシュ通知**がオンのままで、**ブラウザの通知を有効化**がエラーなく完了します。その後プッシュ対象のイベントが発生すると、通知がそのブラウザに届く場合があります。プッシュはベストエフォート方式です。OSがバナーを表示しない場合は、dosyaの通知の受信トレイで同じイベントを確認してください。

## 関連ガイド

- [通知の設定を変更する](/account/notification-preferences)
- [通知の問題を解決する](/troubleshooting/notifications)
