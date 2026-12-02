---
{
  "articleId": "hc-vpn-locations",
  "locale": "en",
  "revision": 1,
  "title": "Choose or change your VPN location",
  "summary": "Pick a dosya VPN location, search the list of 20 cities, understand the Ready and about 1–2 min labels, and switch city while connected.",
  "category": "vpn",
  "articleSlug": "choose-location",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/api/migrations/0518_vpn.sql, apps/api/src/lib/vpn/locations.ts, apps/vpn-apple/App/Shared/LocationPickerView.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/core/src/main/kotlin/dev/dosya/vpn/core/ConnectionMachine.kt, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw and apps/vpn-linux/ui/pages.slint. No device test was performed for this guide.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-server-start",
    "hc-vpn-overview"
  ],
  "keywords": [
    "VPN location",
    "change country",
    "VPN cities",
    "server list",
    "Ready"
  ]
}
---
dosya VPN has 20 locations in 19 countries. The app connects to the last one you used. The first time, that is Frankfurt, Germany.

## Steps: pick a location

1. On the home screen, tap or click the **Location** card. On Mac and Linux the card has a **Change** button.
2. Scroll the list, or type in the search box. You can search by country, city, or two-letter country code.
3. Select a row.

The list closes and the app connects to that location straight away. If you were already connected somewhere else, the app disconnects from the old location first and then connects to the new one. For a few seconds in between, your traffic uses your normal connection unless you have turned on [Block traffic if the VPN drops](/vpn/block-traffic-if-vpn-drops).

## Read the labels

Each row shows a flag, the country and city, and one label:

- **Ready** with a green dot: a server is running. You connect in seconds.
- **about 1–2 min**: the location is quiet. Selecting it starts a server, which takes about that long.

Your last location appears at the top under **Recent**. The rest are grouped by region.

## Available locations

| Region | Cities |
| --- | --- |
| Europe | London, Paris, Frankfurt, Amsterdam, Madrid, Stockholm, Warsaw |
| Americas | New Jersey, Los Angeles, Toronto, Mexico City, São Paulo, Santiago |
| Asia-Pacific | Mumbai, Tokyo, Seoul, Singapore, Sydney |
| Middle East & Africa | Tel Aviv, Johannesburg |

## Which location should I choose?

- **For speed,** choose the city closest to you. The app does not pick a fastest location automatically.
- **For a service in a particular country,** choose a city in that country. We cannot promise that every streaming or banking service accepts VPN connections.
- **For the shortest wait,** choose a row marked **Ready**.

## Limits when starting locations

Starting a quiet location uses a new server. To keep that fair, an account can start a handful of new servers per hour. If you switch between many quiet locations quickly, the app shows **You've started a lot of locations recently. Please try again in a while.** Locations marked **Ready** are not affected, so you can still connect to those.

## Expected result

After you select a city, the home screen shows **Connected**, and **Traffic leaves from** names the new city. On an IP lookup site, the country matches your choice.

## Related guides

- [Connect and disconnect dosya VPN](/vpn/connect-and-disconnect)
- [Why a location takes a minute or two to start](/vpn/first-connection-wait)
- [How dosya VPN works](/vpn/how-it-works)
