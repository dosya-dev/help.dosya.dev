---
{
  "articleId": "hc-vpn-fair-use",
  "locale": "en",
  "revision": 1,
  "title": "Your monthly VPN data allowance",
  "summary": "Check how much dosya VPN data you have used this month, what counts towards the 500 GB fair-use allowance, and what happens if you reach it.",
  "category": "vpn",
  "articleSlug": "monthly-data-allowance",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/usage.ts, apps/api/src/lib/constants.ts, apps/api/migrations/0518_vpn.sql, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw and apps/web/src/i18n/messages/en.json. The limit was not reached on a test account for this guide.",
  "related": [
    "hc-vpn-privacy",
    "hc-vpn-plans",
    "hc-vpn-connect"
  ],
  "keywords": [
    "VPN data limit",
    "fair use",
    "500 GB",
    "VPN usage",
    "This month"
  ]
}
---
dosya VPN includes 500 GB of traffic each calendar month under fair use. Most people use a small part of that. The allowance exists so that a few very heavy connections cannot slow the shared servers for everyone else.

## Steps: check your usage

- **In an app:** the home screen shows a **This month** card or row, for example **12.4 / 500 GB**.
- **On the web:** open **VPN** in the web app. The **This month** card shows the amount used and the date it resets.

The figure can lag a few minutes behind your real usage, because servers report totals at intervals.

## Expected result

You see a single figure for the whole account. On the web, the card also names the date the figure returns to zero.

## What counts

- Both directions count: what you download and what you upload through the VPN.
- All devices on your account add up to one total.
- Devices behind a router that uses your profile count too.
- Traffic while the VPN is off does not count.

As a rough guide, an hour of HD video is about 3 GB and an hour of 4K video is about 7 GB. Browsing, email, and messaging use far less.

## When the month resets

Usage returns to zero at the start of the 1st of each month, in UTC. Depending on your time zone, that can be the evening of the last day of the month or the morning of the 1st.

Unused data does not carry over to the next month.

## If you reach the allowance

The VPN stops for the rest of the month and the app shows:

> You've used this month's fair-use allowance. The VPN is back on the 1st.

A device that is connected at that moment is disconnected within a few minutes. Your account, files, plan, and devices are not affected, and nothing extra is charged. The VPN works again automatically after the reset.

There is no way to buy more VPN data for the current month. If your work regularly needs more than the allowance, [contact support](/troubleshooting/contact-support) and tell us what you use it for.

## Reduce your usage

- Disconnect while downloading large files that do not need the VPN, such as game updates.
- Lower the video quality in streaming apps.
- Check for backup or sync apps that upload in the background while you are connected.
- Remove VPN devices you no longer recognise. See [Add, review, and remove VPN devices](/vpn/manage-devices).

## What we do not count

We keep one total per account per month. We do not record which sites or services the data went to, and we do not break it down by app. [What dosya VPN records about you](/vpn/what-we-record) lists everything we keep.

## Related guides

- [What dosya VPN records about you](/vpn/what-we-record)
- [Who can use dosya VPN and how to get it](/vpn/plans-and-subscriptions)
- [Connect and disconnect dosya VPN](/vpn/connect-and-disconnect)
