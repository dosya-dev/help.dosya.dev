---
{
  "articleId": "hc-notifications-event-groups",
  "locale": "ja",
  "revision": 1,
  "title": "通知するイベントグループを選ぶ",
  "summary": "14種類の通知グループ、個別に有効にする2種類の高頻度通知、配信方法ごとの初期設定、必須イベントをアカウント設定で確認します。",
  "category": "account",
  "articleSlug": "notifications-event-groups",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/api/src/lib/notifications/groups.ts、apps/api/src/lib/notifications/group-info.ts、apps/api/src/lib/notifications/prefs.ts、apps/api/src/lib/notifications/logic.ts、apps/api/src/pages/api/me/notifications.ts、apps/web/src/pages/profile/notifications.tsxと照合しました。本番環境でイベントの発生やユーザー設定の書き込みは行っていません。",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "通知 イベントグループ",
    "通知の配信設定",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc3a09c2e896ee3d7d07f4e5d8d6f6f3924405ecb38608880bce6ff860eefbef"
}
---
dosyaでは約100種類の細かな通知を14個のスイッチにまとめ、関連するアカウントイベントに同じ設定を適用します。画面にはサーバーの現在のラベルと有効な値が表示され、クリックするたびに変更したキーだけが保存されます。

<figure class="help-screenshot"><a href="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp" alt="親カテゴリー、必須通知の注記、配下のファイルアクティビティの個別設定を示すイベントグループの選択画面。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>グループのスイッチは関連イベントを制御します。通知が多いFile activityの2つのオプションには、それぞれ同意が必要です。<a href="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 14種類のグループ

- **Security and sign-in**: サインイン、失敗した試行、パスワード、メール、2段階認証の変更。
- **アカウント**: アカウントやワークスペースの削除、オーナー権限の譲渡、ワークスペースの設定。
- **Team and permissions**: 招待、メンバーシップ、ロール、権限の変更。
- **Billing and storage**: 支払い、プラン、更新、ストレージの上限。
- **File activity**: 自分が所有するファイルのアップロード、削除、バージョン、ロック。
- **共有リンク**: 閲覧、ダウンロード、リンクの有効期限。
- **ファイルリクエスト**: 受信したアップロードと迫っている期限。
- **コメント**: 自分のファイルへの新しいコメントと返信。
- **Sync and backup**: 失敗、停止した端末、競合、スマートフォンのバックアップ。
- **Imports and transfers**: クラウドインポート、リモートダウンロード、接続の問題。
- **Integrations and API**: APIキー、S3認証情報、Webhookの状態。
- **Support and legal**: チケットへの返信、著作権、モデレーションの対応。
- **Product updates**: 機能、改善、ヒント。
- **システム**: 定期メンテナンスとサービス障害。

初期設定では、すべてのグループがアプリ内通知の対象です。メールは初期状態でセキュリティ、アカウント、チーム、請求、リクエスト、同期、サポート、システムに適用されます。プッシュ通知はセキュリティ、請求、同期、サポート、システムに適用されます。イベントのカタログで許可される配信方法はこれより少ない場合があり、3つの**配信チャンネル**の全体スイッチで配信方法を一括して停止できます。

## 通知が多いオプション

次の2種類の**File activity**は、それぞれ有効にするまでオフのままです。

- **Uploads to your workspace**は、他の人がファイルを追加すると、フォルダーごとの概要を1時間に最大1件送信します。
- **Daily activity summary**は、前日の名前変更と移動の件数をまとめたメッセージを毎朝1件送信します。

**File activity**がオフの間は、配下のスイッチを操作できません。グループを再度オンにしても、配下のオプションが自動的にオンになることはありません。

## 手順

1. **Profile** → **Notifications**を開き、サーバーから提供されるグループが表示されるまで待ちます。
2. 変更するカテゴリーの説明と、斜体で表示される常時オンの注記があれば読みます。
3. グループのスイッチを切り替えます。画面はすぐに更新され、1つのキーを送るリクエストで値が保存されます。
4. **File activity**では、配下のオプションを選ぶ前にグループをオンにします。
5. ページを再読み込みし、アカウントAPIから返された有効な値を確認します。
6. 選択したカテゴリーで影響のないイベントを発生させ、許可されて有効になっている配信方法でのみ通知を受け取ることを確認します。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="カテゴリーのスイッチを変更する前にイベントグループの設定者を確認するプロフィール画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>これらはユーザーの設定であり、ワークスペースのプランやメンバーのロールには左右されません。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 必須通知と保存できなかった場合

グループ内のカタログ項目がすべて必須の場合、スイッチの代わりに**常に有効**が表示されます。一部だけが必須の場合、任意の項目には選択した設定が適用されますが、一部のメッセージはオフにできないという警告が表示されます。必須メールはグループまたはメールの配信方法が無効でも送信されます。必須のプッシュ通知とアプリ内通知は、それぞれの配信方法の全体スイッチに従います。

書き込みが拒否されると、dosyaはスイッチを以前の状態に戻し、**Couldn’t save**を表示します。接続が回復したら、該当する行だけを再試行してください。カテゴリーを変更しても既存の受信トレイの記録は削除されず、保存した設定はいつでも元に戻せます。

## 確認できる結果

選択したグループと配下のオプションの値が再読み込み後も保持されます。新しい任意のアクティビティには、グループ、種類ごとの設定、カタログ、配信方法の条件が適用されます。必須通知の動作は該当カテゴリーの横に正しく表示されます。

## 関連ガイド

- [通知設定を変更する](/account/notification-preferences)
- [メール通知を管理する](/account/email-notifications)
- [セキュリティ通知を確認する](/account/security-notifications)
