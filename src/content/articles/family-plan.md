---
{
  "articleId": "hc-family-plan",
  "locale": "en",
  "revision": 2,
  "title": "Set up and manage a Family plan",
  "summary": "Share a paid storage pool with family members, manage five included places and invitations, reserve storage for one person, review usage, and understand what happens when someone leaves.",
  "category": "account",
  "articleSlug": "family-plan",
  "status": "published",
  "lastReviewed": "2026-12-13",
  "verification": "Source-reviewed on 2026-10-15 against the current Billing Family plan card, family API routes and tests, family storage-pool logic, checkout guard, and migrations 0401 and 0402. No invitation, removal, purchase, or production family change was performed. Reserve section source-reviewed on 2026-12-13 against apps/web/src/components/billing/family-card.tsx, family-reservation-dialog.tsx, the English family.* messages, apps/api/src/pages/api/family/members/[id]/reservation.ts and setFamilyReservation in apps/api/src/lib/family/membership.ts. No reservation was set in production.",
  "related": ["hc-plan-choose", "hc-plan-upgrade-storage", "hc-free-plan", "hc-billing-request-refund"],
  "keywords": ["Dosya family plan", "family cloud storage", "share storage with family", "family storage plan", "invite family member", "shared cloud storage", "reserve family storage", "family storage limit"]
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

## Reserve storage for one person

By default everyone in the family shares one storage pool, so one person can use space the others were counting on. The payer can **reserve** storage for an active member. A reservation does two things at once: the space is held for that person, and it is also their limit. The dialog says it directly: **“This space is held for [name] and is also their limit. Nobody else in the family can use it.”**

1. Sign in as the paying account, open **Billing**, and find the **Family plan** card.
2. Next to an active member, choose **Reserve**. Pending invitations cannot have a reservation until they are accepted.
3. Set the amount in whole GB with the minus and plus buttons, or type it. The dialog shows what the person uses now and the most you can reserve for them; **Max** fills in that number.
4. Choose **Reserve [size]**. Once set, the button next to that member shows the reserved size instead of **Reserve**. Choose it to change the amount, then choose **Save [size]**.

The most you can reserve for one person is the plan's storage minus what is already held for everyone else. If the amount does not fit, the dialog shows **“Only [size] is free to reserve for [name]. Lower someone else’s reservation to free more.”** Lowering a reservation always works, even when the pool is overbooked.

If you reserve less than the person already stores, nothing is deleted. Their uploads stop until they are under the new amount, and the dialog warns you before you save.

The member sees **Reserved for you by [payer]** and **“This space is yours alone. Uploads stop at [size].”** People without a reservation share whatever is left, shown as **Free to share**; space set aside but not yet used appears as **Held for reservations**.

To end a reservation, choose **Remove reservation**. The person's files stay, and they share the free space in the pool again. Reservations need a paid plan: if the payer's plan ends, reservations stop applying along with the rest of the family plan.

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

**A member cannot upload although the pool has free space.** They may have reached their reservation. The payer can raise or remove it from the reserved size shown next to that member.

**The Family card says “Reservations add up to more than your plan.”** The plan's storage shrank below what is reserved, for example after a plan change. Lower reservations until they fit so everyone can upload.

## Related guides

- [Choose a plan for your storage needs](/account/choose-plan)
- [Upgrade a plan or add storage](/account/upgrade-storage)
- [Understand Free-plan allowances](/account/free-plan-allowances)
- [Request a refund and understand what changes](/account/request-refund)

