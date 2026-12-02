---
{
  "articleId": "hc-vpn-overview",
  "locale": "en",
  "revision": 1,
  "title": "How dosya VPN works",
  "summary": "Learn what dosya VPN does, which devices it runs on, how locations start on demand, and what the VPN can and cannot protect.",
  "category": "vpn",
  "articleSlug": "how-it-works",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/lib/vpn/locations.ts, apps/api/migrations/0518_vpn.sql, apps/api/src/pages/api/vpn/index.ts, apps/vpn-android/app/src/main/res/values/strings.xml and apps/vpn-apple/App/Shared/OnboardingView.swift. No device test was performed for this guide.",
  "related": [
    "hc-vpn-plans",
    "hc-vpn-server-start",
    "hc-vpn-privacy"
  ],
  "keywords": [
    "dosya VPN",
    "WireGuard",
    "VPN locations",
    "what a VPN does"
  ]
}
---
dosya VPN sends everything your device does online through an encrypted tunnel to a dosya server in the city you choose. Websites then see that server's address instead of your home or mobile address, and your internet provider sees only encrypted traffic going to dosya.

## What you get

- **Apps for six platforms.** iPhone, iPad, Mac, Android, Windows, and Linux. You can also use the official WireGuard app or a router with profiles from the web app.
- **20 locations in 19 countries.** Europe, the Americas, Asia-Pacific, the Middle East, and Africa. The United States has two: New Jersey and Los Angeles.
- **Up to 5 devices** on one account.
- **500 GB of traffic a month** under fair use.
- **WireGuard**, a modern open VPN protocol. The whole device goes through the tunnel, IPv4 and IPv6.

The VPN is part of every paid dosya plan, and you can also buy it by itself inside the phone and Mac apps. See [Who can use dosya VPN](/vpn/plans-and-subscriptions).

## Servers start when you need them

Most VPN services keep every server running all day. We start a server in a location when the first person asks for it and switch it off again after it has been unused for a while. That is why each location in the app shows one of two labels:

- **Ready** means a server is already running there. Connecting takes a few seconds.
- **about 1–2 min** means the location is quiet. The app starts a server for you and connects as soon as it is up.

Everyone connected to the same location shares that server. [Why a location takes a minute or two to start](/vpn/first-connection-wait) explains the wait in more detail.

## What your key is and where it lives

Each device makes its own WireGuard key the first time you connect. The private half stays on that device. We receive only the public half, which is how the server recognises the device. Nobody at dosya can reconstruct your key or connect as you.

## What a VPN does not do

- It does not make you anonymous. Websites can still recognise you through accounts you sign in to, cookies, and browser fingerprints.
- It does not encrypt your dosya files differently. File transfers are already encrypted in transit with or without the VPN.
- It does not block ads, trackers, or malware.
- It is not for sending bulk email. Outgoing mail on port 25 is blocked on our servers.

## Steps: get started

1. Check that your account includes the VPN. [Who can use dosya VPN](/vpn/plans-and-subscriptions) lists the options.
2. Open the install guide for your device: [iPhone and iPad](/vpn/install-iphone-ipad), [Mac](/vpn/install-mac), [Android](/vpn/install-android), [Windows](/vpn/install-windows), or [Linux](/vpn/install-linux).
3. Sign in, pick a location, and press **Connect**.

## Expected result

Once the app shows **You're protected**, every app on the device reaches the internet through the location you chose. To see what we record while you are connected, read [What dosya VPN records about you](/vpn/what-we-record).

## Related guides

- [Who can use dosya VPN and how to get it](/vpn/plans-and-subscriptions)
- [Why a location takes a minute or two to start](/vpn/first-connection-wait)
- [What dosya VPN records about you](/vpn/what-we-record)
