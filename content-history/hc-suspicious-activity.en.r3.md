---
{
  "articleId": "hc-suspicious-activity",
  "locale": "en",
  "revision": 3,
  "title": "Responding to suspicious account activity",
  "summary": "Contain an unfamiliar sign-in or account change by securing email, changing the password, revoking sessions and keys, reviewing activity and contacting support.",
  "category": "account",
  "articleSlug": "suspicious-activity",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "Reviewed current password, session, API-key, workspace activity and private-support controls against the local current app and related automated tests on 2026-10-12. This is a containment workflow, not a guarantee of forensic completeness. Visual and repeated copy reviewed against this guide’s existing task instructions and screenshot subject; migration: apps/help/scripts/rewrite-task-copy.mjs. No product behavior or image assets changed. Narrow source correction checked 2026-10-23 against apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts and src/pages/contact.astro. Qualified cache propagation and caller-linked credential preservation where applicable, aligned web revocation and signed-out contact instructions, and distinguished the three-step TOTP window from clock-offset tolerance. Existing full-article review date and captures retain their original scope. No production account action was performed.",
  "related": [
    "hc-sessions",
    "hc-api-key",
    "hc-workspace-activity",
    "hc-contact-support"
  ],
  "keywords": [
    "suspicious activity",
    "account compromise",
    "lost device",
    "revoke session",
    "rotate API key",
    "security incident"
  ]
}
---
If a sign-in, password-reset message, API action or workspace change is unfamiliar, secure the account from a trusted device. Preserve useful details without delaying containment or exposing secrets.

## Before you start

- Use a device you trust and secure the email account connected to Dosya.
- Record the time, visible action and affected workspace or resource. Do not copy passwords, one-time codes, recovery codes, API-key secrets or private links.
- If you cannot sign in, use the password and second-factor recovery guides first.

## Steps: contain the account

1. Change the Dosya password from **Profile → Password & 2FA**. If locked out, request a password reset.
2. Confirm two-factor authentication is enabled and replace recovery codes if they may have been exposed.
3. Open **Profile → Sessions** and identify **Current**. The web page has no individual revoke control; use **Revoke all other sessions** to end other credentials while preserving the caller and its directly linked local credentials. After cache invalidation settles, refresh the list and, if another controlled device is available, verify refusal with a fresh authenticated request there.
4. Open **Profile → API keys**. Revoke unrecognized or potentially exposed keys first, including keys stored on a lost device. Create replacement access only for integrations you still trust; API authorization caches can briefly retain old access while invalidation settles.
5. Review connected integrations and AI apps. Disconnect anything unfamiliar.
6. For each important workspace, open **Activity** and filter around the relevant time, member and action.
7. Check members, invitation links, share links and file requests for unexpected access.
8. Contact private support with redacted evidence when the source or impact is unclear.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Dosya active sessions list showing current and other signed-in devices with controls for reviewing account access." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Review signed-in devices first and revoke sessions you do not recognize. Session revocation does not replace API-key rotation. <a href="/screenshots/sessions-review-2026-10-10.webp">Open full-size screenshot</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Dosya API key list showing named credentials and management controls for reviewing and revoking programmatic access." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Review API keys separately. Revoke and replace any credential that could have been copied from the affected device or service. <a href="/screenshots/api-key-listed-2026-10-10.webp">Open full-size screenshot</a>.</figcaption></figure>

## Expected result

After cache invalidation settles, revoked sessions and credentials no longer authorize fresh requests. Password sign-ins require the changed password, and an enrolled second factor still applies. Linked OAuth sign-in methods remain separate. Workspace activity and current resource state give you a bounded view of recorded actions to include in a support case.

## Limits and investigation boundaries

- Session revocation does not revoke API keys, and API-key revocation does not end browser sessions.
- Password changes do not undo file, link, member or settings changes already completed.
- The activity log records supported events and metadata; it is not a file-content inspection tool or complete forensic guarantee.
- IP geolocation can reflect a VPN, proxy, carrier or corporate gateway.
- Vault keys and unlock state have separate recovery and destruction boundaries.
- Never post incident evidence containing private URLs, IP addresses or account identifiers publicly.

## Troubleshooting

**I cannot access the account.** Secure the email inbox, reset the password and use a saved recovery code if authenticator 2FA is enabled.

**I lost a device.** From a trusted device, revoke other sessions, revoke potentially exposed keys stored on the lost device, disconnect unfamiliar integrations and review recent workspace activity. Verify the revoked credential is absent from the refreshed list; testing the lost hardware is not required.

**An unfamiliar member joined.** Revoke active invitation links, remove the member, review role and folder changes, and preserve the activity timestamps.

**Files or settings changed.** Use the appropriate restore or administration workflow. The activity log itself does not reverse changes.

**Support needs evidence.** Provide the approximate time, account email, workspace name, action, outcome and any request or session ID through [private support](https://app.dosya.dev/support). Keep all secrets out of the ticket.

## Related guides

- [Reviewing active sessions](/account/sessions)
- [API key management](/developers/api-key)
- [Reading workspace activity and audit details](/workspaces/activity)
- [Contacting support with useful information](/troubleshooting/contact-support)
