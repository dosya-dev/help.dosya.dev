---
{
  "articleId": "hc-vpn-install-iphone",
  "locale": "en",
  "revision": 1,
  "title": "Set up dosya VPN on iPhone or iPad",
  "summary": "Install dosya VPN on an iPhone or iPad, sign in with your dosya account, allow the VPN configuration, and make your first connection.",
  "category": "vpn",
  "articleSlug": "install-iphone-ipad",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/vpn-apple/project.yml, apps/vpn-apple/App/Shared/OnboardingView.swift, apps/vpn-apple/App/Shared/SignInView.swift, apps/vpn-apple/App/Shared/PermissionView.swift, apps/vpn-apple/App/Shared/HomeView.swift and apps/vpn-apple/App/Shared/NoPlanView.swift. No physical-device test was performed for this guide.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-plans",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "VPN iPhone",
    "VPN iPad",
    "iOS VPN",
    "add VPN configurations",
    "install VPN"
  ]
}
---
The iPhone and iPad app needs iOS or iPadOS 16 or later. Setting it up takes about two minutes, plus a short wait the first time you connect to a quiet location.

## Before you start

- You need a dosya account. You can create one in the app.
- The VPN works with a paid dosya plan or a VPN subscription. You can subscribe in the app during setup.
- If your account uses two-factor authentication, keep your authenticator app nearby.

## Steps: install and sign in

1. Open the App Store, search for **dosya VPN**, and install it. The [dosya VPN page](https://dosya.dev/vpn/) links to the listing.
2. Open the app. Swipe through the three introduction pages or tap **Skip**.
3. Tap **I already have an account**, then choose **Continue with Google**, **Continue with Apple**, **Continue with GitHub**, or **Sign in with email**. Use the method you normally use for dosya.
4. If asked, type the 6-digit code from your authenticator app and tap **Continue**.

If the app shows **Get dosya VPN** after sign-in, your account does not include the VPN yet. Pick a length and tap **Subscribe**, or upgrade your dosya plan on the web and tap **Check again**.

## Steps: allow the VPN and connect

1. On the screen titled **One permission, then you're set**, tap **Continue**.
2. iOS asks whether "dosya VPN" may add VPN configurations. Tap **Allow**, then confirm with Face ID, Touch ID, or your passcode. Every VPN app needs this, and the warning text is the same for all of them.
3. On the home screen, check the **Location** card. Tap it to pick a different city.
4. Tap **Connect**.

While the server starts, the app lists three steps and a timer: the country chosen, **Starting your server**, and **Securing the connection**. A location marked **Ready** connects in seconds. One marked **about 1–2 min** takes about that long.

## Expected result

The screen reads **You're protected** with **Connected** and a running timer above it. The card below shows the address websites now see and the city your traffic leaves from. A **VPN** indicator also appears in the iOS status bar or Control Center.

## If you tapped Don't Allow

The app cannot connect without the VPN configuration and shows **We couldn't turn on the VPN on this device. Please try again.** Tap **Connect** again and choose **Allow** when iOS asks.

To remove the configuration later, open the iOS **Settings** app, go to **General → VPN & Device Management → VPN**, and delete **dosya VPN**. Signing out in the app does not delete it.

## Related guides

- [Connect and disconnect dosya VPN](/vpn/connect-and-disconnect)
- [Who can use dosya VPN and how to get it](/vpn/plans-and-subscriptions)
- [Recovering access when a second factor is unavailable](/account/two-factor-recovery)
