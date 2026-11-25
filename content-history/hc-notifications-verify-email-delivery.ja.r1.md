---
{
  "articleId": "hc-notifications-verify-email-delivery",
  "locale": "ja",
  "revision": 1,
  "title": "メール通知の配信を確認する",
  "summary": "dosyaのメールチャンネル、イベントルール、受信先、必須通知を確認し、通知の無効化と配信失敗やプロバイダーの遅延を切り分けます。",
  "category": "account",
  "articleSlug": "notifications-verify-email-delivery",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/profile/notifications.tsx、apps/api/src/lib/notifications/notify.ts、apps/api/src/lib/email/notification-template.tsと照合し、コードをローカルで確認しました。本番環境のメールは送信していません。",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "通知 メール配信 確認",
    "通知の配信診断",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "383f2f94a1ed2a1722643bf1d61edab4f6893594bf3c3998dec5fb9cb0808ceb"
}
---
dosyaには**Send test email**の操作はありません。イベントのカタログ項目にメールが含まれ、アカウントでそのチャンネルが許可されている場合にのみメールが送信されます。一部のセキュリティおよびアカウント通知は必須です。**メール**チャンネルまたはそのグループがオフでもメールで送信され、フッターには配信を停止できない旨が記載されます。

<figure class="help-screenshot"><a href="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp" alt="メールチャンネルとイベントグループのスイッチからdosyaの受信トレイと受信者のメール検索までのメール配信確認。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>メールの確認では、配信チャンネルとグループの対象条件を、安全なイベント、そのアプリ内の行、現在のアカウントの受信トレイと照合します。<a href="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **プロフィール → 通知 → 配信チャンネル**を開き、通常のメール用に**メール**がオンになっていることを確認してください。
2. チャンネルのスイッチの下でイベントのグループを探し、オンにしてください。入れ子のオプションは親グループが有効な間だけ有効です。**常に有効**と表示されたグループは無効にできません。一部の必須イベントを含むグループには注記が表示されます。
3. 文書に記載されたチャンネルにメールを含む安全なイベントを1つ発生させてください。ブラウザプッシュのみ、またはアプリ内のみのイベントをメールのテストに使わないでください。
4. **プロフィール → 基本情報**に表示されたアドレスの受信トレイを確認し、迷惑メール、プロモーション、隔離領域、組織のメールルールも調べてください。カタログのメールにはイベント固有の件名とdosyaの通知レイアウトが使われます。
5. dosyaのアプリ内通知とメールを比較してください。各配信手段は独立して試行されるため、メールプロバイダーがメッセージを拒否または遅延させても受信トレイに行が存在する場合があります。
6. 必須のセキュリティ通知がdosyaには表示されるのにメールに届かない場合は、サポートに連絡する前にイベントの時刻、アカウントのアドレス、通知のタイトルを記録してください。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="有効な通知メールの受信先となるアカウントのメールアドレスを表示したdosyaの本人確認ページ。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>イベントの件名を受信トレイ、迷惑メール、隔離領域、組織のメールルールで探す際は、本人確認欄に表示されたメールアドレスを使ってください。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

スイッチの変更は直ちに保存されます。保存できなかった場合は元の位置に戻り、**Couldn't save**とともにサーバーエラーまたは**チャンネルの設定を保存できませんでした。**が表示されます。

## 想定される結果

メールに対応したイベントは、通常のチャンネルとグループがオンの場合、現在のアカウントのメールアドレスに届きます。必須のセキュリティおよびアカウントのメールはこれらの設定に関係なく届く場合があり、配信停止リンクはありません。dosyaは受信者に配信確認を表示しないため、受信トレイの比較とメールプロバイダーでの検索が実用的な確認方法です。

## 関連ガイド

- [通知設定を変更する](/account/notification-preferences)
- [通知のトラブルシューティング](/troubleshooting/notifications)
