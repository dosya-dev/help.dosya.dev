---
{
  "articleId": "hc-mobile-oauth-signin",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでGoogle、Apple、GitHubを使ってサインイン",
  "summary": "モバイルでGoogle、GitHub、Appleを使ってサインインし、プロバイダーでの認証と2段階認証を完了します。キャンセルまたは拒否されたコールバックから安全に復旧する方法も説明します。",
  "category": "account",
  "articleSlug": "mobile-oauth-signin",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/(auth)/login.tsx、apps/mobile/src/ui/AuthProviders.tsx、apps/mobile/src/ui/OAuthButton.tsx、apps/mobile/src/auth/oauth.ts、apps/mobile/src/auth/authStore.ts、mobile auth routes/testsを使ってローカルで実装を確認しました。IDプロバイダーや本番セッションには接続していません。",
  "related": [
    "hc-mobile-signin",
    "hc-sessions"
  ],
  "keywords": [
    "モバイル OAuth サインイン",
    "モバイルアカウントのセキュリティ",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "eeacbb1a990c2a8f8eec104755559e28e0b136447d3fce396669f18371fc5d94"
}
---
dosyaモバイルでは、サインインと新規登録の両方で**Googleで続ける**、**GitHubで続ける**、**Appleでサインイン**を利用できます。iOSではAppleのネイティブシート、Androidでは保護されたブラウザのフローを使います。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" alt="プロバイダーの選択、PKCEコールバックの検証、必要に応じた2段階認証、アカウント確認を示すモバイルOAuthサインインの手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>nonceと一回限りのコールバックを検証できるよう、プロバイダーでの認証は毎回dosya内から開始してください。<a class="workflow-map-full" href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **おかえりなさい**で、表示されていれば**前回使用**の印を確認し、目的のdosyaアカウントに接続されたプロバイダーを選択します。
2. Google、GitHub、またはAndroidでAppleを使う場合は、システムの認証セッションを使い、プロバイダーのページで認証を完了します。iOSでAppleを使う場合は、Appleのネイティブシートで承認します。
3. `dosya://auth/callback`リンクから戻ります。アプリはコールバックのnonceを保留中のフローと照合し、一回限りのコードをPKCEで交換します。
4. dosyaから2段階認証を求められた場合は、認証アプリまたはメールのコードを入力するか、リカバリーコードを選択します。OAuthを使ってもアカウントの2FA要件は免除されません。
5. ファイル画面が開いたら、**設定**のアカウントカードのメールアドレスを確認し、**自分のワークスペース**を確認してください。

ブラウザを閉じるかAppleのネイティブシートをキャンセルすると、エラーは表示されず、セッションも作成されないまま戻ります。Appleが名前を提供するのは初回の認可時のみの場合があります。プロバイダーの認証情報とPKCE verifierはアプリ画面に表示されません。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="モバイルOAuthプロバイダーから返されたアカウントを確認するdosyaのプロフィール画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>ワークスペースにアクセスする前に、認証されたメールアドレスとプロバイダーのアカウントを照合してください。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

サインインに成功すると、モバイル用のアクセストークンとリフレッシュトークンの組が安全なストレージに保存されます。リフレッシュセッションはサーバーポリシーの有効期間まで継続できます。明示的にサインアウトすると、この端末のセッションの取り消しが可能な範囲で行われます。保存済みのアカウントが別のアカウントに置き換わると、dosyaはキャッシュされた応答を直ちに消去し、アカウントに紐づくローカルデータを削除します。

## 期待される結果

プロバイダーからdosyaに戻り、必要な2FAが完了すると、設定のカードに目的のアカウントが表示されます。認証だけでワークスペースのファイルが変更されることはありません。

## トラブルシューティング

**ブラウザを開けない場合。** アプリに**サインインページを開けませんでした。**と表示されます。標準ブラウザ、接続状況、コンテンツ制限を確認してから、もう一度お試しください。

**コールバックが中断された場合。** **サインインが中断されました。もう一度お試しください。**と表示されたら、もう一度お試しください。プロバイダーのコードは一度だけ使用でき、Androidのブラウザとディープリンクから重複して届いても、1回の交換が受け付けられた後は無視されます。

**アプリがリンクを受け付けない場合。** **このサインインリンクはこのアプリで発行されたものではありません。もう一度サインインしてください。**は保存されたnonceがないか、一致しないことを示します。古いコールバックURLを開き直さず、dosyaから新たにプロバイダーの認証を開始してください。

**Appleで完了できない場合。** トークンがない場合は**Appleでサインインできませんでした。もう一度お試しください。**、ネイティブ機能を利用できない場合は**このデバイスではAppleでサインインできません。**と表示されます。

## 関連ガイド

- [モバイルのサインイン手順を確認](/account/mobile-sign-in)
- [有効なセッションを確認](/account/sessions)
