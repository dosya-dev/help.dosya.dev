---
{
  "articleId": "hc-signin-resolve-oauth-password-mismatch",
  "locale": "ja",
  "revision": 1,
  "title": "OAuthとパスワードのアカウントの不一致を解決する",
  "summary": "Google、GitHub、Appleとパスワードのサインインで迷った場合に、元の方法を特定してパスワードを追加します。",
  "category": "account",
  "articleSlug": "signin-resolve-oauth-password-mismatch",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "apps/web/src/pages/login.tsx、apps/web/src/pages/profile/password.tsx、apps/api/src/lib/oauth-accounts.ts、apps/api/src/pages/api/me/password.tsでローカルの実装を確認しました。本番環境で認証は試していません。2026-10-23にapps/api/src/pages/api/auth/reset-password.ts、apps/api/src/pages/api/me/password.ts、apps/api/src/lib/auth/credential-revocation.ts、apps/api/src/lib/kv-cache.ts、apps/web/src/pages/profile/sessions.tsx、apps/api/src/lib/totp.ts、src/pages/contact.astroで限定的な実装修正を確認しました。該当する場合のキャッシュ反映と呼び出し元に紐付く認証情報の保持条件を明確にし、Webの失効とサインアウト時の連絡手順を整え、3ステップのTOTPの許容範囲と時計のずれの許容を区別しました。記事全体の既存の確認日と画像の対象範囲は維持しています。本番環境のアカウント操作は行っていません。",
  "related": [
    "hc-password-reset",
    "hc-identity-methods"
  ],
  "keywords": [
    "サインイン OAuth パスワード 不一致",
    "アカウント サインイン復旧の詳細",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "08979a56397571c48c4b666cd710887973a0c6ea2d9ac0a8a471a620f75aff31"
}
---
Google、GitHub、Appleで作成したアカウントには、最初は使用可能なdosyaパスワードがありません。プロバイダーのパスワードを推測して入力すると、他のパスワードサインイン失敗時と同じ**Invalid email or password**が返されます。

<figure class="help-screenshot"><a href="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp"><img src="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp" alt="Continue with Google、GitHub、AppleからPassword Not set、Set a passwordまでのOAuthサインイン手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>まず元の連携プロバイダーでサインインし、必要に応じてPassword and 2FAでdosyaパスワードを追加します。<a href="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **サインイン**で、最初に選んだプロバイダーの**Googleで続ける**、**GitHubで続ける**、**Appleで続ける**を使用してください。**最終使用**バッジはこのブラウザに保存された選択だけを示し、サーバーで確認したアカウント履歴ではありません。
2. プロバイダーのエラーでは表示されたバナーに従ってください。メールがない場合はプロバイダーの確認済み・公開メールとメールへのアクセスが求められます。キャンセル時はサインインがキャンセルされたと表示され、その他の失敗では別の方法が提示されます。
3. プロバイダーでサインイン後、**プロフィール → パスワードと2FA**を開いてください。OAuthのみのアカウントには**パスワード — 未設定**と**パスワードを設定**が表示されます。
4. 8文字以上のパスワードを設定してください。現在のパスワードは存在しないため求められません。成功すると**パスワードを設定しました — メールアドレスとパスワードでもサインインできるようになりました。**と表示されます。
5. 次回からは連携済みプロバイダーのIDまたは新しく設定したメールとパスワードのどちらでも同じdosyaアカウントにアクセスできます。
6. プロバイダーのメールが変わっても、安定したプロバイダーの識別子は既存のアカウントに紐付いたままです。初回連携時には正規化されたメールの一致によって既存のdosyaユーザーにプロバイダーが紐付くことがあります。
7. プロバイダーが別のIDやアクセスできないリレーアドレスを返す場合、2つ目のアカウントを作る前にサポートに連絡してください。

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="重複アカウントを作らず目的のアカウントに戻るためのメール入力欄があるdosyaの認証復旧画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>アクセスできないリレーアドレスや別のプロバイダーIDによってサインインできない場合は、アカウント復旧か元のプロバイダーを使用してください。<a href="/screenshots/account-password-reset-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

パスワードの設定はセキュリティの変更です。呼び出し元とその同じデバイスに直接紐付く認証情報はサインインしたままになり、他のブラウザ・モバイルの認証情報は失効してキャッシュの無効化が始まります。別のWorkerアイソレートやエッジキャッシュには認可情報が一時的に残る場合があります。無効化が反映された後、管理下の別のデバイスで新しい認証済みリクエストが拒否されることを確認してください。プロバイダーのパスワードは変更されません。

## 期待される結果

元のプロバイダーで目的のdosyaアカウントにサインインでき、必要に応じて**パスワードを設定**で2つ目の方法を追加できます。ワークスペースのメンバーシップとファイルは解決したアカウントに残り、別のID間で移動しません。

## 関連ガイド

- [パスワードをリセットする](/account/reset-password)
- [サインイン方法を理解する](/account/identity-and-sign-in)
