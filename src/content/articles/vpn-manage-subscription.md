---
{
  "articleId": "hc-vpn-manage-subscription",
  "locale": "en",
  "revision": 1,
  "title": "Manage or cancel a VPN subscription",
  "summary": "Find your dosya VPN subscription, change its length, cancel it in the App Store or Google Play, and restore a purchase on a new device.",
  "category": "vpn",
  "articleSlug": "manage-subscription",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-apple/App/Shared/NoPlanView.swift, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-apple/App/Shared/PurchaseStore.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Paywall.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Billing.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/api/src/lib/vpn/entitlement.ts and apps/api/migrations/0519_vpn_store_subscription.sql. No live purchase, cancellation, or refund was made for this guide.",
  "related": [
    "hc-vpn-plans",
    "hc-plan-cancel-downgrade",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "cancel VPN subscription",
    "restore purchases",
    "App Store subscription",
    "Google Play subscription",
    "refund"
  ]
}
---
This guide is for a VPN subscription bought inside the dosya VPN app. If your VPN comes from a paid dosya plan instead, manage that plan under **Billing** in the web app. The [cancel or downgrade guide](/account/cancel-or-downgrade) covers it.

## See what you have

Open **Settings** in the dosya VPN app. A **VPN subscription** section appears when the account has a store subscription. It shows the length, such as **12 months**, and either **Renews** with the next billing date or **Ends** with the last day of access.

If the section is missing and the **Plan** row says **VPN included**, your VPN comes from a dosya plan.

## Steps: cancel on iPhone, iPad, or Mac

1. Open **Settings** in dosya VPN and select **Manage subscription**. Apple's subscription screen opens.
2. Select **Cancel Subscription** and confirm.

You can reach the same screen from the App Store: tap your profile picture, then **Subscriptions**.

## Steps: cancel on Android

1. Open **Settings** in dosya VPN and tap **Manage subscription**. Google Play's subscriptions page opens.
2. Tap **dosya VPN**, then **Cancel subscription**, and follow the prompts.

## Expected result

The VPN keeps working until the end of the period you paid for. **Settings** changes from **Renews** to **Ends** with that date. Cancel at least 24 hours before the renewal date to avoid the next charge.

Deleting the app does not cancel a subscription.

## Subscribed in a different app store

A subscription can only be managed in the store where it was bought. The app tells you which one:

- On Android: **Manage it from the Apple device you subscribed on.**
- On iPhone, iPad, or Mac: **Bought on Google Play. Manage it in the Play Store on your Android device.**

The VPN itself still works on every device signed in to the same dosya account.

## Change the length

Open the store's subscription screen as above and choose another length. Apple and Google decide when the change takes effect and how any difference is charged.

## Restore a purchase

Use this after reinstalling the app or moving to a new phone, if the app shows **Get dosya VPN** even though you are subscribed.

1. Sign in to dosya VPN with the same dosya account as before.
2. Make sure the device uses the Apple Account or Google account that bought the subscription.
3. On **Get dosya VPN**, select **Restore purchases**.

If nothing is found, the app says so. Check that both accounts are the right ones, then try again.

## I paid but the VPN is not on

Activation usually takes a few seconds. If the screen does not change, select **Check again** on iPhone, iPad, or Mac, or **I've upgraded, check again** on Android. A purchase that needs approval, for example with Ask to Buy in Family Sharing, switches the VPN on as soon as it is approved.

## Refunds

Apple and Google handle refunds for purchases made in their stores. Request one from Apple at reportaproblem.apple.com or from your Google Play order history.

## Related guides

- [Who can use dosya VPN and how to get it](/vpn/plans-and-subscriptions)
- [Cancel or downgrade without losing track of files](/account/cancel-or-downgrade)
- [Troubleshoot a failed payment or unexpected bill](/troubleshooting/billing)
