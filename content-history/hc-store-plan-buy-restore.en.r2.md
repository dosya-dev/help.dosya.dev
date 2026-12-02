---
{
  "articleId": "hc-store-plan-buy-restore",
  "locale": "en",
  "revision": 2,
  "title": "Buy or restore a storage plan in the mobile app",
  "summary": "Pick a storage size in the dosya app on iPhone or Android, pay through the App Store or Google Play, and bring the plan back on a new phone.",
  "category": "account",
  "articleSlug": "store-plan-buy-restore",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/mobile/app/upgrade.tsx, apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/billing/purchaseFlow.ts, apps/mobile/src/billing/paywallModel.ts, apps/mobile/src/billing/ActivationSheet.tsx, apps/mobile/src/billing/CodeSheet.tsx, apps/mobile/src/billing/revenuecat.ts, apps/mobile/src/upload/startFromPicker.ts, apps/mobile/src/i18n/messages/en.json and apps/api/src/lib/billing/store/eligibility.ts. No live purchase, cancellation, or refund was made for this guide.",
  "related": [
    "hc-store-plan-manage",
    "hc-plan-choose",
    "hc-mobile-change-phone"
  ],
  "keywords": [
    "buy storage in app",
    "in-app subscription",
    "restore purchases",
    "App Store storage plan",
    "Google Play storage plan",
    "get more space"
  ]
}
---
The dosya app for iPhone, iPad, and Android can sell you a storage plan directly. You pay Apple or Google, and the space lands on your dosya account. It then works everywhere you sign in: web, desktop, phone, and TV.

The sizes match the web plans: 100 GB, 500 GB, 1 TB, 2 TB, 4 TB, 6 TB, 8 TB, 10 TB, and 20 TB. Each one can renew monthly or yearly. The store shows the price in your local currency, so it can differ from the web price. See [how to choose a plan](/account/choose-plan) for help picking a size.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/store-plan-buy-restore-help-workflow-2026-11-27.webp" data-light-href="/screenshots/store-plan-buy-restore-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/store-plan-buy-restore-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/store-plan-buy-restore-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/store-plan-buy-restore-help-workflow-2026-11-27.webp" alt="Four panels show opening Get more space, choosing a size and billing period, paying in the store, and restoring the plan on a new phone." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Buy in <strong>Get more space</strong>; on a new phone, <strong>Restore purchases</strong> brings the plan back. <a class="workflow-map-full" href="/screenshots/store-plan-buy-restore-help-workflow-2026-11-27.webp" data-light-href="/screenshots/store-plan-buy-restore-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/store-plan-buy-restore-help-workflow-2026-11-27-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Before you start

- Sign in to the dosya account that should get the space. A purchase is tied to that account.
- In-app plans are only in the versions from the App Store and Google Play. The Android app downloaded from our website does not show them. Use **Billing** on the web there instead.
- The space counts for the workspaces you own. In someone else's workspace, uploads use the owner's space.

## Steps: buy a plan

1. Open the **Settings** tab and tap **Get more space**. The row also shows your current plan name.
2. Use **Less space** and **More space** to move between sizes. The top of the screen shows the size and its price.
3. Pick **Monthly** or **Yearly**. A yearly price shows how much it saves with **Save {pct}% vs monthly**.
4. Check **What you get** for the storage and features of that size.
5. Tap **Continue to App Store** or **Continue to Google Play**, then approve the payment in the store sheet.

You can also reach this screen from an upload. When a file may not fit, the warning offers **Get more space**.

## Expected result

The app shows **Activating your plan…** for a few seconds, then **You're on {plan}.** Tap **Done**. Your new limit shows in **Settings** and on the web **Billing** page.

Other messages you may see:

- **Your purchase is waiting for approval.** A parent has to approve it, for example with Ask to Buy. The plan turns on once they do.
- **Your purchase went through. We're still activating it; check again in a moment or contact us.** The store took the payment, but our confirmation is slow. Wait a minute and open the screen again, or tap **Contact us**.
- **This purchase belongs to another dosya account. Sign in to that account to use it.** The Apple or Google account already pays for a different dosya account.

## Steps: restore a plan on a new phone

Use this after you reinstall the app or move to another phone, if **Get more space** still shows your old plan.

1. Sign in with the same dosya account you used when you bought.
2. Check that the phone uses the Apple Account or Google account that paid.
3. Open **Settings**, tap **Get more space**, then tap **Restore purchases**.

If the store has nothing for that account, the app says **We found no purchases to restore for this App Store account.** (or Google Play account). Check both sign-ins and try again. Your files themselves never depend on this step. They stay in your account. The [phone change guide](/account/mobile-change-phone) covers the rest of a move.

## When the app will not sell you a plan

The app checks your account first, so nobody pays twice. Instead of a price, you may see:

- **Your plan is managed on the web.** You already pay on the web. Change it under **Billing** in a browser.
- **Your plan comes from a family plan.** A family member pays for your space.
- **Your family plan is managed on the web.** You pay for a Family plan on the web.
- **Your plan is managed through App Store.** (or Google Play) You subscribed on your other kind of phone. Manage it there.

If you already subscribe in this store, the screen shows **Manage subscription** instead. The [store plan management guide](/account/store-plan-manage) explains what to do next.

## Have a code?

Tap **Have a code?** to enter a promotion code. On iPhone, we copy a working code and open Apple's redeem screen. Paste it there. Some codes only work on the web, and the app tells you so with **This code can't be used in the app.**

## Related guides

- [Manage a plan bought in the App Store or Google Play](/account/store-plan-manage)
- [Choose a plan for your storage needs](/account/choose-plan)
- [Change phones without losing cloud copies](/account/mobile-change-phone)
