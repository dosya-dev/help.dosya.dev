---
{
  "articleId": "hc-vpn-install-windows",
  "locale": "en",
  "revision": 1,
  "title": "Set up dosya VPN on Windows",
  "summary": "Install dosya VPN on Windows 10 or 11 with the MSI installer, sign in through your browser, connect, and control the VPN from the tray icon.",
  "category": "vpn",
  "articleSlug": "install-windows",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/installer/Package.wxs, apps/vpn-windows/src/DosyaVpn.App/DosyaVpn.App.csproj, apps/vpn-windows/src/DosyaVpn.App/Tray.cs and apps/vpn-windows/src/DosyaVpn.Service/Cleanup.cs. The installer was not run on a Windows PC for this guide.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "VPN Windows",
    "Windows 11 VPN",
    "MSI installer",
    "tray icon",
    "Arm64"
  ]
}
---
dosya VPN for Windows runs on Windows 10 version 1809 or later and on Windows 11. There are installers for x64 and Arm64 PCs.

## Before you start

- You need administrator rights on the PC. The installer adds a background service that runs the tunnel.
- The Windows app signs in with **Google** or **GitHub**. It has no email and password form. If that is how you sign in to dosya, use the WireGuard app instead, as described in [Use dosya VPN with the WireGuard app or a router](/vpn/wireguard-profiles).
- The Windows app has no purchase screen. Your account needs a paid dosya plan or a VPN subscription bought on a phone or Mac.

## Steps: install

1. Open the [dosya VPN page](https://dosya.dev/vpn/) and download the Windows `.msi` for your PC. Choose **x64** for most PCs and **Arm64** for Snapdragon devices.
2. Run the file and approve the Windows administrator prompt. If Windows warns about the publisher, check that the file came from dosya.dev before continuing.
3. Open **dosya VPN** from the Start menu.

The installer puts the app in Program Files for every user of the PC and sets it to start with Windows in the tray.

## Steps: sign in and connect

1. Skip or read the introduction, then choose **I already have an account**.
2. Select **Continue with Google** or **Continue with GitHub**. Your browser opens. Finish signing in there and the app window updates by itself.
3. Type your 6-digit authenticator code if the app asks.
4. Check the **Location** card, then click **Connect**. The button shows a timer and **Click to cancel** while the server starts.

## Expected result

The window reads **You're protected** with **Connected** and a timer. It also shows the address websites see, where your traffic leaves from, and this month's usage. The tray icon's dot turns green.

## Use the tray icon

Closing the window does not disconnect you. The app keeps running in the tray, next to the clock. Right-click the icon for **Open dosya VPN**, **Connect** or **Disconnect**, and **Quit dosya VPN**.

## Shared PCs

One person at a time can use the tunnel. If someone else signed in to the same PC is connected, you see **Someone else signed in to this computer is using dosya VPN right now**. You can connect when they disconnect.

## Uninstall

Open **Settings → Apps → Installed apps**, find **dosya VPN**, and choose **Uninstall**. This stops and removes the service, deletes the app's data from the PC, and removes this PC from your list of VPN devices.

## Related guides

- [Connect and disconnect dosya VPN](/vpn/connect-and-disconnect)
- [Block traffic if the VPN drops](/vpn/block-traffic-if-vpn-drops)
- [Fix a dosya VPN connection that will not start](/vpn/cannot-connect)
