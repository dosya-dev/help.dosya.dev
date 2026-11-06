---
{
  "articleId": "hc-billing-request-refund",
  "locale": "en",
  "revision": 1,
  "title": "Request a refund and understand what changes",
  "summary": "Request an eligible Dosya refund from Billing, review every charge included, and prepare for the immediate return to Free-plan storage rules.",
  "category": "account",
  "articleSlug": "request-refund",
  "status": "published",
  "lastReviewed": "2026-10-15",
  "verification": "Source-reviewed on 2026-10-15 against apps/web/src/pages/billing.tsx, apps/web/src/components/billing/refund-dialog.tsx, apps/api/src/pages/api/billing/refund.ts, and src/pages/terms-of-service.astro. No payment, refund, subscription cancellation, or production account change was performed.",
  "related": ["hc-plan-cancel-downgrade", "hc-free-plan", "hc-contact-support", "hc-family-plan"],
  "keywords": ["Dosya refund", "cloud storage refund", "request refund", "14 day refund", "subscription refund", "billing refund"]
}
---
Dosya offers a full refund for a paid plan or storage package within **14 days of the payment**, including a renewal payment. An eligible account can complete the request on **Billing** without waiting for support. The refund ends the paid plan immediately, so read the impact summary before confirming it.

The refund covers the recent eligible charges shown in the confirmation dialog. Money returns to the **original payment method in 5 to 10 business days**. A purchase made through a reseller such as Gumroad must be refunded through that reseller.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" data-light-href="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/billing-request-refund-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-request-refund-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" alt="Four-stage refund map showing Billing eligibility, charge review, immediate plan end, and payment return timing." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Review the listed charges and the immediate Free-plan consequences before choosing the destructive refund button. <a class="workflow-map-full" href="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" data-light-href="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/billing-request-refund-workflow-map-2026-10-15-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Steps: request the refund

1. Sign in to the account that paid for the plan, then open **Billing**.
2. Find the current subscription card and choose **Request refund**. If the page instead says **Contact support for a refund**, use that link because the self-serve action is unavailable.
3. In **Refund [total] and end your plan?**, compare each date, description, and amount with the payments you expect to reverse.
4. Read the storage, Trash, family, and payment-timing notices in the dialog. Choose **Keep my plan** if any consequence needs review.
5. Choose **Refund [total]** once. Leave the dialog open while the request is processing; a partial result disables another click.
6. Reload Billing after completion and confirm that the paid plan ended, then check the original payment method during the stated 5 to 10 business-day window.

## What changes immediately

Your account returns to the Free plan with **5 GB** of storage. Existing files are not deleted merely because the plan ends. If the account stores more than 5 GB, uploads pause until you remove enough stored data or purchase capacity again. Items already in Trash become subject to the Free plan rule and are removed when older than **7 days**.

Active family members return to their own Free plans when the payer refunds the shared subscription. Their files remain in their accounts, but each person must work within the 5 GB Free allowance. Review [how the Family plan works](/account/family-plan) before refunding an account that pays for other people.

Self-serve refund is available **once**. After the 14-day window, payments are generally non-refundable except where law requires otherwise, and Dosya does not provide partial credits for unused time under the published terms.

## Error handling

If some charges refund but the full operation cannot finish, the service can show: **“Part of your refund could not be processed. We have been notified and will finish it within one business day.”** Do not submit a second refund request. Save the message and the charge list, refresh Billing, and contact support if the state remains unresolved after that period.

If the money moves but the subscription cannot be ended automatically, the page refreshes its billing state and directs you to support. Include the account email, the date and amount shown, and the exact error; never send full card details.

## Expected result

Billing shows that the paid subscription has ended, the account uses its current Free entitlement, and the eligible charge total is returning to the payment method originally used.

## Frequently asked questions

### Does cancelling a subscription issue a refund?

No. A scheduled cancellation keeps the plan active through its paid period. **Request refund** is a separate action that reverses eligible recent payments and ends the plan now.

### Can support send the refund to another card?

The normal refund goes to the original payment method. Bank processing determines when it appears within the stated window.

## Related guides

- [Cancel or downgrade without losing track of files](/account/cancel-or-downgrade)
- [Understand Free-plan allowances](/account/free-plan-allowances)
- [Contact support with useful information](/troubleshooting/contact-support)
- [Set up and manage a Family plan](/account/family-plan)

