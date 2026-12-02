---
{
  "articleId": "hc-vpn-no-internet",
  "locale": "en",
  "revision": 1,
  "title": "No internet while connected to dosya VPN",
  "summary": "Find out why websites stop loading or feel slow while dosya VPN is connected, and fix it by changing location, network, or the block setting.",
  "category": "vpn",
  "articleSlug": "no-internet-while-connected",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/vpn-apple/Tunnel/PacketTunnelProvider.swift, apps/vpn-apple/Packages/VPNCore/Sources/VPNCore/TunnelSpec.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/MonitorService.kt, apps/vpn-android/core/src/main/kotlin/dev/dosya/vpn/core/Tunnel.kt, apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/api/src/pages/api/vpn/index.ts and apps/vpn-node/README.md. Symptoms were not reproduced on a device for this guide.",
  "related": [
    "hc-vpn-cannot-connect",
    "hc-vpn-kill-switch",
    "hc-slow-transfer"
  ],
  "keywords": [
    "VPN no internet",
    "VPN slow",
    "websites not loading VPN",
    "Reconnecting",
    "email not sending VPN"
  ]
}
---
The app says **Connected** but pages do not load, or everything is slow. Work through these checks in order.

## Steps: find the cause

### 1. Disconnect and test without the VPN

Press **Disconnect** and load a website. If it still fails, the problem is your Wi-Fi or mobile connection, not the VPN.

If you cannot get online even after disconnecting, the block setting may be holding traffic. On Android, turn off **Block connections without VPN** in the system VPN settings. On iPhone, iPad, and Mac, turn off **Block traffic if the VPN drops** in the app's **Settings**.

### 2. Wait out a reconnect

If the status line reads **Reconnecting**, the server in your location was replaced and the app is moving you over. This normally takes under a minute. With the block setting on, your apps are offline during that time by design.

The app checks the connection about every 20 seconds. If it sees no response from the server for a few minutes, it starts a recovery by itself and retries for several minutes before giving up and turning the VPN off.

### 3. Reconnect or change location

1. Disconnect, wait five seconds, and connect again.
2. If that does not help, choose another location, preferably one marked **Ready**.

If one location fails repeatedly while others work, tell support which one.

### 4. After changing networks

Moving between Wi-Fi and mobile data, or waking a laptop from sleep, can leave the tunnel stalled for a short time. It usually recovers by itself within a minute. Disconnecting and connecting again is quicker.

### 5. One site or app fails, the rest work

- **Streaming, banking, and shopping sites** sometimes refuse connections from VPN servers. Try a different location or disconnect for that site.
- **Sending email from a mail app fails.** Our servers block outgoing mail on port 25 to prevent spam. Set your mail app to use port 587 or 465, which most providers support, or use webmail.
- **Printers, casting, and other local devices** may be unreachable while every connection goes through the tunnel. Disconnect to use them.
- **A work or school system** may only accept connections from addresses it knows.

### 6. Everything works but is slow

A VPN adds a detour, so some slowdown is normal. To reduce it:

- Choose the location nearest to you. Distance matters more than anything else.
- Test your speed without the VPN first. The VPN cannot be faster than the connection under it.
- Try again at another time. Each location is one shared server, and it can be busy.
- On Wi-Fi, move closer to the router or try a cable.

### 7. Check for a second VPN or filter

Another VPN, a corporate security agent, or a DNS filtering app can conflict with the tunnel. Turn those off and connect again.

## Expected result

Websites load again while the app shows **Connected**, and an IP lookup site still shows the dosya server's address.

## Still stuck

[Contact support](/troubleshooting/contact-support) with your platform, the app version, the location, the type of network you are on, and what happens when you disconnect. That is enough for us to look at the server in question.

## Related guides

- [Fix a dosya VPN connection that will not start](/vpn/cannot-connect)
- [Block traffic if the VPN drops](/vpn/block-traffic-if-vpn-drops)
- [Fixing a slow upload or download](/troubleshooting/slow-transfer)
