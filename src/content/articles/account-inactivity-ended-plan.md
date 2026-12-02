---
{
  "articleId": "hc-account-inactivity-ended-plan",
  "locale": "en",
  "revision": 2,
  "title": "What happens to an inactive account or an ended plan",
  "summary": "Not signing in does not delete your account. See what happens when a paid plan ends or a payment fails, and how to keep a copy of your files.",
  "category": "account",
  "articleSlug": "inactive-account-ended-plan",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against src/pages/terms-of-service.astro (sections 5.2, 5.3, 5.4, 16.4), src/pages/privacy-policy.astro (section 6), src/lib/faq-data.ts, src/pages/lifetime.astro, apps/api/src/lib/plans.ts (getEffectivePlan), apps/api/src/pages/api/billing/webhook.ts, apps/api/src/pages/api/billing/cron.ts and apps/api/src/lib/account/preview.ts. No live cancellation, failed payment, refund or downgrade was run for this guide, and App Store or Google Play plan endings were not checked.",
  "related": [
    "hc-plan-cancel-downgrade",
    "hc-account-data-export",
    "hc-account-deletion"
  ],
  "keywords": [
    "inactive account",
    "account deleted if I don't log in",
    "stop paying",
    "plan ended",
    "failed payment",
    "lifetime plan",
    "data retention"
  ]
}
---
Your account does not expire because you stop signing in. If a paid plan ends, the account falls back to Free limits, and your files stay where they are.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-light-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" alt="Four panels show that inactivity does not delete an account, an ended plan returns to Free, uploads pause over the limit, and how to export your data." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nothing is deleted when a plan ends; export a copy any time from <strong>Privacy</strong>. <a class="workflow-map-full" href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-light-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## If you don't sign in for a long time

We do not delete accounts or files because nobody has signed in. This is true for Free and paid accounts alike. Our terms promise that if we ever change this, we will email you at least 30 days in advance.

The Free plan has no end date. You keep its 5 GB for as long as you want the account.

## When you cancel a paid plan

1. Open **Billing** and select **Cancel subscription**, then confirm.
2. The plan and its storage keep working until the end date that **Billing** shows.
3. After that date, your old storage limit stays for another 14 days.
4. When those 14 days are over, the account moves to Free limits.

Changed your mind? Select **Resume subscription** before the end date and nothing changes.

A refund works differently. When we refund a payment, the plan it paid for ends right away and the account moves to Free limits. Your files are still kept.

## When a payment fails

If a renewal charge fails, **Billing** shows the subscription as past due. Select **Manage payment method** and add a card that works. Do not try to buy the plan again: checkout is blocked while an invoice is unpaid.

If the charge is never paid, the subscription ends. You then get the same 14 days at your old limit, followed by Free limits.

One exception: if the first charge after a free trial fails, the plan ends at once. No money was taken, so there is no 14-day period.

## Files above the Free limit

Nothing is deleted when your usage is larger than Free allows. You can still open and download every file. What stops is uploading: new uploads pause in every workspace you own, and **Billing** shows **Over the limit**.

Uploads start again once you free up space or add storage. The [over-quota guide](/account/plan-prepare-over-quota) explains both routes.

## When files can be deleted

Files are only removed in these cases:

- **You delete them.** They stay in the trash first: 7 days on the Free plan, 30 days on paid plans. After that they are gone for good. See [trash retention](/files/trash-retention).
- **You delete your account.** We remove its files within 30 days, and you can cancel during that wait. See [delete your account](/account/delete-account).
- **We close an account for breaking our terms.** We keep the data for 14 days first. In that time you can ask for a copy or appeal by email.

Older versions of a file follow your plan's history window. The current version of each file is not affected.

## Steps: keep your own copy

Even with nothing at risk, a copy on your own disk is good practice.

1. For a few files, download them from the web app. See [download files](/uploading/download-files).
2. For everything, open **Profile** and go to **Privacy**.
3. Choose **Get a copy of your data** and select **Request it**.
4. Enter the code we email you. We then build a report plus ZIP archives of your files.
5. Download every part. The links last 7 days. The [data export guide](/account/account-data-export) has the details.

## Expected result

Your account stays open whether or not you sign in. If a plan ends, you keep every file and can still download it. Only uploads pause while you are over the Free limit.

## Is there a lifetime plan?

Not today. Our plans are paid monthly or yearly. We are measuring whether people want a pay-once plan before we decide. If you would buy one, add your name at [dosya.dev/lifetime](https://dosya.dev/lifetime/). It is free, you don't need an account, and it is not a purchase.

## Related guides

- [Cancel or downgrade](/account/cancel-or-downgrade)
- [Request an export of your account data](/account/account-data-export)
- [Delete your account](/account/delete-account)
