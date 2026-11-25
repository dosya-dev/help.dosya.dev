---
{
  "articleId": "hc-signin-complete-email-verification",
  "locale": "ja",
  "revision": 1,
  "title": "サインイン前にメールアドレスを確認する",
  "summary": "最新の6桁のコードでdosyaのメール確認を完了し、有効期限と試行回数の制限を理解して、メールが届かない場合に安全に対応します。",
  "category": "account",
  "articleSlug": "signin-complete-email-verification",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "apps/web/src/pages/verify.tsx、apps/api/src/pages/api/auth/verify.ts、apps/api/src/pages/api/auth/resend-verification.ts、apps/api/src/lib/verification-lockout.tsでローカルの実装を確認しました。本番環境で認証は試していません。",
  "related": [
    "hc-password-reset",
    "hc-identity-methods"
  ],
  "keywords": [
    "サインイン メール確認",
    "アカウント サインイン復旧の詳細",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "eab4640eb9ae23537be436fea1176a83c762d221bcecd9b8b6e51418b486263c"
}
---
パスワードによるサインインでは、未確認のアカウントに**Please verify your email before signing in.**が返されます。確認ページでは保留中のアドレスに送信された6桁のコードを受け付けます。各コードの有効期間は10分です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" alt="Verify your email、6桁のコード、30秒後のResend code、サインイン後の移動先を示す4段階のメール確認手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図にはアドレスの確認、最新の6桁コード、再送までの待機、Welcomeまたは保留中の引き換えへの移動が表示されます。<a class="workflow-map-full" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 登録画面または確認リンクから**メールアドレスを確認**を開き、表示されたアドレスを確認してください。
2. 6桁ちょうどを入力して**メールアドレスを確認**を選択してください。それ以外の入力はローカルで**メールで受け取った6桁のコードを入力してください。**と表示され、ブロックされます。
3. 最新のメールだけを使用してください。**コードを再送信**は以前の未使用コードをすべて無効にし、新しい10分間有効なコードを作成して**新しいコードをメールに送信しました。**と表示します。
4. 再送の間は30秒以上待ってください。早すぎるリクエストには**Please wait Ns before requesting another code.**が返されます。再送はIPアドレスごとに1時間あたり最大5回です。
5. 1つのコードで送信できる試行は5回です。確認情報が期限切れまたは存在しない場合、**This code has expired. Request a new one.**または**No active verification code. Request a new one.**と表示されます。
6. 新しいコードを含む失敗の累積によってアカウント全体がロックされます。10回の失敗で15分、20回で1時間、30回以上で24時間です。
7. メールが届かない場合は迷惑メールや隔離を確認し、**サポートに連絡**または**別のメールを使用**を使用してください。

<figure class="help-screenshot"><a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="6桁のコード欄、Verify email、Resend code、Contact support、Use a different emailがあるVerify your email画面。" width="448" height="468" loading="lazy" decoding="async" /></a><figcaption>フォームには送信先アドレスが表示され、コード、確認、再送の操作の下に復旧用リンクがあります。<a href="/screenshots/account-email-verification-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

確認リクエストにはIPごとに15分間で20回の制限もあります。成功したコードは消費され、再利用できません。

## 期待される結果

dosyaはメールを確認済みにし、確認失敗によるロック状態を解除し、30日間のブラウザセッションを作成して、保留中メールのCookieを消去します。確認APIは`/welcome`を返しますが、Webページはまず保存済みの認証後パスを確認します。保留中の引き換えがある場合は`/redeem`に進み、ない場合はブラウザで**ようこそ**を開きます。以後のパスワードサインインでは未確認メールのエラーは返されません。

## 関連ガイド

- [パスワードをリセットする](/account/reset-password)
- [サインイン方法を理解する](/account/identity-and-sign-in)
