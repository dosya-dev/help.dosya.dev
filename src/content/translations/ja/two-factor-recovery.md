---
{
  "articleId": "hc-two-factor-recovery",
  "locale": "ja",
  "revision": 1,
  "title": "第2の認証要素が使えないときにアクセスを復旧する",
  "summary": "認証アプリの端末を使えない場合に保存済みの1回限りのリカバリーコードを使用し、その後コードを更新してアカウントのセキュリティを確認します。",
  "category": "account",
  "articleSlug": "two-factor-recovery",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-12に現行のWebアプリ、API、自動テストでサインイン時の2FAリカバリーコードの手順、コードの1回限りの動作、再生成の操作を確認しました。実際のリカバリーコードの入力や取得は行っていません。2026-10-23にapps/api/src/pages/api/auth/reset-password.ts、apps/api/src/pages/api/me/password.ts、apps/api/src/lib/auth/credential-revocation.ts、apps/api/src/lib/kv-cache.ts、apps/web/src/pages/profile/sessions.tsx、apps/api/src/lib/totp.ts、src/pages/contact.astroに照らして限定的な実装修正を確認しました。該当する場合のキャッシュ伝播と呼び出し元に紐付く認証情報の保持に条件を付け、Webでの無効化とサインアウト時の問い合わせ手順を合わせ、TOTPの3ステップのウィンドウと時計のずれの許容範囲を区別しました。既存の全文レビュー日と画像の確認範囲は元のままです。本番アカウントでの操作は行っていません。",
  "related": [
    "hc-two-factor",
    "hc-password-reset",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "認証アプリ 紛失",
    "リカバリーコード",
    "2FA 復旧",
    "第2の認証要素",
    "スマートフォン 紛失"
  ],
  "sourceRevision": 2,
  "sourceHash": "4eb96e1637004ea2b0356f652d4894f78346e5e98de08911edf631e455b4d4e2"
}
---
認証アプリによる2段階認証では、設定時に1回限りのリカバリーコードが発行されます。アカウントのパスワードは分かっていても認証アプリの端末にアクセスできない場合に使用します。

メールによる2FAでは認証アプリのリカバリーコードは使用しません。メールの受信トレイへのアクセスを復旧するか、秘密情報を含まないアカウント情報を添えて非公開でサポートに問い合わせてください。

## 始める前に

- まず通常のメールアドレスとパスワードによるサインインを済ませます。
- 認証アプリの設定時に保存したリカバリーコードを探します。サポートや他の人には絶対に送らないでください。
- 信頼できる端末とプライベートな接続を使用します。
- 各リカバリーコードは1回だけ使用できます。

## 手順：リカバリーコードでサインインする

1. **二段階認証**で**代わりにリカバリーコードを使用**を選択します。
2. 表示された形式で未使用のコードを1件入力します。
3. **リカバリーコードを使用**を選択します。
4. サインイン後に**プロフィール → パスワードと2FA**を開きます。
5. リカバリーコードの残数を確認します。
6. コードが漏えいした場合や残りが少ない場合は、再生成の操作を選び、現在のパスワードで確認します。
7. 新しいコードをオフラインで保管します。再生成すると以前のセットは無効になります。
8. 元の端末が今後使えない場合は、代わりの認証アプリを登録します。

<figure class="help-screenshot"><a href="/screenshots/account-two-factor-recovery-2026-10-12.webp"><img src="/screenshots/account-two-factor-recovery-2026-10-12.webp" alt="dosyaのTwo-factor authenticationページでRecovery code欄に切り替え、Use recovery codeボタンを表示した画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>「Use a recovery code instead」を選択し、未使用のコードを1件入力して続行します。実際のコードをスクリーンショットやサポートへのメッセージに含めないでください。<a href="/screenshots/account-two-factor-recovery-2026-10-12.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 期待される結果

有効な未使用のリカバリーコードで第2の認証要素の確認が完了し、サインイン済みセッションが作成されます。そのコードは使用済みとなり、別のサインインには使用できません。

<figure class="help-screenshot"><a href="/screenshots/two-factor-enabled-2026-10-10.webp"><img src="/screenshots/two-factor-enabled-2026-10-10.webp" alt="認証アプリによる保護が有効で、残りのリカバリーコード数を表示したdosyaのパスワードと2段階認証の設定。" width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>復旧後はパスワードと2FAの設定に戻り、方式を確認して必要に応じてリカバリーコードを更新します。<a href="/screenshots/two-factor-enabled-2026-10-10.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 制限とセキュリティの動作

- リカバリーコードは認証アプリによる2FAで使用し、1回限り有効です。
- コードを再生成すると、以前のセットの未使用コードはすべて無効になります。
- アカウントのパスワードをリセットしても、第2の認証要素は引き続き必要です。
- サポートがパスワード、認証アプリのコード、リカバリーコードを求めることはありません。
- 認証アプリとすべてのリカバリーコードを失った場合、非公開のアカウント復旧審査が必要になることがあります。公開情報から復旧が保証されるわけではありません。

## トラブルシューティング

**コードが受け付けられない場合。**入力間違いを確認し、同じセットの別の未使用コードを試してください。以前使用したコードや再生成によって無効になったコードは使えません。

**画面が6桁の入力を求める場合。**英数字のリカバリーコードを入力する前に**代わりにリカバリーコードを使用**を選択してください。

**アカウントがメールによる2FAを使用している場合。**リカバリーコードは使用しません。受信トレイへのアクセスを復旧し、サインインの手順で新しいメールコードをリクエストしてください。

**復旧に使えるものが残っていない場合。**サインイン済みの信頼できるセッションからパスワードと2FAを開き、コードを再生成してください。信頼できるセッションがない場合は[公開問い合わせフォーム](https://dosya.dev/contact/)を使用し、秘密情報を共有しないでください。

## 関連ガイド

- [2段階認証を有効にする](/account/two-factor)
- [サインインと忘れたパスワードのリセット](/account/reset-password)
- [不審なアカウント操作への対応](/account/suspicious-activity)
