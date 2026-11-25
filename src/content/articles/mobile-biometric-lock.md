---
{
  "articleId": "hc-mobile-biometric-lock",
  "locale": "en",
  "revision": 7,
  "title": "Set a mobile app PIN and enable biometric unlock",
  "summary": "Protect the mobile app with a six-digit PIN, add Face ID or fingerprint unlock, choose when it locks, and recover safely if you forget the PIN.",
  "category": "account",
  "articleSlug": "mobile-biometric-lock",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Source-reviewed locally on 2026-11-08 against apps/mobile/app/security.tsx, apps/mobile/src/auth/appLock.ts, apps/mobile/src/auth/PinScreens.tsx, apps/mobile/src/auth/AppLockGate.tsx, apps/mobile/src/auth/biometric.ts, apps/mobile/src/auth/purge.ts, apps/mobile/src/i18n/messages/en.json. No physical-device test was performed. PIN setup, biometric prompts, lock timing, and forgotten-PIN recovery remain pending physical-device testing. The previous 2026-10-14 review covered the former biometric-only flow; it is not runtime verification of the current PIN flow.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "mobile app PIN",
    "Face ID",
    "fingerprint app lock",
    "forgot PIN",
    "lock after"
  ]
}
---
**App lock** protects the signed-in dosya app on this phone with a six-digit PIN. You can add Face ID or fingerprint unlock after setting the PIN. It is separate from your account password and two-factor authentication.

## Steps: set your PIN

1. Open **Settings → Security**. The screen is titled **Password & 2FA**.
2. Under **App lock**, turn on **Require a PIN**.
3. At **Choose a 6-digit PIN**, enter your new PIN.
4. At **Enter the PIN again**, enter the same PIN. If the two entries do not match, start again.
5. Select **Lock after** and choose **Immediately**, **1 minute**, **5 minutes**, **15 minutes**, or **1 hour**. The default is **1 minute**.
6. Switch to another app for at least the chosen interval, then return to dosya and enter the PIN to check the lock.

A fresh app start requires unlocking even if you chose a longer delay. You can set a PIN without biometric hardware.

## Add Face ID or fingerprint unlock

1. Enroll Face ID, Touch ID, or a supported fingerprint in your phone's settings.
2. Set a dosya PIN using the steps above.
3. Return to **Settings → Security → App lock** and turn on **Unlock with biometrics**.
4. Complete the system biometric check. The option is enabled only after a successful check.
5. Background the app for the selected lock interval and return to test it.

If the scan fails or is canceled, enter your dosya PIN. The phone's own passcode does not replace that PIN. If the biometric option is missing, check that the dosya PIN is set and a supported biometric is enrolled. Removing biometric enrollment does not remove an existing PIN lock.

An older installation that used biometric-only app lock may ask you to **Set a PIN for App lock** after a successful biometric unlock. Set and confirm the PIN there, or choose **Turn off App lock** if you no longer want it.

## Change or turn off the lock

Open **Settings → Security → App lock → Change PIN**, enter the current PIN, then enter and confirm the new one.

To turn off app lock, turn off **Require a PIN** and enter the current PIN. This also turns off biometric unlock. Signing out clears the app lock, so the next sign-in on this phone starts without the old PIN.

## If you forgot the PIN

1. On the PIN screen, select **Forgot PIN?**.
2. Read the confirmation. Continuing signs you out on this phone, turns off app lock, and clears the account's local app data, including offline copies. Files in your cloud account stay as they are.
3. Select **Sign out** only when you are ready to sign in again with your normal account sign-in method and any required two-factor authentication.
4. Sign in and set a new PIN in **Settings → Security**. Save any needed offline files again.

After ten incorrect PIN attempts, dosya signs you out on this phone and clears the app lock. Restarting the app does not reset the failed-attempt count. Use **Forgot PIN?** instead of continuing to guess.

## Expected result

Returning after the chosen lock delay asks you to unlock dosya. Your PIN works, and enabled biometrics provide another way to unlock the same signed-in app.

## Related guides

- [Sign in to dosya on mobile](/account/mobile-sign-in)
- [Review and revoke sessions](/account/sessions)
- [Switch accounts in the mobile app](/account/mobile-switch-account)
