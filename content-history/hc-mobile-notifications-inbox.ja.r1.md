---
{
  "articleId": "hc-mobile-notifications-inbox",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルの通知受信トレイを開く",
  "summary": "アカウント全体のモバイル通知受信トレイを確認・管理します。30件ごとのページ、未読状態、通知を閉じる操作、移動先、オフラインからの復旧を扱います。",
  "category": "account",
  "articleSlug": "mobile-notifications-inbox",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/notifications.tsx、apps/mobile/src/notifications/api.ts、apps/mobile/src/notifications/inbox.ts、apps/mobile/src/notifications/NotificationBell.tsx、apps/api/src/pages/api/notifications/index.tsと通知クエリのテストを使ってローカルで確認しました。本番環境の受信トレイのデータは読み取っていません。",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "モバイル通知の受信トレイ",
    "モバイルのアクティビティと通知",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "fa2e5ae6e77cdb4306b835a064390c0f7fd0eba11d507f1e20b19f9bda60979b"
}
---
モバイルの受信トレイには個人向け通知と有効なアカウント向け一斉通知が新しい順に表示されます。受信トレイはアカウント全体に適用され、現在のワークスペースを変更しても行は絞り込まれません。

<figure class="help-screenshot"><a href="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp" alt="未読バッジ、TodayとEarlierのセクション、30件ごとのページ、既読と通知を閉じる操作を示すモバイル受信トレイの手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>受信トレイには現在のアカウントの通知がまとめて新しい順に表示されます。<a href="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. ワークスペース検索の横にあるベルをタップしてください。未読バッジは99件まで正確な数を表示し、それを超えると**99+**と表示します。概要はアプリにフォーカスが戻ると更新され、**30秒間**は最新とみなされます。
2. **通知**で、**今日**と**それ以前**の行を確認してください。端末の現地時刻の真夜中を基準に分類されます。相対時刻はたった今、分、時間、日単位で表示されます。
3. 行をタップすると既読になり、対応する移動先が開きます。色付きの点は未読を示します。
4. 行の閉じるボタンで通知を閉じてください。このアカウントでは通知が非表示になりますが、メッセージに記載された対象は変更されません。
5. 未読の行が残っている場合は、ヘッダーの**すべて既読にする**を選択してください。既読状態が変わりますが、行は受信トレイに残ります。
6. 末尾に向かってスクロールすると、古いページが自動で読み込まれます。モバイルは一度に**30件**を要求します。サーバーは1回の要求を**50件**に制限し、前のページの作成時刻をカーソルとして使います。

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="アカウント全体の通知受信トレイに関するdosyaモバイルの対応状況。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>ここで説明するページ読み込み、既読状態、画面遷移を利用するには、最新のクライアントを使ってください。<a href="/screenshots/mobile-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

APIはページの上限を適用する前に、個人向けの行と一斉通知をまとめます。有効期限切れの個人向け通知、閉じた行、無効な一斉通知、**アプリ内**によって抑制されたコンテンツは表示されません。端末では通知IDでページ内外の重複を除き、再度並べ替えます。

## 期待される結果

現在のアカウントで表示が許可され、閉じられていないメッセージが新しい順に一覧表示されます。行が返されない場合、モバイル画面には**すべての通知を確認済みです。**と表示されます。

## トラブルシューティング

**すべて既読にしても未読に戻る。** 端末は変更を先に画面へ反映します。サーバーへの書き込みができなかった場合、状態が復元または再取得され、**すべてを既読にできませんでした。**と表示されます。再接続して1回やり直してください。

**閉じた項目が戻る。** 通知を閉じる操作も先に画面へ反映されます。要求が失敗すると、端末上の一時的な変更が消去され、サーバーから一覧が再取得されます。

**エラー中にベルにバッジが表示されない。** 概要の取得に失敗してもベルは使えますが、不確かな件数は表示されません。接続が戻ったら受信トレイを開いてください。

## 関連ガイド

- [この端末の通知権限を確認する](/account/mobile-permissions)
- [モバイル受信トレイに通知が揃わない原因を調べる](/troubleshooting/notifications)
