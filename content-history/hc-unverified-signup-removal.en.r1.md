---
{
  "articleId": "hc-unverified-signup-removal",
  "locale": "en",
  "revision": 1,
  "title": "Verify your email within 24 hours of signing up",
  "summary": "Email sign-ups that stay unverified for 24 hours are erased. See who this affects, how to verify in time, and how to start again after removal.",
  "category": "account",
  "articleSlug": "unverified-signup-removal",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/api/src/pages/api/internal/accounts/sweep-unverified.ts (24-hour grace, hourly batches, OAuth exclusion), apps/api/src/pages/api/auth/signup.ts (reuse of an unverified row without resetting created_at), apps/api/src/lib/oauth.ts and apps/api/src/lib/mobile-oauth.ts (verifyAccountAndClearInheritedPassword), apps/api/src/lib/account/purge.ts, apps/api/src/lib/email/templates.ts and apps/help/src/content/articles/signin-complete-email-verification.md. No account was left unverified for 24 hours to observe a live removal.",
  "related": [
    "hc-signin-complete-email-verification",
    "hc-create-account",
    "hc-identity-methods"
  ],
  "keywords": [
    "unverified account",
    "verify email deadline",
    "account removed after sign-up",
    "verification code",
    "sign up again",
    "email verification"
  ]
}
---
A new account made with an email address and password has to prove that the address is yours. Until you enter the code we email you, the account cannot sign in. If it stays unverified for 24 hours, we erase it.

This only affects email sign-ups that were never verified. Accounts created with **Google**, **GitHub**, or **Apple** count as verified from the first moment, because the provider has already confirmed the address. An account that has been verified once is never removed by this rule.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-light-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" alt="Four panels show signing up, entering the emailed code, resending or changing the address, and verifying within 24 hours." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verify within 24 hours; unverified email sign-ups are erased after that. <a class="workflow-map-full" href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-light-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Why we remove unverified sign-ups

An unverified account cannot sign in, so it holds no files and no one can use it. Most are mistyped addresses or abandoned attempts. Keeping them would also hold the email address hostage: nobody else, including the real owner, could register it. Removing them after a day frees the address and keeps personal data we cannot use off our systems.

## Steps: verify before the deadline

1. Sign up with your email address and password. We send a six-digit code to that address right away.
2. Open the email titled **Your dosya.dev verification code** and check its sender and the address it was sent to.
3. Enter the code on **Verify your email** and select **Verify email**. A code works for 10 minutes.
4. If the code expired or never arrived, select **Resend code** and use only the newest email. Look in spam or quarantine folders too.
5. If you typed the wrong address, select **Use a different email** and sign up again with the right one.
6. When the code is accepted, dosya opens **Welcome** (or your pending code redemption). The account is now verified and the 24-hour rule no longer applies to it.

The [email verification guide](/account/signin-complete-email-verification) covers resend limits and code lockouts in detail.

## What counts toward the 24 hours

The clock starts when the account is first created. Submitting the sign-up form again with the same address does not restart it: we reuse the pending account and send a fresh code, but the original start time stays.

We check for expired sign-ups once an hour, so removal can happen up to about an hour after the deadline. If you verify at any point before your account is selected, it is kept.

Too many wrong codes can lock verification for up to 24 hours. If that lock outlasts the deadline, the account may be erased before you can try again. In that case, simply sign up again once the address is free.

## A faster way: sign in with a provider

If the address belongs to a Google, GitHub, or Apple account, you can sign in with that provider instead of waiting for a code. Using the same address verifies the pending account at once. The password you chose during sign-up is replaced, so you sign in with the provider from then on, or set a new password later. See [sign-in methods](/account/identity-and-sign-in).

## Expected result

A verified account stays, with no deadline. An unverified one is erased after 24 hours, together with the empty workspace we created for it, and its email address becomes free to register again.

## If your account was removed

Nothing you can recover was lost: the account could not sign in, so it held no files. Start again from [creating an account](/account/create-and-verify-account). Use the same address if you like; it is accepted as new. If you had entered a license or promotion code, enter it again after you verify.

## Related guides

- [Complete email verification](/account/signin-complete-email-verification)
- [Create and verify your account](/account/create-and-verify-account)
- [Understand sign-in methods](/account/identity-and-sign-in)
