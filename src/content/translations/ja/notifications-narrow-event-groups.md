---
{
  "articleId": "hc-notifications-narrow-event-groups",
  "locale": "ja",
  "revision": 1,
  "title": "任意の通知イベントグループを絞る",
  "summary": "14種類の通知グループと個別に有効にする2種類のファイル通知を絞り、必須通知と配信方法ごとの初期設定を確認します。",
  "category": "account",
  "articleSlug": "notifications-narrow-event-groups",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/api/src/lib/notifications/groups.ts、apps/api/src/lib/notifications/group-info.ts、apps/api/src/lib/notifications/prefs.ts、apps/mobile/app/notification-settings.tsxとグループ設定のテストを使ってローカルでコードを確認しました。本番環境の設定は変更していません。",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "通知 イベントグループ 絞る",
    "通知配信の診断",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "94634b7e5f161ee4a9608607819a090fa57ef1d6ab8c18984c29b7a5cf2f90dc"
}
---
dosyaはサーバーから**14**種類のイベントグループを提供し、モバイル、ウェブ、デスクトップで同じ選択肢を表示します。グループはSecurity and sign-in、Account、Team and permissions、Billing and storage、File activity、Share links、File requests、Comments、Sync and backup、Imports and transfers、Integrations and API、Support and legal、Product updates、Systemです。

<figure class="help-screenshot"><a href="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp" alt="サーバーで定義された14のトピック、必須通知の例外、File activity配下の2つの個別設定を示す通知グループの手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>親グループで配下の任意項目をミュートできます。必須のカタログ項目は引き続き明示されます。<a href="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 通知設定を開き、**通知の種類**までスクロールします。
2. 不要な任意の通知を含む大きなグループをオフにします。グループを無効にすると、配下の任意スイッチがまとめてミュートされます。
3. **File activity**に**Uploads to your workspace**と**Daily activity summary**が表示されていれば、必要に応じて設定します。どちらも初期状態ではオフで、それぞれ有効にする必要があります。
4. グループの通知がすべて停止したと判断する前に、常時オンの注記があれば確認します。必須項目にはグループのスイッチが適用されません。
5. 設定を開き直してサーバーの有効な値を確認し、変更したグループに属するイベントを1つテストします。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="サーバーで定義されたイベントグループと個別に有効にするファイル通知が表示されるdosyaのプロフィール通知画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>任意のトピックをミュートする前に、グループの説明と必須通知の注記を確認してください。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**Uploads to your workspace**は、他の人がファイルを追加すると、フォルダーごとに1時間につき1件の概要にまとめます。**Daily activity summary**は、前日の名前変更と移動の件数を毎朝まとめます。File activityをオフにすると、配下のスイッチがオンでもこれらの通知は停止します。グループを再びオンにしても、自動的に個別設定が有効になることはありません。

通常の通知では、保存されたグループ設定が配信方法ごとの初期設定に優先します。許可されたイベントをアプリ内、メール、プッシュのどの方法で配信するかは、各配信方法の全体スイッチで決まります。必須メールは前述のとおり例外です。

## 確認できる結果

ミュートしたグループでは任意のイベントだけが停止します。他のグループの値は維持され、配下のファイル通知の個別設定は実際の状態を示し、必須通知はサーバーから提供される注記で示されます。

## トラブルシューティング

**配下のスイッチを操作できない場合** 親グループがオフです。個別のオプションを変更する前にグループをオンにしてください。

**File activityを有効にしてもアップロードの通知が届かない場合** **Uploads to your workspace**自体をオンにしてください。グループがオンでも、この種類が初期状態でオフであることは変わりません。

**必須通知が届いた場合** 必須のカタログ項目では想定どおりの動作です。グループの注記と配信方法のガイドで、無効にできる配信方法を確認してください。

## 関連ガイド

- [通知トピックを個別に調整する](/account/notification-preferences)
- [ミュートしたグループの配信を確認する](/troubleshooting/notifications)
