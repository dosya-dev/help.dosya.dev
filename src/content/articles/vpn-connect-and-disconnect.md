---
{
  "articleId": "hc-vpn-connect",
  "locale": "en",
  "revision": 1,
  "title": "Connect and disconnect dosya VPN",
  "summary": "Turn dosya VPN on and off, read the Connected, Starting, and Reconnecting states, and check that your traffic is going through the VPN.",
  "category": "vpn",
  "articleSlug": "connect-and-disconnect",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/vpn-apple/App/Shared/HomeView.swift, apps/vpn-apple/App/Shared/Components.swift, apps/vpn-apple/Tunnel/PacketTunnelProvider.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Home.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/MonitorService.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw and apps/vpn-linux/src/display.rs. No device test was performed for this guide.",
  "related": [
    "hc-vpn-locations",
    "hc-vpn-server-start",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "connect VPN",
    "disconnect VPN",
    "You're protected",
    "Reconnecting",
    "check VPN is working"
  ]
}
---
The home screen is the same idea on every platform: one large button and a status line above it. This guide explains what each state means.

## Steps: connect

1. Open dosya VPN.
2. Look at the **Location** card. It shows the country and city you will connect to. Tap or click it to choose another.
3. Press **Connect**.

If the location is already running, you are connected within a few seconds. If it is quiet, the app starts a server first and shows its progress.

## What each state means

| Status line | Headline | What is happening |
| --- | --- | --- |
| **Not connected** | **Your connection is open** | Traffic goes out through your own internet provider, as usual. |
| **Starting** | **Starting your server** | A server is being started in your location. The button shows a timer. Press it again to cancel. |
| **Connected** | **You're protected** | Everything on the device goes through the tunnel. The timer counts how long you have been connected. |
| **Reconnecting** | **Moving you to a new server** | The server in your location was restarted. The app moves you to the new one, usually in under a minute, with nothing for you to do. |

## Steps: disconnect

Press the large button again. While you are connected it reads **Disconnect**. On Windows and Linux you can also right-click the tray icon and choose **Disconnect**.

You can close the app while connected. The tunnel stays on until you disconnect, sign out, or turn the VPN off in your system settings.

## Expected result

After you connect, the status line reads **Connected** with a timer and the headline says **You're protected**. After you disconnect, it returns to **Not connected**.

## What the connected card shows

- **Websites see:** the public address of the dosya server. This is what sites record instead of your own address.
- **Traffic leaves from:** the city and country of that server.
- **This month:** the data you have used out of your monthly allowance. See [Your monthly VPN data allowance](/vpn/monthly-data-allowance).

## Check that it works

1. Before connecting, search the web for "what is my IP" and note the address.
2. Connect, reload the page, and compare.

The new address should match **Websites see** in the app. Some sites show an IPv6 address instead, which will differ from the IPv4 address in the app but still belongs to the dosya server.

## When the VPN turns itself off

- Your device was removed from the account on another device or in the web app.
- Your plan or VPN subscription ended.
- Another VPN app was turned on, or the VPN was switched off in system settings. The app respects that and does not reconnect by itself.
- The app could not reach a working server after about a dozen attempts over several minutes.

In each case the home screen returns to **Not connected**, usually with a short message explaining why.

## Related guides

- [Choose or change your VPN location](/vpn/choose-location)
- [Why a location takes a minute or two to start](/vpn/first-connection-wait)
- [Fix a dosya VPN connection that will not start](/vpn/cannot-connect)
