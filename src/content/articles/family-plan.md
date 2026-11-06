---
{
  "articleId": "hc-family-plan",
  "locale": "en",
  "revision": 1,
  "title": "Set up and manage a Family plan",
  "summary": "Share a paid storage pool with family members, manage five included places and invitations, review usage, and understand what happens when someone leaves.",
  "category": "account",
  "articleSlug": "family-plan",
  "status": "published",
  "lastReviewed": "2026-10-15",
  "verification": "Source-reviewed on 2026-10-15 against the current Billing Family plan card, family API routes and tests, family storage-pool logic, checkout guard, and migrations 0401 and 0402. No invitation, removal, purchase, or production family change was performed.",
  "related": ["hc-plan-choose", "hc-plan-upgrade-storage", "hc-free-plan", "hc-billing-request-refund"],
  "keywords": ["Dosya family plan", "family cloud storage", "share storage with family", "family storage plan", "invite family member", "shared cloud storage"]
}
---
Every paid Dosya plan can share its storage allowance and bill with family members. The payer receives **five included** family places; the payer does not consume one of those places. Extra family places can be purchased from Billing when the subscription supports them, up to the limit shown in the purchase dialog.

Each participant keeps a separate Dosya account. The Family card states the privacy boundary directly: **“Your files stay private; only the storage pool and the bill are shared.”** Membership does not grant relatives access to one another’s workspaces or files.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-light-href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/family-plan-workflow-map-2026-10-15.webp" alt="Family-plan workflow showing payer eligibility, invitation, shared usage review, and safe member removal or departure." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use the Members view for places and invitations, then check Usage before adding or removing anyone from the shared pool. <a class="workflow-map-full" href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-light-href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Steps: invite and verify a member

1. Sign in as the paying account, open **Billing**, and find the **Family plan** card.
2. Open **Members** and check the “places used” count. Pending invitations count toward the available limit.
3. Enter the recipient’s account email and choose **Invite**. The invitation expires after seven days.
4. Ask the recipient to open the invitation while signed in with the matching verified email and accept it.
5. Return to **Members** and confirm that the row is active rather than **Invited**; use **Usage** to see each person’s contribution to the shared total.
6. Verify that both accounts report the same family storage pool while each person can see only content their own workspace permissions allow.

## Payer controls

The payer can resend a pending invitation, revoke it, or remove an active member. A place remains occupied while its invitation is pending. When all included places are occupied, remove a member or revoke an unused invitation before adding someone else.

If eligible, **Purchase more family spots** opens the add-on dialog. The catalog allows up to ten extra places, and the Family card shows included and extra counts separately. If a subscription ends while the family is over capacity, nobody is removed automatically; new invitations wait until the count is within the current limit or capacity is restored.

Removing an active member returns that account to Free. The member’s files are not transferred to the payer and are not deleted during removal. Check **Usage** before acting so the person knows whether their own stored total exceeds the Free allowance.

## Member controls and consequences

A member sees the badge **Shared with you** and can choose **Leave family plan**. The confirmation explains that the account returns to the Free plan with **5 GB**. Nothing is deleted at departure, but uploads pause if that member stores more than 5 GB until they reduce use or choose a paid plan.

A current member cannot buy a separate plan until leaving. Checkout returns **“Leave the family plan before buying a plan of your own”** when membership still points to the payer’s pool.

Ending or refunding the payer’s subscription also sends active members back to Free-plan rules. Review [the refund consequences](/account/request-refund) before reversing a recent family subscription payment.

## Expected result

The payer sees the accepted account as active in Members, both parties see the shared pool total, and neither account gains access to the other person’s private files.

## Troubleshooting

**The invitation says it expired.** The recipient must ask the payer to resend it; the refreshed link receives a new seven-day window.

**The form says the person is already in a family.** One account can belong to only one family pool. They must leave the existing family before joining another.

**Invite is disabled.** Check whether every place is occupied, an invitation is still pending, the family is over capacity, or the payer’s paid plan ended.

**Usage looks higher than the payer’s files.** The number includes stored data from the payer and every active member in the family pool.

## Related guides

- [Choose a plan for your storage needs](/account/choose-plan)
- [Upgrade a plan or add storage](/account/upgrade-storage)
- [Understand Free-plan allowances](/account/free-plan-allowances)
- [Request a refund and understand what changes](/account/request-refund)

