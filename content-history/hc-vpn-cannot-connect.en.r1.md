---
{
  "articleId": "hc-vpn-cannot-connect",
  "locale": "en",
  "revision": 1,
  "title": "Fix a dosya VPN connection that will not start",
  "summary": "Work through the checks when dosya VPN stays on Starting or shows an error: your plan, the location, system permissions, and your own network.",
  "category": "vpn",
  "articleSlug": "cannot-connect",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-apple/App/Shared/AppModel.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Copy.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Client/Display.cs, apps/vpn-linux/src/display.rs, apps/api/src/lib/vpn/entitlement.ts and apps/api/src/pages/api/vpn/devices/index.ts. Error states were read from source and not reproduced on a device.",
  "related": [
    "hc-vpn-server-start",
    "hc-vpn-no-internet",
    "hc-contact-support"
  ],
  "keywords": [
    "VPN not connecting",
    "VPN error",
    "stuck on Starting",
    "couldn't turn on the VPN",
    "VPN not available"
  ]
}
---
Start with the message the app shows. Each one points to a different cause.

## The app says the VPN is not part of your plan

| Message | What to do |
| --- | --- |
| **The VPN is included with dosya's paid plans.** | The account is on the Free plan. Upgrade, or subscribe in the iPhone, iPad, Mac, or Android app. See [Who can use dosya VPN](/vpn/plans-and-subscriptions). |
| **Your last payment didn't go through.** | Update your payment details under **Billing** in the web app, then select **I've upgraded, check again**. On iPhone, iPad, and Mac the button reads **Check again**. |
| **You've used this month's fair-use allowance.** | The VPN returns on the 1st. See [Your monthly VPN data allowance](/vpn/monthly-data-allowance). |
| **The VPN isn't available on your account yet.** | Check that you signed in with the account that has the plan. If it is the right one, contact support. |
| **We can't check your plan right now.** | A temporary problem on our side. Try again in a minute. |

If you just paid, give it a few seconds and use the check-again button. Signing out and back in also refreshes the plan.

## Steps: when it stays on Starting

A quiet location needs about 1–2 minutes. Give it three minutes before you assume something is wrong.

1. Press the button to cancel, then connect to a location marked **Ready**. If that works, the first location was only slow to start.
2. If you see **We couldn't start** followed by a country, press **Connect** again. The app makes a fresh attempt.
3. For **All of our VPN servers are busy right now**, wait a few minutes or choose a **Ready** location.

## We couldn't turn on the VPN on this device

The server is fine, but your device refused to open the tunnel.

- **iPhone, iPad, Mac:** you may have declined the VPN configuration. Press **Connect** and choose **Allow**. On the Mac direct download, also check that the dosya VPN extension is allowed in **System Settings**, then restart the Mac if it still fails. See [Set up dosya VPN on a Mac](/vpn/install-mac).
- **Android:** accept the **Connection request**. If another VPN app has **Always-on VPN** turned on, Android blocks ours until you turn that off.
- **Windows:** for **The dosya VPN service isn't running**, restart the PC. If the message returns, reinstall the app.
- **Linux:** follow the message. The snap needs `sudo snap connect dosya-vpn:network-manager`, and other packages need NetworkManager running.

## We couldn't reach dosya

The app cannot contact our service at all.

1. Check that the internet works without the VPN by opening a website.
2. On Wi-Fi with a sign-in page, such as in a hotel or airport, complete the sign-in first.
3. Turn off other VPN, proxy, or filtering apps and try again.

## The network blocks VPNs

Some workplace, school, and public networks block WireGuard, which uses UDP port 51820. The app reaches **Securing the connection** and then fails or reconnects endlessly. Try mobile data or another network to confirm. We cannot change the port, so on such a network the VPN will not work.

## This device was removed

**This device was removed from your dosya VPN devices** means it was removed on another device or in the web app. Press **Connect** to add it again. If you are at the 5-device limit, remove another device first.

## Expected result

The status line changes to **Connected** and the headline reads **You're protected**.

## Still not working

[Contact support](/troubleshooting/contact-support) and include your platform, the app version shown at the bottom of **Settings**, the location you tried, and the exact message. Do not send profile files or keys.

## Related guides

- [Why a location takes a minute or two to start](/vpn/first-connection-wait)
- [No internet while connected to dosya VPN](/vpn/no-internet-while-connected)
- [Contacting support with useful information](/troubleshooting/contact-support)
