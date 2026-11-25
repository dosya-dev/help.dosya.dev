---
{
  "articleId": "hc-mobile-notification-action",
  "locale": "ja",
  "revision": 1,
  "title": "モバイル通知から項目を開く",
  "summary": "モバイル通知の操作を使い、モバイルで開けるWebの移動先や、操作できない場合の対処法を確認します。",
  "category": "account",
  "articleSlug": "mobile-notification-action",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/notifications.tsx、apps/mobile/src/notifications/actionPath.ts、apps/mobile/src/notifications/inbox.ts、apps/mobile/src/notifications/remote.tsと操作経路のテストを使ってローカルのコードを確認しました。本番環境で通知の操作は実行していません。",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "モバイル通知の操作",
    "モバイルのアクティビティと通知",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "150f0fb7094998f5dc14414f5e5ec7ce94b768cfa21413fbb624cac15720955c"
}
---
モバイル通知には、カタログで定義された操作が最大2件表示されます。dosyaは、操作の処理と移動先がモバイルで安全に実装されている場合にのみ、その操作を表示します。

<figure class="help-screenshot"><a href="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp" alt="対応する画面への移動、既読状態、通知を閉じる操作、受信トレイへの切り替えを示すモバイル通知の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>モバイルの経路が実装された操作のみが表示されます。<a href="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. ワークスペースのヘッダーにあるベルを開き、通知を探してください。ヘッダーには現在のワークスペースも表示されますが、受信トレイはサインイン中のアカウントに属します。
2. 操作する前に、タイトル、本文、実行者、相対時刻を確認してください。現在の操作は画面への移動または通知を閉じることに対応しています。ファイルの直接変更、リンクの延長、セッションの取り消しは行いません。
3. 表示された操作を選択してください。移動する操作では通知が既読になり、対応するモバイルの画面が開きます。閉じる操作では、このアカウントの受信トレイから行が削除されます。
4. リンク先の対象を変更する前に、移動先とワークスペースのメンバーシップを確認してください。

モバイルでは単一の`/files/:id`項目、ファイル、共有、チーム、ワークスペース、プロフィール、通知、Vaultのルートに対応する画面を開けます。任意のWeb専用ページ、HTTPSの移動先、Vault内のネストされたスペース、一致しない経路は開けません。未対応の移動操作は、空の画面を開く代わりに非表示になります。

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="ネイティブクライアントで実装された受信トレイの操作に関するdosyaモバイルの対応状況。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>未対応のWeb操作はモバイルの通知行には表示されません。<a href="/screenshots/mobile-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

通知行自体をタップしても既読になります。リンクに対応するモバイルの経路がない場合は、画面は移動せず受信トレイに留まります。OSのプッシュ通知をタップしたときに移動先が未対応または存在しない場合は**通知**が開くため、メッセージを読むことができます。

## 期待される結果

対応する操作では該当するモバイル画面が1回開き、未読を示す点が消えます。通知を閉じると通知の記録だけが表示から消えます。イベントは取り消されず、ファイル、リンク、リクエスト、メンバーシップも削除されません。

## トラブルシューティング

**操作ボタンが表示されない。** サーバーの経路に対応するモバイル画面がない可能性があります。Web専用の請求、メンテナンス、詳細設定を開くにはWebアプリを使ってください。

**対象を開けない。** アクセス権がなくなった後も通知が残ることがあります。ファイルがゴミ箱に移動された、共有が取り消された、またはワークスペースのメンバーシップが変更された可能性があります。行を繰り返し押す前に、アカウントと対象の権限を確認してください。

**プッシュ通知から受信トレイだけが開いた。** 未対応の`link_path`値に対する仕様上の動作です。通知を読み、モバイルの経路がない場合は該当するWebまたはデスクトップの画面を使ってください。

## 関連ガイド

- [モバイル通知の操作先へのアクセスを確認する](/account/mobile-permissions)
- [通知の操作やアラートを修復する](/troubleshooting/notifications)
