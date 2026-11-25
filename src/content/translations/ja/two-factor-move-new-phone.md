---
{
  "articleId": "hc-two-factor-move-new-phone",
  "locale": "ja",
  "revision": 1,
  "title": "2段階認証を新しいスマートフォンに移す",
  "summary": "復旧手段を確保してから認証アプリの2FAを安全に無効化し、再設定することで、アクセスを失わずに新しいスマートフォンに移行します。",
  "category": "account",
  "articleSlug": "two-factor-move-new-phone",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/profile/password.tsx、apps/api/src/pages/api/me/2fa/disable.ts、apps/api/src/pages/api/me/2fa/verify-totp.tsの実装をローカルで確認しました。本番環境で2FAの変更は行っていません。",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "2段階認証 新しいスマートフォン 移行",
    "2段階認証の操作",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "87828d2a15950116c7e019f8a2f8149e26c488e067e82aa8bf5956cc93288f20"
}
---
現在のWeb画面には、スマートフォンを直接移行するボタンはありません。2FAを無効化してから**認証アプリ**を再び有効にすると、シークレットとリカバリーコードのセットが入れ替わります。新しい設定が完了するまで、古い端末、現在のセッション、未使用のリカバリーコードを確保してください。

<figure class="help-screenshot"><a href="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp" alt="DisableとCurrent passwordから新しいQR、Verify and enable、新しいリカバリーコードまでの機種変更の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>移行時は古いシークレットとコードを消去してから新しい端末を登録し、別のサインインで確認します。<a href="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 手順

1. 信頼できるブラウザでサインインし、アカウントのパスワードを把握していることを確認します。OAuthのみのアカウントでは、2FAの無効化にパスワードが必要なため、先に**パスワードを設定**を使用してください。
2. 未使用のリカバリーコードをオフラインで保管します。古い端末はまだ消去しないでください。
3. **プロフィール → パスワードと2FA**で**無効化**を選択し、**現在のパスワード**を入力して**2FAを無効化**を選択します。認証情報が正しくない場合は**Incorrect password**と表示されます。
4. 無効化すると、有効なシークレットと設定待ちのシークレットが消去され、既存のリカバリーコードもすべて削除されます。この間、アカウントには一時的に第2の認証要素がありません。
5. **認証アプリを有効化**を選択し、新しい端末で新しいQRを読み取り、最新の6桁のコードを入力して**確認して有効化**を選択します。
6. 新しい10件のコードを保存します。サインアウトや古い端末の消去の前に、**認証アプリ**バッジを確認してください。
7. 新しい端末を使い、別のサインインを試します。2FAの確認は5分で期限切れになり、試行は5回までです。繰り返し失敗した場合はサインインを最初からやり直します。

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="dosyaのパスワードと2段階認証の画面。AuthenticatorがNot enabledと表示され、緑色のEnable authenticatorボタンがあります。" width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>画像には、Passwordカードの下に無効なAuthenticatorの行と設定を開始するボタンが表示されています。<a href="/screenshots/two-factor-start-2026-10-10.webp">スクリーンショットを拡大</a>。</figcaption></figure>

無効化と再有効化の際には必須のセキュリティ通知が送られます。どちらかに心当たりがない場合は、すぐにパスワードを変更し、セッションを確認してください。

## 期待される結果

新しい端末のシークレットから生成された認証コードだけが受け付けられます。以前のシークレットとすべての旧リカバリーコードは無効になり、新しく発行された10件のコードはそれぞれ1回ずつ今後のサインインの復旧に使用できます。

## 関連ガイド

- [2段階認証を設定する](/account/two-factor)
- [2段階認証の復旧を利用する](/account/two-factor-recovery)
