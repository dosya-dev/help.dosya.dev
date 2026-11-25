---
{
  "articleId": "hc-notifications-preference-save-error",
  "locale": "ja",
  "revision": 1,
  "title": "通知設定を保存できない場合の対処",
  "summary": "通知設定を1つ再試行し、サインイン中のセッションとサーバーから再読み込みした値を確認して、保存できなかった場合に対処します。",
  "category": "account",
  "articleSlug": "notifications-preference-save-error",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/notification-settings.tsx、apps/mobile/src/notifications/api.ts、apps/api/src/pages/api/me/notifications.ts、apps/api/src/lib/notifications/groups.tsと設定の失敗テストを照合し、コードをローカルで確認しました。本番環境のアカウント設定は書き込んでいません。",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "通知設定 保存エラー",
    "通知の配信設定",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "77a62530a5016bb41ca937a9c0a8b3674a6e2ee3c2a77aa54edc65008c557cb3"
}
---
通知設定は、認証済みのPUTが成功して初めて保存されます。モバイルのフォールバックエラーの正確な文言は**保存できませんでした。もう一度お試しください。**で、ウェブのトーストのタイトルは**Couldn't save**です。

<figure class="help-screenshot"><a href="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp" alt="初回読み込み、認証済みの部分更新、ロールバック、再読み込み、プッシュ登録を確認する通知設定の保存エラーの手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>サーバーで確認された設定は、ページを開き直した後に残る値です。<a href="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. サインイン中のアカウントを確認し、通知設定を開き直してください。ページに**通知設定を読み込めませんでした。**と表示される場合は、編集する前に**再試行**を選択してください。
2. スイッチを1つ変更してください。APIキーは使わないでください。`/api/me/notifications`はファイルへのアクセスではなくアカウントの動作を変更するため、セッションが必要です。
3. 値が元に戻る場合は、接続を回復し、セッションの有効期限が切れていないことを確認してください。その後、同じスイッチをもう一度切り替えてください。
4. 画面を離れて開き直してください。GETは、14グループすべて、入れ子のオプトイン、3つのチャンネルについて、サーバー上の有効な状態を返します。
5. プッシュで問題が起きる場合は、OSの権限と実機の対応状況を別途確認してください。アカウントのチャンネルが保存された後に、ネイティブの登録エラーが発生する場合があります。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="再試行後にサーバーで確認された設定を確認するdosyaプロフィールの通知設定。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>保存できなかった原因を解消したら、サインイン中のアカウント設定を開き直してください。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

エンドポイントは不明なキーを無視します。有効な設定とチャンネルの行をまとめて処理し、プロフィール更新の監査イベントを記録します。保存された行がない場合は文書化された初期値が使われます。そのため、再読み込み後の値はデータベースの行ではなく初期値の場合がありますが、配信にはその動作が使われます。

## 想定される結果

変更したスイッチは設定を読み込み直しても維持され、以降の対象となる通知を制御します。設定の書き込み中に、ファイル、共有、ワークスペースのロール、既存の受信トレイの行は変更されません。

## トラブルシューティング

**読み込みエラーが解消しない。** 再認証するかAPIへの接続を確認し、**再試行**を押してください。サーバーから一覧が届くまで編集できません。

**メッセージに具体的なサーバーエラーが表示される。** まずその原因を解消してください。モバイルでは、汎用のフォールバック文言に置き換えずに`Error.message`を表示します。

**プッシュだけが引き続き失敗する。** プラットフォームトークンがなければ、保存されたアカウント設定だけでは不十分です。OSの権限を修正し、設定済みのビルドを実機で使ってプッシュを再度切り替えてください。

## 関連ガイド

- [通知設定を最初から編集する](/account/notification-preferences)
- [セキュリティ通知を確認する](/account/security-notifications)
