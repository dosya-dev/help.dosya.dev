---
{
  "articleId": "hc-passkeys-remove-or-recover",
  "locale": "en",
  "revision": 2,
  "title": "Remove a passkey or recover after losing a device",
  "summary": "Rename or remove a dosya passkey, and what to do when the phone or laptop holding one is lost, stolen or replaced, including how a password reset helps.",
  "category": "account",
  "articleSlug": "passkeys-remove-or-recover",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/web/src/pages/profile/passkeys.tsx, apps/web/src/i18n/messages/en.json, apps/api/src/pages/api/me/passkeys/[id].ts, apps/api/src/lib/passkeys/assertion.ts, apps/api/src/lib/passkeys/reset.ts, apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/auth/reset-password-code.ts, apps/api/src/lib/notifications/catalog.ts, apps/mobile/src/profile/PasskeysSection.tsx and apps/mobile/src/i18n/messages/en.json. No passkey was renamed, removed or reset against production, and the mobile app was not run on a device.",
  "related": [
    "hc-passkeys",
    "hc-sessions-lost-device-response",
    "hc-password-reset"
  ],
  "keywords": [
    "remove passkey",
    "rename passkey",
    "lost phone passkey",
    "stolen device",
    "passkey removed after reset"
  ]
}
---
Your passkeys are listed under **Profile → Password & 2FA** in the **Passkeys** section. From there you can give one a clearer name or take it off your account. Removing a passkey only stops it from signing in. Your password, Google, GitHub or Apple sign-in and two-factor settings stay as they are.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" alt="Four panels show finding a passkey in Password &amp; 2FA, renaming it, removing a lost device's passkey, and adding one on the new device." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Remove a lost device's passkey first, then sign out its sessions and add a passkey on the new device. <a class="workflow-map-full" href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Steps: rename a passkey

1. Open [Password & 2FA](https://app.dosya.dev/profile/password) on the web.
2. Find the passkey in the **Passkeys** list and select **Rename**.
3. In **Rename passkey**, type the new name. It can be up to 60 characters.
4. Select **Save** and look for **Passkey renamed**.

Renaming is only on the web. The mobile app shows the list but has no rename button.

## Steps: remove a passkey

1. Open **Password & 2FA** and find the passkey in **Passkeys**.
2. Select **Remove**. On a phone, tap **Remove** on the passkey's row.
3. The **Are you sure?** dialog names the passkey and says it will no longer be able to sign in. Select **Remove** to confirm.
4. Look for **Passkey removed**. The passkey leaves the list.

We send a notice titled **A passkey was removed from your account**. If you did not remove it, change your password straight away.

Removing it from dosya does not delete it from your device or password manager. You can delete the leftover entry there yourself. It can no longer sign in to dosya either way.

## If you lose a device or replace it

Check the passkey's row first. A **Synced** badge means your password manager backs it up. You can usually still sign in with it from another device that uses the same manager. A passkey without that badge lived only on the lost device.

1. **Sign in another way.** Use your email and password, **Continue with Google**, **Continue with GitHub** or **Continue with Apple**, or a synced passkey on another device. If you have two-factor turned on, you still need your code or a recovery code for those methods.
2. **Remove the lost passkey.** Open **Password & 2FA** and remove the one named after the missing device. Its **Last used** date can help you spot it.
3. **End the old sessions.** A lost device may still be signed in. Follow [Secure Dosya after losing a signed-in device](/account/sessions-lost-device-response) to sign it out.
4. **Add a passkey on your new device.** See [Add a passkey and sign in with it](/account/passkeys).

## If you cannot sign in at all

If the lost device held your only way in, reset your password from the sign-in page. The steps are in [Signing in and resetting a forgotten password](/account/reset-password).

A password reset removes every passkey on your account, not just the lost one. We do this so a passkey someone else added cannot outlive the reset. We send a notice titled **Your passkeys were removed**. Once you are back in, add new passkeys on the devices you still have.

## Expected result

The lost or unwanted passkey no longer appears in **Passkeys** and cannot sign in. Your other passkeys keep working unless you reset your password.

## Troubleshooting

- **The passkey could not be removed.** or **The passkey could not be renamed.** Reload the page and try again.
- **Passkey not found** means it was already removed, perhaps from another device. Reload the list.
- If a removed passkey still appears in your device's sign-in prompt, that is the copy in your password manager. Choosing it shows **We couldn't sign you in with that passkey. Try again or use another sign-in method.** Delete it from the password manager.

## Related guides

- [Add a passkey and sign in with it](/account/passkeys)
- [Secure Dosya after losing a signed-in device](/account/sessions-lost-device-response)
- [Recovering access when a second factor is unavailable](/account/two-factor-recovery)
