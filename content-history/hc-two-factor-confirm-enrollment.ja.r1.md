---
{
  "articleId": "hc-two-factor-confirm-enrollment",
  "locale": "ja",
  "revision": 1,
  "title": "2段階認証の登録を確認する",
  "summary": "新しい6桁のコードでdosyaの認証アプリの登録を確認し、受け付けられる時間範囲を理解して、リカバリーコードをオフラインで安全に保存します。",
  "category": "account",
  "articleSlug": "two-factor-confirm-enrollment",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/profile/password.tsx、apps/api/src/pages/api/me/2fa/verify-totp.ts、apps/api/src/lib/totp.ts、apps/api/src/lib/totp-consume.tsでローカルの実装を確認しました。本番環境で2段階認証の変更は行っていません。2026-10-23にapps/api/src/pages/api/auth/reset-password.ts、apps/api/src/pages/api/me/password.ts、apps/api/src/lib/auth/credential-revocation.ts、apps/api/src/lib/kv-cache.ts、apps/web/src/pages/profile/sessions.tsx、apps/api/src/lib/totp.ts、src/pages/contact.astroで限定的な実装修正を確認しました。該当する場合のキャッシュ反映と呼び出し元に紐付く認証情報の保持条件を明確にし、Webの失効とサインアウト時の連絡手順を整え、3ステップのTOTPの許容範囲と時計のずれの許容を区別しました。記事全体の既存の確認日と画像の対象範囲は維持しています。本番環境のアカウント操作は行っていません。",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "2段階認証の登録確認",
    "2段階認証の操作",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "824b8b7138fdc5ba808cecc28a294a483e13898be71d834991fe015e7258e12c"
}
---
**認証アプリを有効化**を開くと保留中のシークレットが作成されますが、dosyaが6桁のコードを受け付けるまで認証アプリの2段階認証は有効になりません。有効なシークレットへの昇格とリカバリーコードの作成は1回のデータベースバッチで行われます。

<figure class="help-screenshot"><a href="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp" alt="Enable authenticatorとQRのスキャンからVerify and enable、10件のリカバリーコードまでの認証アプリ登録手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>新しい6桁のTOTPが受け付けられ、リカバリーコード画面が表示されて初めて登録が有効になります。<a href="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **プロフィール → パスワードと2FA → 認証アプリを有効化**を開いてください。
2. QRをスキャンするか、表示されたシークレットを認証アプリに入力してください。設定は発行者**dosya.dev**、6桁、SHA-1、30秒周期です。
3. 現在のコードがまもなく切り替わる場合は新しいコードを待ち、6桁すべてを入力して**確認して有効化**を選択してください。
4. dosyaは現在の30秒のステップとその前後各1ステップを受け付けます。3ステップの合計は90秒ですが、時計が90秒ずれていてもよいという意味ではありません。無効な値には**Invalid code. Check your authenticator app and try again.**が返されます。
5. 設定を開始していない場合や保留中のシークレットがない場合は**No TOTP secret found. Start setup first.**が返されます。
6. 成功後、**すべてコピー**または**ダウンロード**で10件すべてのリカバリーコードを保存し、**完了**を選択してください。
7. 設定行に戻り、**認証アプリ**のバッジと**10件のコードのうち残り10件**を確認してください。

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Password and 2FAが選択され、AuthenticatorがNot enabledで、Enable authenticatorボタンがあるパスワードと2段階認証のページ。" width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>画像は認証アプリ方式がまだ無効な設定状態と、登録を開始する操作を示しています。<a href="/screenshots/two-factor-start-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

設定時のコードのタイムステップは使用済みとして記録されるため、同じ認証コードですぐにサインインを完了することはできません。確認前にダイアログを閉じても2段階認証は変わりません。

## 期待される結果

保留中の暗号化されたシークレットが有効な認証アプリのシークレットになり、方式がTOTPになり、以前のセットに代わって10件のワンタイムリカバリーコードのハッシュが作成されます。認証アプリの2段階認証が有効になったことは必須のセキュリティ通知に記録されます。

## 関連ガイド

- [2段階認証を設定する](/account/two-factor)
- [2段階認証を復旧する](/account/two-factor-recovery)
