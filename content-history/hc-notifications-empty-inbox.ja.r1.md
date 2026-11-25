---
{
  "articleId": "hc-notifications-empty-inbox",
  "locale": "ja",
  "revision": 1,
  "title": "通知の受信トレイが空の場合",
  "summary": "再テストする前に、アカウントの範囲、アプリ内配信、通知を閉じたかどうか、有効期限、ページ送り、接続を確認し、受信トレイが空の原因を調べます。",
  "category": "account",
  "articleSlug": "notifications-empty-inbox",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/notifications.tsx、apps/api/src/pages/api/notifications/index.ts、apps/api/src/lib/notifications/query.ts、apps/mobile/src/notifications/inbox.tsと受信トレイやクエリのテストを使用してローカルで確認しました。本番環境の通知記録は確認も非表示にもしていません。",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "通知 受信トレイ 空",
    "通知の受信トレイ",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e8609a37a140670ff37a7079b87e223f0b3af6b71db8e04941198ae362ee16f"
}
---
受信トレイが空の場合、表示できるメッセージがない、すべての通知が閉じられた、**アプリ内**の配信チャンネルがオフ、または現在のアカウントに対象の通知がないことが考えられます。すべてのワークスペースで通知がないことを示すものではありません。

<figure class="help-screenshot"><a href="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp" alt="サインイン中のアカウント、アプリ内配信、グループ設定、通知を閉じたかどうか、有効期限、更新を確認する空の受信トレイの診断手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>受信トレイが空になる原因は、ワークスペースの選択だけでなく、表示や配信の状態にもあります。<a href="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp">スクリーンショットをフルサイズで開く</a>。</figcaption></figure>

## 手順

1. モバイルの設定カードまたはウェブのプロフィールでメールアドレスを確認してください。通知履歴はアカウント全体に適用され、別のアカウントには引き継がれません。
2. モバイルではベルをタップしてください。統合された一覧に項目がない場合は**すべての通知を確認済みです。**が表示されます。ウェブの全画面ページでは**まだ何もありません。**が表示されます。
3. 通知設定を開き、**アプリ内**を確認してください。無効の場合、個人通知と一斉通知の受信トレイへの問い合わせでは項目が除外されます。保存済みの記録や、別途有効にしたメールまたはプッシュ配信は引き続き存在する場合があります。
4. イベントグループを確認してください。ミュートされた一斉通知は除外され、任意の個人通知は記録自体が作成されていない場合があります。
5. 接続を復旧し、受信トレイを開き直してください。モバイルは最新の30件を取得し、一覧の末尾付近で過去のページを読み込みます。ウェブでは**さらに読み込む**を使用できます。
6. 別のアカウントまたはメンバーから、対象となる影響のないイベントを1件発生させ、クライアントを更新するかフォーカスしてください。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="空の受信トレイが属するアカウントを確認するためのdosyaプロフィール画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>期待する通知がない場合は、まずアカウントのメールアドレスを確認してください。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットをフルサイズで開く</a>。</figcaption></figure>

サーバーは有効期限が過ぎた個人通知と、閉じた日時が記録されたすべての項目を除外します。有効な一斉通知も、アカウントのグループ通知の無効設定と閉じた状態に基づいて絞り込まれます。既読にしても項目は消えませんが、閉じる操作を使うと消えます。

## 期待される結果

受信トレイにテストイベントが届くか、確認によってアカウント、配信チャンネル、グループ、有効期限、通知を閉じたこと、接続のいずれかが空の原因だと分かります。

## トラブルシューティング

**ベルの件数は0だが項目がある。** 既読の項目は表示されたままですが、未読の集計には含まれません。**すべて既読にする**は件数を変更し、項目の保持には影響しません。

**ワークスペースを切り替えても変わらなかった。** 受信トレイは現在のワークスペースではなくユーザーに紐づいています。通知を開いた後、リソースに移動するためにワークスペースの切り替えが必要な場合があります。

**テストイベントがメールにしか表示されない。** 必須メールにはメールの設定が適用されない場合がありますが、アプリ内配信やプッシュは無効のままです。通常の配信チャンネルの動作を試すには任意のイベントを使用してください。

## 関連ガイド

- [受信トレイに通知が届く設定を復元する](/account/notification-preferences)
- [通知一覧が空の原因を調べる](/troubleshooting/notifications)
