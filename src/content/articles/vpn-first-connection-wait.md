---
{
  "articleId": "hc-vpn-server-start",
  "locale": "en",
  "revision": 1,
  "title": "Why a location takes a minute or two to start",
  "summary": "Understand why a quiet dosya VPN location needs about 1–2 minutes to start, when servers switch off again, and how to avoid the wait.",
  "category": "vpn",
  "articleSlug": "first-connection-wait",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/lib/vpn/sweep.ts, apps/api/src/lib/vpn/usage.ts, apps/api/src/pages/api/vpn/locations/[code]/start.ts, apps/vpn-node/README.md, apps/web/src/pages/vpn.tsx and apps/vpn-android/app/src/main/res/values/strings.xml. Start times come from our own measurements on 2026-11-24 and 2026-11-25; no new timing test was run for this guide.",
  "related": [
    "hc-vpn-locations",
    "hc-vpn-connect",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "Starting your server",
    "VPN slow to connect",
    "about 1 to 2 min",
    "on-demand server",
    "server busy"
  ]
}
---
When you connect to a location that nobody is using, dosya VPN creates a fresh server there for you. That takes about 1–2 minutes. Once the server is up, you and everyone else who picks that location connect in seconds.

## What you see while it starts

The button shows a timer and the app lists three steps:

1. The country you chose.
2. **Starting your server in** the city. This is the long step.
3. **Securing the connection**, which takes a second or two.

You can leave the app open or put it in the background. To stop waiting, press the button again to cancel. Cancelling costs nothing.

In our own tests, a new server was ready in roughly 70 to 90 seconds. If a server has not come up after 10 minutes, we give up on it and the app shows **We couldn't start** with the country name. Pressing **Connect** again starts a new attempt.

## When servers switch off

A server stays on for as long as any device is connected to it. After the last device disconnects, we keep it running for a while in case someone returns, then delete it. In practice that is somewhere between 30 and 90 minutes after the location goes quiet.

So if you disconnect for lunch and reconnect, the location is usually still **Ready**. If you reconnect the next morning, expect the short wait again unless other people are using that city.

## Steps: avoid the wait

- Choose a location marked **Ready** in the list.
- Stay connected. An active connection keeps the server running.
- Open the app a minute before you need it and press **Connect** then.

## Expected result

A quiet location reaches **Connected** about 1–2 minutes after you press **Connect**. A **Ready** one gets there within seconds.

## Why we built it this way

Running a server in 20 cities around the clock costs the same whether anyone is connected or not. Starting them on demand lets us include the VPN in every paid plan instead of charging more for it. It also means each server is new: its logs live in memory only and vanish when the server is deleted.

## Messages you might see

- **All of our VPN servers are busy right now. Please try again in a few minutes.** We limit how many servers run at once. Try a location marked **Ready**, or wait a few minutes.
- **New VPN connections are paused for the rest of the month. Locations that are already running still work.** We have reached our monthly limit for starting new servers. Pick a **Ready** location.
- **You've started a lot of locations recently. Please try again in a while.** One account can start a limited number of new servers per hour. Wait, or use a **Ready** location.

## A server restarted while I was connected

Occasionally a server is replaced while people are on it. The app notices, shows **Reconnecting**, and moves you to the replacement, usually in under a minute. You do not need to press anything.

## Related guides

- [Choose or change your VPN location](/vpn/choose-location)
- [Connect and disconnect dosya VPN](/vpn/connect-and-disconnect)
- [Fix a dosya VPN connection that will not start](/vpn/cannot-connect)
