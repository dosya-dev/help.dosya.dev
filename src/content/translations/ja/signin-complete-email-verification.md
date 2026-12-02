---
{
  "articleId": "hc-signin-complete-email-verification",
  "locale": "ja",
  "revision": 2,
  "title": "サインイン前にメールアドレスを確認する",
  "summary": "最新の6桁のコードでdosyaのメール確認を完了する方法、コードの有効期限と試行回数の制限、メールが届かない場合の安全な対処法を説明します。",
  "category": "account",
  "articleSlug": "signin-complete-email-verification",
  "status": "published",
  "lastReviewed": "2026-11-27",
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
  "sourceRevision": 6,
  "sourceHash": "9961d4b9a7a704e72d32886b7fa3365ad6212a1029f6f7e4debb0d9b18e73c47"
}
---
未確認のアカウントでパスワードを使ってサインインすると、**Please verify your email before signing in.**というエラーが返されます。確認ページでは、確認待ちのアドレスに送信された6桁のコードを受け付けます。各コードの有効期間は10分です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" alt="Verify your email、6桁のコード、30秒後のResend code、サインイン後の移動先を示す4段階のメール確認手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図では、アドレスの確認、最新の6桁のコード、再送までの待ち時間、Welcomeまたは保留中の引き換えへの移動を示しています。<a class="workflow-map-full" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 登録画面または確認リンクから**メールアドレスを確認**を開き、表示されたアドレスを確認してください。
2. 6桁のコードを入力して**メールアドレスを確認**を選択してください。6桁以外を入力すると、送信前に**メールで受け取った6桁のコードを入力してください。**と表示され、先に進めません。
3. 最新のメールだけを使用してください。**コードを再送信**を選択すると、それまでの未使用のコードはすべて無効になり、10分間有効な新しいコードが作成されて**新しいコードをメールに送信しました。**と表示されます。
4. 再送信するときは、前回から30秒以上空けてください。早すぎるリクエストには**Please wait Ns before requesting another code.**が返されます。再送はIPアドレスごとに1時間あたり最大5回です。
5. 1つのコードにつき入力できるのは5回までです。コードの期限が切れている場合や有効なコードがない場合は、**This code has expired. Request a new one.**または**No active verification code. Request a new one.**と表示されます。
6. 失敗の回数は新しいコードに切り替えても累積され、アカウント全体がロックされます。10回の失敗で15分、20回で1時間、30回以上で24時間です。
7. メールが届かない場合は迷惑メールや隔離を確認し、**サポートに連絡**または**別のメールアドレスを使用**を選択してください。

<figure class="help-screenshot"><a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="6桁のコード欄、Verify email、Resend code、Contact support、Use a different emailがあるVerify your email画面。" width="448" height="468" loading="lazy" decoding="async" /></a><figcaption>フォームには送信先アドレスが表示され、コード、確認、再送の操作の下に復旧用リンクがあります。<a href="/screenshots/account-email-verification-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

確認リクエストには、IPアドレスごとに15分間で20回までという制限もあります。確認に成功したコードは使用済みになり、再利用できません。

## 期待される結果

dosyaはメールアドレスを確認済みにし、確認の失敗によるロックを解除し、30日間有効なブラウザセッションを作成して、確認待ちのメールアドレスを保持するCookieを消去します。確認APIは`/welcome`を返しますが、Webページはまず保存済みの認証後パスを確認します。保留中の引き換えがある場合は`/redeem`に進み、ない場合はブラウザで**ようこそ**を開きます。以後、パスワードでサインインしても未確認のエラーは返されません。

新規登録から24時間以内に確認を完了してください。メールアドレスで新規登録し、それより長く未確認のままのアカウントは削除されます。詳しくは[24時間以内の確認ルール](/account/unverified-signup-removal)で説明しています。

## 関連ガイド

- [パスワードをリセットする](/account/reset-password)
- [サインイン方法を理解する](/account/identity-and-sign-in)
