---
{
  "articleId": "hc-two-factor-reenroll-after-recovery",
  "locale": "ja",
  "revision": 1,
  "title": "復旧後に2段階認証を再登録する",
  "summary": "リカバリーコードでアクセスした後、認証アプリの2FAを再登録して古いシークレットを置き換え、セッションを安全に終了する前に新しいコードを確認します。",
  "category": "account",
  "articleSlug": "two-factor-reenroll-after-recovery",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/login-2fa.tsx、apps/api/src/pages/api/auth/2fa/verify.ts、apps/api/src/pages/api/me/2fa/disable.ts、apps/api/src/pages/api/me/2fa/verify-totp.tsの実装をローカルで確認しました。本番環境で2FAの変更は行っていません。",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "2段階認証 復旧後 再登録",
    "2段階認証の操作",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "c361c472c480214b0e843d4d510ba364b6d385c0d56a372a406d0e7363b03971"
}
---
リカバリーコードでサインインできるのは1回です。認証アプリの2FAは無効にならず、失ったシークレットも復元されません。作成された信頼できるセッションが終了する前に、認証要素を置き換えてください。

<figure class="help-screenshot"><a href="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp" alt="1回限りのリカバリーコードからDisable 2FA、新しい認証アプリのシークレット、交換後のコードまでの再登録の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>復旧したセッションで失った認証要素を破棄し、Verify and enableを完了して新しく発行されたコードを保管します。<a href="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 手順

1. メールアドレスとパスワードでのサインインを済ませ、**代わりにリカバリーコードを使用**を選択し、XXXX-XXXX形式の値を1件入力して**リカバリーコードを使用**を選択します。スペースとハイフンは正規化されますが、認証に成功したコードは一体の処理で使用済みとして記録されます。
2. サインインの確認は5分間有効で、試行は5回までです。エラーには残り回数を示す**Invalid code. N attempts remaining.**が表示され、上限に達すると**Too many attempts. Please log in again.**が返されます。
3. **プロフィール → パスワードと2FA**を開きます。現在のパスワードを把握していることを確認してください。OAuthのみのアカウントでは、2FAを無効にする前にパスワードを設定する必要があります。
4. **無効化**を選択し、パスワードを入力して**2FAを無効化**を完了します。古い認証アプリのシークレットと残っていた古いリカバリーコードはすべて破棄されます。
5. すぐに**認証アプリを有効化**を選択し、新しいQRを読み取り、6桁の値を入力して**確認して有効化**を選択します。
6. 新しく表示された10件のリカバリーコードを保管し、**認証アプリ**バッジを確認します。
7. 盗難やアカウントの侵害によって認証要素を失った場合は、セッションを確認してください。

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="パスワードと2段階認証の設定画面。サイドバーのPassword and 2FAが強調され、Enable authenticatorが表示されています。" width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>画像のAuthenticatorの行にはNot enabledと表示され、再設定を開始するボタンがあります。<a href="/screenshots/two-factor-start-2026-10-10.webp">スクリーンショットを拡大</a>。</figcaption></figure>

無効化してから登録が完了するまでの短い間、アカウントには第2の認証要素がありません。認証済みのブラウザを他の人に使わせず、放置せずに置き換えを完了してください。

## 期待される結果

サインインに使用したリカバリーコードは再利用できず、失った認証アプリのシークレットは使えなくなります。新しいアプリが有効なTOTPコードを生成し、新しいリカバリーコードのセットだけが使用可能です。

## 関連ガイド

- [2段階認証を設定する](/account/two-factor)
- [2段階認証の復旧を利用する](/account/two-factor-recovery)
