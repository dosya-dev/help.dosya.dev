---
{
  "articleId": "hc-vpn-plans",
  "locale": "en",
  "revision": 1,
  "title": "Who can use dosya VPN and how to get it",
  "summary": "See which dosya plans include the VPN, how the in-app VPN subscription differs, and what happens to VPN access when a plan ends or a payment fails.",
  "category": "vpn",
  "articleSlug": "plans-and-subscriptions",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/store-products.ts, apps/api/migrations/0519_vpn_store_subscription.sql, apps/vpn-apple/App/Shared/NoPlanView.swift, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Paywall.kt and apps/vpn-android/app/src/main/res/values/strings.xml. No purchase was made for this guide.",
  "related": [
    "hc-vpn-manage-subscription",
    "hc-plan-upgrade-storage",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "VPN plan",
    "VPN subscription",
    "paid plan VPN",
    "free plan VPN",
    "in-app purchase"
  ]
}
---
You can use dosya VPN in two ways: with any paid dosya plan, or with a VPN subscription bought inside the app. The Free plan does not include the VPN.

## Steps: use a paid dosya plan

Every paid dosya plan includes the VPN at no extra cost. There is nothing to switch on. Sign in to a VPN app with the same account and the **Plan** row in **Settings** shows **VPN included**.

If you are on the Free plan, upgrade in the web app under **Billing**. The [upgrade guide](/account/upgrade-storage) walks through checkout. After you upgrade, return to the VPN app and select **I've upgraded, check again**. On iPhone, iPad, and Mac the button reads **Check again**.

## Steps: subscribe in the app

If you only want the VPN, you can subscribe inside the app on iPhone, iPad, the Mac App Store version, and Android. The screen is titled **Get dosya VPN** and offers four lengths: **1 month**, **3 months**, **6 months**, and **12 months**. Every length includes the same VPN. Longer lengths cost less per month, and the app shows the price in your currency before you confirm.

Things to know about this subscription:

- Apple or Google charges you, and it renews automatically for the same length until you cancel.
- It belongs to the dosya account you were signed in to when you bought it, so the VPN also works on your other devices with that account, including Windows and Linux.
- It adds the VPN only. Your file storage stays as it was.

The Windows app, the Linux app, and the Mac app downloaded from dosya.dev have no purchase screen. On those, use a paid dosya plan or subscribe once on a phone.

## Expected result

Whichever route you take, **Settings** in the app shows **VPN included** on the **Plan** row, and **Connect** works on the home screen.

## Do not pay twice

A paid dosya plan already covers the VPN. If you upgrade your plan while a VPN subscription from the App Store or Google Play is still running, the store subscription keeps renewing until you cancel it yourself. [Manage or cancel a VPN subscription](/vpn/manage-subscription) shows where.

## When access ends

- **Plan cancelled or downgraded to Free:** the VPN stops when the paid period ends. A device that is connected at that moment is disconnected within about two minutes.
- **Payment failed on a dosya plan:** the VPN pauses straight away and the app says **Your last payment didn't go through**. Update your payment details under **Billing** in the web app, then select **I've upgraded, check again**. On iPhone, iPad, and Mac the button reads **Check again**.
- **Store subscription cancelled:** the VPN keeps working until the date shown beside **Ends** in **Settings**.

Your devices and their keys stay on the account while access is paused, so nothing has to be set up again when you return.

## Related guides

- [Manage or cancel a VPN subscription](/vpn/manage-subscription)
- [Upgrade a plan or add storage](/account/upgrade-storage)
- [Troubleshoot a failed payment or unexpected bill](/troubleshooting/billing)
