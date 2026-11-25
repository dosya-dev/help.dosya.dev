---
{
  "articleId": "hc-notifications-always-on",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaの常時送信される通知",
  "summary": "必須通知の種類と、必須通知に適用されないグループや配信チャンネルのスイッチを確認し、必須メールが届く理由を理解します。",
  "category": "account",
  "articleSlug": "notifications-always-on",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/api/src/lib/notifications/logic.ts、apps/api/src/lib/notifications/group-info.ts、apps/api/src/lib/notifications/catalog.ts、apps/api/src/lib/notifications/prefs.ts、apps/mobile/app/notification-settings.tsxと通知ロジックのテストを使用してローカルで確認しました。本番環境の設定は変更していません。",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "通知 常時送信",
    "通知の配信設定",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "96f5f29d01ed8af2699ecef4816e287318df2b3f818d6d8981b193f29acf340c"
}
---
dosyaでは、アカウント、セキュリティ、請求、モデレーションに関する重要な情報を送信した証拠を残す必要があるため、通知カタログの一部の項目は必須です。設定APIは、これらの項目を含むグループを識別します。

<figure class="help-screenshot"><a href="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp" alt="必須の通知のみのグループと一部が必須のグループ、および各配信チャンネルの動作を確認する通知設定の手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>常時送信に関する注記には、必須メールを含め、グループのミュートを適用せずに送信できるメッセージが示されます。<a href="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp">スクリーンショットをフルサイズで開く</a>。</figcaption></figure>

## 手順

1. モバイルでは**設定 → 通知**、ウェブでは**プロフィール → 通知**を開いてください。
2. 各グループの注記を確認してください。必須項目のみのグループにはスイッチの代わりに**常に有効**が表示されます。必須項目と任意項目が混在するグループには**Some messages in this group are always sent and cannot be switched off.**と表示されます。
3. 任意のグループや配信チャンネルをそれぞれ調整してください。必須項目にはグループのスイッチが適用されません。
4. 必須メールを受け取れるよう、アカウントに有効なメールアドレスを登録しておいてください。必須メールにはメール配信のスイッチが適用されません。パスワードの変更、支払いの失敗、アカウント削除の予定、コンテンツの削除などが対象です。
5. プッシュとアプリ内配信では、必須項目にも配信チャンネルのスイッチが適用されます。これらをオフにすると各配信チャンネルへの通知が止まる場合がありますが、必須メールは引き続き配信可能です。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="通知設定と必須メッセージの操作に関するdosyaアカウントのプロフィール画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>常時送信の状態は、サインイン中のアカウントのサーバーカタログに基づきます。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットをフルサイズで開く</a>。</figcaption></figure>

「常時送信」のルールは通知の種類に適用され、名前の付いたグループ内のすべてのメッセージに適用されるわけではありません。チーム、共有、連携のグループには必須項目と任意項目が混在する場合があるため、グループを無効にしても必須項目だけが届くことがあります。サーバーはこの情報を動的に返し、クライアントは固定リストを持ちません。

## 期待される結果

設定では、すべて必須、一部必須、任意のグループが正しく区別されます。任意の通知は選択したグループと配信チャンネルの設定に従いますが、必須メールはメールの全体スイッチに関係なく届く場合があります。

## トラブルシューティング

**ミュートしたグループからメッセージが届いた。** 件名とグループの注記を確認してください。グループの設定を意図的に適用しない必須の通知である可能性があります。

**必須のプッシュ通知が届かなかった。** 必須の通知でも、プッシュがオフの場合、OSで許可されていない場合、端末が登録されていない場合は届きません。受信トレイやメールを確認し、端末の登録を別途修復してください。

**グループの横にスイッチがない。** **常に有効**はすべて必須のグループに表示される状態で、読み込みの問題ではありません。

## 関連ガイド

- [必須通知以外の任意のトピックを設定する](/account/notification-preferences)
- [セキュリティ通知を確認する](/account/security-notifications)
