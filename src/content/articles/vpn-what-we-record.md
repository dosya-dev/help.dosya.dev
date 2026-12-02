---
{
  "articleId": "hc-vpn-privacy",
  "locale": "en",
  "revision": 1,
  "title": "What dosya VPN records about you",
  "summary": "Read exactly what dosya VPN stores when you connect, what it never sees or keeps, where your key lives, and which DNS resolver the VPN uses.",
  "category": "vpn",
  "articleSlug": "what-we-record",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/api/migrations/0518_vpn.sql, apps/api/src/lib/vpn/usage.ts, apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/pages/api/internal/vpn/node/sync.ts, apps/api/src/lib/audit/non-audited.ts, apps/api/src/pages/api/vpn/index.ts, apps/vpn-node/image/setup.sh and apps/vpn-node/README.md. This guide describes the service as built on that date; it is not legal advice and does not replace the privacy policy.",
  "related": [
    "hc-vpn-overview",
    "hc-vpn-fair-use",
    "hc-sessions"
  ],
  "keywords": [
    "VPN logs",
    "no logs",
    "VPN privacy",
    "what data VPN keeps",
    "DNS"
  ]
}
---
We built dosya VPN to keep as little as we can while still running the service and enforcing its limits. This guide lists what that means in practice.

## What we never record

- **The websites and services you use.** Servers do not log destinations, and nothing about them is sent to our systems.
- **The contents of your traffic.**
- **The address you connect from.** VPN servers report usage to us by device key only. Our systems refuse a report that includes a client address.
- **Your private key.** It is made on your device, or in your browser for WireGuard profiles, and never leaves it.

## What we do keep

| What | Why | Detail |
| --- | --- | --- |
| Data used per month | To apply the fair-use allowance | One total per account for each month, upload plus download. No breakdown by site, app, or location. |
| Your VPN devices | So servers can recognise them | The name and type you gave, the public key, when it was added, and when it was removed. |
| When each device last connected | To show it in your device list | One timestamp per device, updated while it is connected. |
| Who started a server | To limit how many servers one account starts | When your **Connect** starts a quiet location, we record that your account started that location and when. Joining a location that is already running leaves no such record. |

We do not keep a history of your connections. Apart from the two records above, the last-connected time per device and the server starts, there is no list of sessions, times, or durations.

## Steps: see what we hold for your account

1. Sign in to the web app and open **VPN** in the sidebar.
2. Look at **Your devices**. Each row is one stored device with its last-connected time.
3. Look at **This month**. That figure is the stored total for the current month.

## Expected result

A device list and one monthly total are the VPN data tied to your account that you can review yourself. Removing a device there stops it connecting within 2 minutes.

## What a VPN server knows while you are connected

To route traffic, a running server necessarily holds your device's current address and public key in memory. Our servers are set up so that system logs are kept in memory only, not on disk. When a server is deleted after its location goes quiet, that memory is gone.

## DNS lookups

While connected, your device sends DNS lookups through the tunnel to Quad9 (9.9.9.9 and 149.112.112.112), an independent public resolver. Quad9 sees the lookups coming from the dosya server, not from your address. We do not run or log these lookups ourselves.

## Your dosya account is separate

Signing in to a VPN app is a normal dosya sign-in. Like any other session, it appears in your account's session list with its device and approximate location. That record is about the sign-in, not about what you do through the VPN. See the [sessions guide](/account/sessions).

Payments for a plan or a VPN subscription are handled by our payment provider, Apple, or Google, and are recorded as purchases.

## What other parties can still see

- **Your internet provider** sees that you send encrypted traffic to a dosya VPN server, and how much.
- **Websites** see the dosya server's address, and can still identify you through accounts, cookies, or browser fingerprinting.
- **The company that hosts our servers** can see traffic leaving the server towards websites, as with any VPN.

A VPN improves privacy on untrusted networks and hides your address from sites. It does not make you anonymous.

## Related guides

- [How dosya VPN works](/vpn/how-it-works)
- [Your monthly VPN data allowance](/vpn/monthly-data-allowance)
- [Reviewing active sessions](/account/sessions)
