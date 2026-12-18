---
{
  "articleId": "hc-mobile-imessage-share-link",
  "locale": "en",
  "revision": 1,
  "title": "Send a dosya link from the Messages app",
  "summary": "Use the dosya app in the iPhone Messages drawer to pick a workspace file and drop a share link into the conversation, with expiry and an optional password.",
  "category": "sharing",
  "articleSlug": "mobile-imessage-share-link",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/mobile/targets/imessage/{MessagesViewController,MessagesRootView,ShareLinkService,expo-target.config}.swift/js, apps/mobile/targets/_ui/{BrowserView,BrowserModel}.swift, apps/mobile/targets/_core/{APIClient,AppLock}.swift, apps/mobile/app.config.ts and apps/api/src/lib/share/create.ts. Not tested on a physical iPhone: the name and placement of the Messages apps button come from iOS and vary between iOS versions, and the share page preview shown to recipients was not checked.",
  "related": [
    "hc-mobile-share",
    "hc-revoke-link",
    "hc-link-expiry",
    "hc-password-link",
    "hc-mobile-biometric-lock"
  ],
  "keywords": [
    "dosya iMessage",
    "send dosya link in Messages",
    "iMessage app dosya",
    "share file link iPhone Messages",
    "dosya Messages drawer",
    "Unlock dosya.dev Messages",
    "iMessage link expiry password"
  ]
}
---
The dosya app for iPhone includes a small app for Messages. It lets you browse your workspaces inside a conversation, tap a file, and get a share link for it typed into the message field. The file itself is not attached: recipients get a link, so it works for iMessage, SMS and people on other phones alike.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" alt="Four panels show opening dosya from the Messages app drawer, picking a file, setting link options and sending the link." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tapping a file creates a new share link and places it in your message, ready for you to send. <a class="workflow-map-full" href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Before you start

Sign in to the dosya app on the same iPhone. The Messages app uses that sign-in. If you are signed out, it shows "Sign in to dosya to use it here." with an **Open dosya** button.

Your workspace role needs permission to create share links, and any rules an admin set for links still apply. Vault workspaces and folders under a folder lock are not listed.

## Find your file

The workspace name at the top is a menu when you belong to more than one workspace. At a workspace's top level you see **Recent**, with its newest files, followed by folders and **In this folder**. Drag the drawer up to the full-height view to get a **Search** field. Messages remembers the workspace you last sent from.

## Link settings

The bar under the list shows what the next link will use, for example "Expires · Default". Tap **Options** to open **Link settings**:

- **Expires:** **Default** (the workspace's own setting), **24 hours**, **7 days**, **30 days**, **90 days** or **Never**. Free plan links last up to 7 days, whatever you choose.
- **Password (optional):** at least 8 characters. It applies to the next link only and is then cleared, while your expiry choice stays.

After a send, the bar shows the expiry date the link really received.

## Steps

1. Open a conversation in Messages and tap the apps button beside the message field.
2. Choose **dosya** from the list of apps.
3. Pick the workspace from the menu at the top, then open the folder that holds your file.
4. Tap **Options** if you want a different expiry or a password, then tap **Done**.
5. Tap the file. A spinner shows on its row while the link is made, then the link appears in the message field.
6. Press Send in Messages, and check the bar shows the expiry you expected.

Each tap creates a separate link. To stop one working later, revoke it like any other share link.

## With App lock on

When **App lock** is set in dosya and the app is locked, the Messages drawer shows a lock and **Unlock dosya.dev** instead of your workspaces and folder names. Tap **Open dosya**, unlock, and return to the conversation. No link is created while the lock is closed.

## Expected result

The message field holds a dosya link, the person receives it once you press Send, and the bar under the list shows the link's real expiry.

## Related guides

- [Share a Dosya file from your phone](/sharing/mobile-share)
- [Revoking a sharing link](/sharing/revoke-link)
- [Setting link expiry and checking the actual expiration](/sharing/link-expiry)
- [Password protect a file sharing link](/sharing/password-link)
- [Set a mobile app PIN and enable biometric unlock](/account/mobile-biometric-lock)
