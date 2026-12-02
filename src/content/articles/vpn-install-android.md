---
{
  "articleId": "hc-vpn-install-android",
  "locale": "en",
  "revision": 1,
  "title": "Set up dosya VPN on Android",
  "summary": "Install dosya VPN from Google Play on Android 8.0 or later, sign in, accept the connection request, and connect to your first location.",
  "category": "vpn",
  "articleSlug": "install-android",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/vpn-android/app/build.gradle.kts, apps/vpn-android/app/src/main/AndroidManifest.xml, apps/vpn-android/app/src/main/res/values/strings.xml, and Auth.kt, Home.kt, MainActivity.kt and MonitorService.kt under apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn. No physical-device test was performed for this guide.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-plans"
  ],
  "keywords": [
    "VPN Android",
    "Google Play VPN",
    "connection request",
    "VPN notification"
  ]
}
---
The Android app works on phones and tablets with Android 8.0 or later. Install it from Google Play, sign in, and approve one system prompt.

## Before you start

- Have your dosya account ready, or create one in the app with Google or GitHub.
- The VPN needs a paid dosya plan or a VPN subscription, which you can buy in the app.
- Only one VPN app can be active on Android at a time. Turn off any other VPN first.

## Steps: install and sign in

1. Open Google Play, search for **dosya VPN**, and tap **Install**. You can also follow the Google Play link on the [dosya VPN page](https://dosya.dev/vpn/).
2. Open the app and go through the introduction, or tap **Skip**.
3. Tap **I already have an account**. Choose **Continue with Google** or **Continue with GitHub**, which open your browser, or tap **Sign in with email** and enter your email and password.
4. Enter your 6-digit authenticator code if the app asks for one.

An account without the VPN lands on **Get dosya VPN**. Choose a length and tap **Subscribe** to pay with Google Play, or upgrade your dosya plan in a browser and tap **I've upgraded, check again**.

## Steps: approve the connection request

1. The app explains the permission on a screen titled **One permission, then you're set**. Tap **Continue**.
2. Android shows a **Connection request** saying that dosya VPN wants to set up a VPN connection. Tap **OK**. Android shows this same warning for every VPN app.
3. On Android 13 or later, the app may also ask to send notifications. Allow it if you want to see the connection status in the notification shade. The VPN connects whichever you choose.
4. Tap **Connect**.

## Expected result

The home screen reads **You're protected**. A key icon appears in the status bar, and a notification titled **dosya VPN** says **Connected through** followed by the location code, for example DE. Tap the notification to return to the app.

## While you are connected

The notification stays for as long as the VPN is on. It lets Android keep the connection alive when the app is closed. If the server you are on restarts, the app moves you to the new one and the notification changes to **Reconnecting**.

The VPN does not start by itself after the phone restarts. To have Android start it for you, turn on **Always-on VPN** as described in [Block traffic if the VPN drops](/vpn/block-traffic-if-vpn-drops).

## If you tapped Cancel

Tap **Connect** again and choose **OK** on the request. If another VPN app took over in the meantime, Android asks once more the next time you connect with dosya VPN.

## Related guides

- [Connect and disconnect dosya VPN](/vpn/connect-and-disconnect)
- [Block traffic if the VPN drops](/vpn/block-traffic-if-vpn-drops)
- [Who can use dosya VPN and how to get it](/vpn/plans-and-subscriptions)
