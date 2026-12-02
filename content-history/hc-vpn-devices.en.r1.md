---
{
  "articleId": "hc-vpn-devices",
  "locale": "en",
  "revision": 1,
  "title": "Add, review, and remove VPN devices",
  "summary": "See which devices use your dosya VPN, stay within the 5-device limit, remove a phone or computer you no longer use, and add it again later.",
  "category": "vpn",
  "articleSlug": "manage-devices",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/api/src/lib/vpn/devices.ts, apps/api/src/pages/api/vpn/devices/index.ts, apps/api/src/lib/vpn/peer-cache.ts, apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Service/Cleanup.cs, apps/web/src/pages/vpn.tsx and apps/web/src/i18n/messages/en.json. No device was added or removed for this guide.",
  "related": [
    "hc-vpn-wireguard-profiles",
    "hc-sessions",
    "hc-vpn-fair-use"
  ],
  "keywords": [
    "VPN devices",
    "device limit",
    "remove device",
    "lost phone VPN",
    "5 devices"
  ]
}
---
Each phone, tablet, or computer you connect becomes a VPN device on your account. You can have up to 5. A device is added automatically the first time you connect from a dosya VPN app.

## Where to see your devices

- **In an app:** open **Settings** and scroll to **Devices**. The heading shows how many you have, for example **Devices · 2 of 5**.
- **On the web:** sign in at [app.dosya.dev](https://app.dosya.dev), open **VPN** in the sidebar, and find **Your devices**.

Each row shows the device name and when it last connected: **Active now**, a time such as **3 hours ago**, or **Not connected yet**. The app marks the one you are holding as this device.

## Steps: remove the device you are using

1. Open **Settings** in the dosya VPN app.
2. Select **Remove this device**.
3. On the **Are you sure?** prompt, select **Remove**.

The VPN disconnects and this device stops counting towards your limit. You stay signed in, and pressing **Connect** later adds it again with a new key.

## Steps: remove a device you no longer have

Use this for a lost phone or an old computer.

1. Sign in to the web app and open **VPN**.
2. Under **Your devices**, select **Remove** beside the device.
3. Confirm on the **Are you sure?** prompt.

The device stops connecting within 2 minutes, even if it is connected at that moment. If it was set up with WireGuard profiles, those profiles stop working for good.

If the device was lost or stolen, also end its sign-in. Follow the [sessions guide](/account/sessions) to sign that device out of your dosya account.

## Expected result

The removed device disappears from the list, and the count in the **Devices** heading drops by one.

## When you reach the limit

Adding a sixth device fails with **You can have up to 5 devices. Remove one to add another.** Remove one you no longer use, then connect again on the new device.

The limit counts devices on the account, not connections in use. Five phones and computers can be set up, and all five can be connected at the same time.

## Uninstalling, signing out, and deleting the app

- Uninstalling dosya VPN on Windows removes that PC from your list.
- Signing out does not remove the device. It stays on the list until you remove it.
- Deleting the app on a phone does not remove the device either. Remove it on the web afterwards.

## If adding a device is refused

**You've added a lot of devices recently. Please try again later.** appears when devices have been added and removed many times within a month. This protects accounts from being shared widely. Wait a few days, or [contact support](/troubleshooting/contact-support) if you have a real need, such as replacing several devices at once.

## Related guides

- [Use dosya VPN with the WireGuard app or a router](/vpn/wireguard-profiles)
- [Reviewing active sessions](/account/sessions)
- [Your monthly VPN data allowance](/vpn/monthly-data-allowance)
