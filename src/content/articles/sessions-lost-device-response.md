---
{
  "articleId": "hc-sessions-lost-device-response",
  "locale": "en",
  "revision": 7,
  "title": "Secure Dosya after losing a signed-in device",
  "summary": "Secure Dosya from a trusted device after a phone or computer is lost by changing the password, revoking credentials, and checking 2FA right away.",
  "category": "account",
  "articleSlug": "sessions-lost-device-response",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "Source-verified locally against apps/api/src/pages/api/me/password.ts, apps/api/src/pages/api/me/sessions/index.ts, and apps/api/src/pages/api/me/sessions/[id].ts. Production session behavior was not exercised. Narrow source correction checked 2026-10-23 against apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts and apps/api/src/lib/kv-cache.ts. Qualified password-change revocation by cache propagation and caller-linked credential preservation. Existing full-article review date and captures retain their original scope. No production account action was performed. Narrow source correction checked 2026-10-23 against apps/api/src/pages/api/me/sessions/index.ts and apps/api/src/pages/api/me/password.ts. Verification now uses the trusted device’s refreshed sessions list, with rejection testing only on another available controlled device; access to the lost hardware is not required. Existing full-article review date and captures retain their original scope. No production action was performed.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "sessions lost device response",
    "Active-session management details",
    "Dosya help",
    "secure cloud storage"
  ]
}
---
Use a device you still control. A password change keeps the caller credential and its directly linked same-device credentials, revokes the other browser and mobile credentials, and starts cache invalidation. Another worker isolate or edge cache can briefly retain cached authorization. From the trusted device, refresh **Profile → Sessions** and confirm the lost device’s credential is absent. If a separate device you still control was also revoked, test a fresh authenticated request there after invalidation settles; do not assume you can access the lost hardware to test it.

<figure class="help-screenshot"><a href="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp" alt="Lost-device response map from trusted-browser password change through session revocation, replacement 2FA, and remote erase." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>The response order preserves the trusted caller, ends other Dosya credentials, replaces the lost factor, and addresses local device copies separately. <a href="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp">Open full-size screenshot</a>.</figcaption></figure>

## Steps

1. Sign in on a trusted browser. If the lost device held your authenticator, use one unused recovery code.
2. Open **Profile → Password & 2FA → Change password**. Enter the current password and a new password of at least 8 characters; it must differ from the current one.
3. Confirm **Password changed — Your password has been updated.** Dosya deletes other web sessions, revokes other mobile credentials, and starts invalidating their caches while preserving the caller and its linked local credentials.
4. Open **Profile → Sessions**. If more than one credential remains, select **Revoke all other sessions** and wait for **Sessions revoked — You are now signed out everywhere else.**
5. For a lost authenticator phone, re-enroll on the replacement and regenerate recovery codes after confirming access.
6. Check security notifications for password, session, sign-in, or email changes. Contact support if an identity change was not yours.
7. Use the device vendor's remote-lock and erase tools for local files; Dosya cannot wipe the hardware.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Active sessions page showing two Unknown device rows, Firefox and Brisbane metadata, one Current badge, and Revoke all other sessions." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>The visible page presents a bulk-revocation button above two browser credentials and marks the lower one Current. <a href="/screenshots/sessions-review-2026-10-10.webp">Open full-size screenshot</a>.</figcaption></figure>

Revocation cannot retract files already downloaded to the lost device. After cache invalidation settles, the deleted cookie or revoked token cannot authorize a fresh authenticated request.

## Expected result

The trusted caller and its directly linked local credentials stay signed in. Other browser and mobile credentials are revoked and absent from a refreshed sessions list on the trusted device. After cache invalidation settles, their old credentials cannot authorize fresh requests; testing the lost hardware is not required. Replacement 2FA works and old recovery codes no longer grant access after regeneration.

## Related guides

- [Review active sessions](/account/sessions)
- [Revoke other sessions](/account/revoke-other-sessions)
