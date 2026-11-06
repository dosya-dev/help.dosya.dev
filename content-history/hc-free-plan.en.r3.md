---
{
  "articleId": "hc-free-plan",
  "locale": "en",
  "revision": 3,
  "title": "Understanding Free-plan allowances",
  "summary": "Understand Free storage, protocol transfer, share-link, workspace, member and retention allowances, where to check usage and what happens when a limit is reached.",
  "category": "account",
  "articleSlug": "free-plan-allowances",
  "status": "published",
  "lastReviewed": "2026-10-12",
  "verification": "Reviewed the production Fair use on the Free plan page and pricing page on 2026-10-12 and checked the current local web-app storage indicator. The published table confirmed 5 GB permanent base storage, referral storage, credential transfer and concurrency allowances, API-key and webhook counts, share-link download and active-link allowances, owned workspace and member counts, all 46 location choices, and Free retention windows. Paid-plan prices were deliberately not copied because the live pricing page is the current source. Narrow protocol-limit correction source-checked on 2026-10-22 against apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/usage/plan-limits.unit.test.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/pages/s3/[...path].byte-metering.unit.test.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/webdav/[...path].byte-metering.unit.test.ts, apps/api/src/lib/plans.ts and src/pages/fair-use.astro. Confirmed plan call/concurrency exemptions for WebDAV/S3/SFTP, preserved explicit key/role and daily-egress constraints, and visually inspected the historical public table capture. The published 2026-10-12 table is retained only as a dated policy snapshot. The production plan catalog and live protocol behavior were not queried. The full-article lastReviewed date is unchanged. Narrow feature-availability correction source-checked on 2026-10-26 against the pricing comparison, branding entitlement, family invitation and support-chat gate. Corrected the all-features claim in the opening and FAQ, including the distinction between sharing a paid family plan and joining one on Free. Live-chat availability follows the published paid-plan policy and the rollout gate, not a newly queried production setting. Historical policy snapshots and the full-article review date are unchanged.",
  "related": [
    "hc-create-account",
    "hc-create-link",
    "hc-create-workspace-region",
    "hc-api-key"
  ],
  "keywords": [
    "free plan",
    "5 GB storage",
    "fair use",
    "daily transfer limit",
    "share link limit",
    "workspace limit",
    "member limit",
    "API allowance",
    "retention"
  ]
}
---
The Free plan is permanent and starts with 5 GB of storage. It has no card requirement, expiry or countdown. Referrals can add 5 GB each for up to five referrals, giving up to 25 GB of additional storage under the current published policy.

Free includes the apps, API, WebDAV, S3, SFTP, share links and Vault, with allowances for transfers, object counts, team size and history retention. Workspace branding and sharing your storage with family members require a paid plan. You can join someone else's family plan while on Free. The current [pricing page](https://dosya.dev/pricing/) lists live chat for paid plans and support tickets for every plan. Check the live [Fair use page](https://dosya.dev/fair-use/) before designing an automated or high-volume workflow because allowances can change after this guide's review date.

## Before you start

