---
{
  "articleId": "hc-plan-choose",
  "locale": "en",
  "revision": 7,
  "title": "Choose a plan for your storage needs",
  "summary": "Compare current Dosya plan capacities, prices and operational limits, then choose a billing interval using the live catalog before checkout.",
  "category": "account",
  "articleSlug": "choose-plan",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Locally verified against apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/lib/plans.ts, and apps/api/src/lib/addons.ts on 2026-10-14. Production catalog and checkout were not exercised. Prices, plan sizes and the end of storage add-on sales to new buyers were source-checked on 2026-11-02 against apps/api/src/lib/plans.ts and apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-free-plan",
    "hc-storage-usage",
    "hc-plan-upgrade-storage",
    "hc-plan-cancel-downgrade"
  ],
  "keywords": [
    "choose plan",
    "storage plan",
    "billing plan",
    "storage headroom",
    "plan comparison",
    "cloud storage"
  ]
}
---
Use the live plan chooser because Dosya loads active plans and prices from the billing catalog. The static fallback capacities are Free 5 GB, Starter 100 GB, Plus 500 GB, Pro 1 TB, Business 2 TB, and then 4 TB, 6 TB, 8 TB, 10 TB and 20 TB.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/choose-plan-workflow-map-2026-10-14.webp" alt="Plan chooser showing active tier cards, monthly or yearly interval, included storage, and the review-cart path." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Compare the live plan cards and operational limits, then review the selected interval and amount before Stripe authorization. <a class="workflow-map-full" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Steps

1. Open **Billing** and read owned-workspace usage plus **Total limit**.
2. Select **Choose a plan** without a subscription, or **Change plan** with one. Compare the cards and their included storage.
3. Switch between monthly and yearly only when the selected catalog item supports that interval. The cart uses the shown interval for both plan and add-ons.
4. Account for plan-specific operational limits in addition to storage. Current fallbacks allow 1/3/10/25/unlimited WordPress sites from Free through Business, with backup retention ceilings of 7/30/90/180/365 days. The 4 TB to 20 TB sizes have the same limits as Business.
5. Review the cart, promotion result, and live amount before continuing to Stripe or applying an existing-subscription update.

Current fallback monthly prices are $1.49 Starter, $2.49 Plus, $4.49 Pro, $6.99 Business, $12.99 for 4 TB, $19.49 for 6 TB, $25.99 for 8 TB, $32.49 for 10 TB and $64.99 for 20 TB; yearly figures are $14.99, $24.99, $44.99, $64.99, $129.99, $194.99, $259.99, $324.99 and $649.99. In the EU, checkout charges euros: €1.49, €2.49, €3.99, €6.49, €11.99, €17.99, €23.99, €29.99 and €59.99 a month, or €14.99, €24.99, €39.99, €59.99, €119.99, €179.99, €239.99, €299.99 and €599.99 a year. Paying yearly saves 16% compared with paying monthly, and 22% on Business. Existing subscriptions move to the new, lower price at their next renewal, with no proration. Treat the chooser as authoritative because administrators can change active catalog values.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Storage breakdown listing base plan, extras, referral credit, and Total limit for capacity planning." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Use the ledger to calculate how much base capacity the new tier must provide after all separate contributions are counted. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Open full-size screenshot</a>.</figcaption></figure>

## Expected result

The selected tier covers present usage and expected growth, and checkout clearly states the interval and charge before payment authorization.

A plan below current usage does not remove data, but the resulting over-limit account cannot accept new uploads. Storage add-ons are no longer sold to new buyers, so choose a bigger size when you need more space.

## Related guides

- [Estimate storage before upgrading](/account/plan-estimate-storage-upgrade)
- [Upgrade a plan or add storage](/account/upgrade-storage)
