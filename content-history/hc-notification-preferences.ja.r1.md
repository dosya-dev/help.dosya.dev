---
{
  "articleId": "hc-notification-preferences",
  "locale": "ja",
  "revision": 1,
  "title": "通知設定を変更する",
  "summary": "アカウント全体の通知グループと配信チャンネルを管理し、常に送信される通知を理解して、各スイッチの設定がアカウント全体に保存されることを確認します。",
  "category": "account",
  "articleSlug": "notification-preferences",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/profile/notifications.tsx、apps/api/src/pages/api/me/notifications.ts、apps/api/src/lib/notifications/group-info.ts、apps/api/src/lib/notifications/groups.ts、apps/api/src/lib/notifications/logic.ts、apps/api/src/lib/notifications/query.tsと照合してコードを確認しました。確認にはローカルリポジトリの根拠を使用しました。本番環境の設定は変更せず、通知も送信していません。",
  "related": [
    "hc-email-notifications",
    "hc-contact-support"
  ],
  "keywords": [
    "通知設定",
    "アラート",
    "アカウント通知",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "28b37716399e7179e9785f49dcef277857abc5876f0337a4f329685d3e0738ba"
}
---
通知設定はdosyaアカウントに属し、そのアカウントのすべてのワークスペースのイベントが対象です。有料プランやワークスペースのロールは必要ありません。3つのチャンネルスイッチで配信の大まかな範囲を設定し、14のイベントグループで対応するイベントのうち何を通すかを決めます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" alt="チャンネルの操作、イベントグループのスイッチ、保存されたテストイベントを示すアカウント通知の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>チャンネルの行で配信方法を選び、その下のイベントグループでアカウントの通知を絞り込んでください。<a class="workflow-map-full" href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 変更する前に

更新するアカウントにサインインした状態で`/profile/notifications`を開いてください。スイッチを操作する前にグループ一覧の読み込みを待ってください。このページには**保存**ボタンはありません。各スイッチがそれぞれのアカウント設定を直ちに書き込みます。

**配信チャンネル**の各操作には次の効果があります。

- **アプリ内**は、対象となる個人向け通知と一斉通知がベルと通知の受信トレイに表示されるかを制御します。
- **メール**は、アカウント全体のメールの全体スイッチです。配信サービスが必須通知を常に必要なものとして扱うため、必須メールは送信される場合があります。
- **ブラウザのプッシュ通知**は登録済みのウェブブラウザへの配信を制御します。オフにしてもブラウザの既存のプッシュ登録情報は削除されません。

イベントはカタログ項目とイベントグループでも許可される必要があります。**常に有効**はグループ全体を無効にできないことを示します。「Some messages in this group are always sent and cannot be switched off.」という注記は、通常のイベントはスイッチに従い、必須の項目はグループの選択を通過することを意味します。必須のアプリ内通知とプッシュ通知には引き続きチャンネルのルールが適用されます。必須メールは文書に記載された例外です。

## 手順

1. **Profile > Notifications**を開き、プロフィール欄でアカウントを確認してください。
2. **配信チャンネル**では、対象イベントを受け取りたい配信方法だけをオンにしてください。
3. イベントグループを確認してください。任意のイベントを受け取りたくない場合は、そのグループをオフにしてください。
4. **File activity**が有効な場合は、その下の**Uploads to your workspace**と**Daily activity summary**を個別に設定してください。これらはオプトインするまでオフです。
5. クリックするたびにリクエストが完了するまで待ってください。書き込みが成功すると、スイッチは選んだ位置のままになります。
6. ページを再読み込みし、選んだ状態がサーバーから返されることを確認してください。
7. 機密性のないファイルへのテストコメントなど、有効なグループに含まれる安全なイベントを1つ発生させ、そのイベントに対応するチャンネルだけを確認してください。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="通知設定がどのアカウントに属するか確認するためのdosyaプロフィールの本人確認パネル。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>アカウントのすべてのワークスペースに適用される設定を編集する前に、サインイン中のアカウントを確認してください。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## スイッチが元に戻る場合

画面には変更が先行表示されます。サーバーがグループの書き込みを拒否すると、スイッチは元の値に戻り、**Couldn’t save**とともにサーバーエラーまたは「Your notification preference could not be saved.」が表示されます。チャンネルの変更に失敗した場合は同じタイトルと「Your channel preference could not be saved.」が表示されます。接続を回復し、そのスイッチだけを再試行してから、再読み込みしてサーバーの値を確認してください。

これらの設定を変更しても、受信トレイの履歴は削除されず、ブラウザの権限も取り消されません。すべての選択は同じページで元に戻せます。

## 想定される結果

**Profile > Notifications**を再読み込みすると、保存されたチャンネルとグループの状態が表示されます。管理された対象イベントは、許可され有効になっている配信方法にのみ届きます。また、グループ単位で停止できない必須メッセージがある場合は、引き続きページに表示されます。

## 関連ガイド

- [メール通知を管理する](/account/email-notifications)
- [ブラウザのプッシュ通知を有効にする](/account/notifications-enable-browser-push)
- [サポートに連絡する](/troubleshooting/contact-support)