- Confirm that the active workspace shown in the web app is the one whose storage you want to inspect.
- Separate **storage used** from **data transferred**. A 2 GB file stored once uses about 2 GB of storage; downloading or transferring it later can count against a daily transfer allowance without creating another stored copy.
- Separate direct app use from a credential. Credential byte allowances and public share-link account allowances are different counters. Current WebDAV, S3 and SFTP code exempts protocol calls and concurrency from plan ceilings; explicit key or role limits still apply.
- Use the live [pricing page](https://dosya.dev/pricing/) for current paid-plan capacity and price.

## Steps: check which allowance applies

1. Open the web app and read the active workspace name at the top of the sidebar.
2. Check the storage indicator at the bottom of the sidebar for that workspace's used and available capacity.
3. Identify the action that stopped: an API or protocol transfer, a share-link download, creation of a key or link, a workspace invitation, or access to older history.
4. Match it to the table below and read whether the allowance resets, frees when an item expires or is removed, or requires a different plan.
5. Read the message shown by Dosya before retrying. A daily allowance resumes after its window resets; an object cap usually requires an old object to be removed or allowed to expire.

<figure class="help-screenshot">
  <a href="/screenshots/web-app-navigation-2026-10-12.webp"><img src="/screenshots/web-app-navigation-2026-10-12.webp" alt="Dosya web dashboard with the active workspace and its storage indicator at the bottom of the sidebar." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Check the workspace name above the sidebar and its storage indicator near the lower-left corner. Storage is scoped to the active workspace. <a href="/screenshots/web-app-navigation-2026-10-12.webp">Open full-size screenshot</a>.</figcaption>
</figure>

## Published Free allowances: reviewed snapshot

The following public-policy values were reviewed on 2026-10-12. They are a dated snapshot, not a guarantee that every legacy transfer limit is enforced unchanged. Read the implementation distinction below before diagnosing a protocol refusal:

| Area | Free allowance | What frees or resets it |
| --- | --- | --- |
| Base storage | 5 GB, permanent | Delete data you no longer need, empty trash when appropriate, add referral storage or change plan. |
| Referral storage | 5 GB per referral, up to 5 referrals | Added capacity is governed by the referral program; see the account's referral screen for status. |
| API, WebDAV and S3 per credential: published snapshot | 60 requests per minute, 5 GB transfer per day, 2 concurrent transfers in the reviewed public table | The protocol call/concurrency exemptions below supersede that legacy operational summary. Byte ceilings use the active plan catalog. |
| API keys | 3 | Delete a key that is no longer used, then create another. |
| Webhook endpoints | 3 in total | Delete an unused endpoint, then create another. |
| Share-link downloads | 10 GB per day per account | The daily window resets. Visitors see a temporary busy page after the allowance is used. |
| Active share links | 5 at a time, each for up to 7 days | Revoke an unused link or wait for one to expire. |
| Workspaces you own | 3 | Existing workspaces remain. Ownership of another person's workspace does not count unless you own it. |
| Members in each workspace | 5 including you | Remove an unneeded member or change plan. Membership in someone else's workspace is not part of the three-workspace ownership cap. |
| Storage locations | All 46 published locations | Choose at workspace creation; the plan does not reduce the catalog. |
| Version history | 7 days and the newest 10 versions by default | Scheduled cleanup removes older versions; the current file version remains. Workspace policy can affect the version-count cap. |
| Trash | 7 days | Deleted files are permanently removed after the retention window. |
| Activity history | 7 days | Older activity leaves the visible retention window. |

<figure class="help-screenshot">
  <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Dosya fair-use comparison table listing Free and paid-plan allowances for transfers, links, teams and retention." width="704" height="657" loading="lazy" decoding="async" /></a>
  <figcaption>This inspected 2026-10-12 capture preserves the published policy table. Its 60-request and two-transfer row is a historical policy snapshot, not proof that current WebDAV or S3 requests receive those plan ceilings. Read the implementation note below. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Open full-size screenshot</a>.</figcaption>
</figure>

## Current protocol enforcement

The source checked on 2026-10-22 treats WebDAV, S3 and SFTP differently from ordinary REST: a plan ceiling does not constrain protocol request counts or concurrent transfers. An explicit per-key or per-role request or concurrency limit still applies. Plan daily-egress ceilings also remain effective on those protocols, and the gateway’s independent abuse throttle is separate. The byte ceiling is loaded from the active plan catalog; a static fallback value is not evidence of the currently configured production allowance.

A current S3 or WebDAV refusal must therefore be read on its own terms. The legacy public table’s 60 requests per minute and two concurrent transfers are not a valid diagnosis by themselves. Use the specific key/role or throttle message and Retry-After when provided.

## What happens when an allowance is reached

Fair-use transfer allowances pause further work instead of slowing every transfer. Requests over a limit are refused until its time window resets, and a share link can show a temporary busy page. A transfer already in flight is allowed to finish. Reaching a transfer allowance does not delete files or revoke the credential.

Count limits behave differently. At three API keys, for example, existing keys keep working but another cannot be created until one is deleted or the plan changes. At five active Free share links, existing links remain active; revoke one or wait for expiry before creating another.

Retention is scheduled cleanup, not a usage counter. A Free file version older than the retention window can be removed automatically, trash is permanently emptied on its schedule, and old activity leaves the visible history. The current version of a live file is not removed by version-history cleanup.

## No egress fee does not mean unlimited Free transfer

Dosya does not add a per-gigabyte egress charge to your bill. The Free plan still has documented daily fair-use allowances for API or protocol credentials and public share-link downloads. When one is reached, work pauses until the relevant window resets; it does not produce a surprise transfer charge.

Paid plans currently show no default plan metering for API, WebDAV and S3, and unmetered share-link downloads. General abuse and safety rate limits can still apply to every plan. Check the developer reference for a protocol workload and contact support before treating a personal storage account as a public distribution backend.

## Expected result

You can identify whether storage capacity, a time-based transfer allowance, an object count or a retention window explains the behavior. You know where the current workspace storage is shown and whether to wait for a reset, remove an unused item, restore something still inside retention or review the live paid plans.

## Limits and review date

This guide preserves the public policy reviewed on 2026-10-12 and adds a narrow implementation check dated 2026-10-22. The [Fair use page](https://dosya.dev/fair-use/) and [pricing page](https://dosya.dev/pricing/) describe public policy, while the current protocol code distinguishes plan ceilings from explicit access limits. Exact active byte limits, reset timing and the relevant counter come from the loaded plan catalog and product response; this source review did not query a production plan catalog. Do not assume that creating another credential changes an account-level share allowance.

## Troubleshooting

**An upload says there is not enough storage.** Check the active workspace and its sidebar indicator. Remove unneeded data, review trash and stored versions, or add capacity. Switching workspace changes which capacity is displayed.

**An API, WebDAV or S3 client receives a rate-limit response.** Stop automatic rapid retries and read the exact refusal. WebDAV, S3 and SFTP do not receive plan request-count or concurrency ceilings, but explicit key/role limits, daily egress ceilings and independent abuse throttles can still refuse work. REST can also receive the plan ceilings loaded for that surface. Follow Retry-After when supplied, reduce parallelism for an explicit concurrency refusal, and wait for the appropriate byte window rather than assuming every 429 is a 60-request Free-plan limit.

**A public share link shows a temporary busy page.** The account may have served its 10 GB daily Free share-link allowance. The link and source file remain intact; visitors can return after the daily window resets.

**Dosya will not create another share link.** Free allows five active links at a time. Revoke an unused link or wait for its expiry. Free links can last up to seven days.

**Dosya will not create another workspace or invite another member.** Free currently allows ownership of three workspaces and five members per workspace including the owner. Reaching a cap does not remove existing workspaces or members.

**An old version, deleted file or activity entry is missing.** Check the applicable seven-day Free retention window. Restore items before the deadline; expired history cannot be brought back by changing plan after cleanup.

## Frequently asked questions

### Does the Free plan expire?

No. The published Free plan is permanent, starts with 5 GB and does not require a card.

### Are features disabled on Free?

Some features need a paid plan. These include workspace branding and sharing your storage with family members. Free users can still join someone else's family plan. The current pricing page lists live chat for paid plans; support tickets are available on Free too. Free also has lower allowances and shorter retention. Check the [current plan comparison](https://dosya.dev/pricing/) before choosing.

### Will Dosya charge me after I transfer too much data?

No per-gigabyte egress charge is added. The relevant Free allowance pauses further requests or downloads until it resets.

### Does joining someone else's workspace use one of my three owned workspaces?

No. The published cap is on workspaces you own.

## Related guides

- [Creating an account and verifying your email](/account/create-and-verify-account)
- [Creating a sharing link](/sharing/create-link)
- [Creating a workspace and choosing its storage location](/workspaces/create-and-choose-region)
- [Creating and protecting an API key](/developers/api-key)
