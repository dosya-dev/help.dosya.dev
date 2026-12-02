---
{
  "articleId": "hc-personas-read-on-computer",
  "locale": "en",
  "revision": 2,
  "title": "Read photos for Personas on a computer",
  "summary": "Compare the desktop app and a browser for Personas reading, keep it running, pause one device, and see how your devices share the photos already read.",
  "category": "files",
  "articleSlug": "personas-read-on-computer",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/web/src/pages/personas/index.tsx, apps/web/src/components/personas/progress-card.tsx, apps/web/src/lib/personas-device/engine-host.ts, apps/web/src/lib/personas-device/reader.ts, apps/web/src/lib/personas-device/reader-pool.ts, apps/desktop/src/renderer/pages/PersonasPage.tsx, apps/desktop/src/renderer/components/settings/PersonasSection.tsx, apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/renderer/lib/personas-device/engine-host.ts, packages/personas-engine/src/engine.ts, apps/web/src/i18n/messages/en.json and apps/mobile/src/i18n/messages/en.json. Reading speed, behaviour with the desktop window minimised or closed to the tray, and sharing of read photos between real devices were not tested.",
  "related": [
    "hc-personas",
    "hc-personas-read-on-phone",
    "hc-personas-not-reading",
    "hc-desktop-install"
  ],
  "keywords": [
    "Personas desktop app",
    "Personas browser",
    "Personas reading speed",
    "pause Personas",
    "Personas multiple devices",
    "read photos on computer"
  ]
}
---
Personas can read your photos in the dosya desktop app or in a browser at app.dosya.dev. Both read on the computer in front of you. They differ in how fast they go and in when they stop.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" alt="Four panels show opening Personas on a computer, starting reading, keeping the app or tab open, and checking progress." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>The desktop app keeps reading while open; a browser reads only while the dosya tab is visible. <a class="workflow-map-full" href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Choose where to read

**Desktop app.** This is the quickest place to read. On a computer with spare processor cores, the app works on several photos side by side. It keeps going while the app is open, even when its window is not in view. The phone app says the same thing on its first screen: **Reading is faster on the desktop app.**

**Browser.** Reading runs only while the dosya tab is visible. Switch to another tab or minimise the window and it stops, then starts again when you come back. On a phone or tablet browser, it reads one photo at a time to save memory.

**Phone app.** Your phone can also read, including in the background. See [Read photos for Personas on your phone](/files/personas-read-on-phone).

You do not have to choose only one. Photos that one of your devices has read are recorded in your encrypted people index, and your other devices skip them.

## Steps: read in the desktop app

1. Install the app and sign in. See [Installing and signing in to the desktop app](/desktop/install-and-sign-in).
2. Select the workspace, then open **Personas** in the sidebar under Files. If it is missing, update the app.
3. Select **Start reading on this device**, then set up or unlock Vault if asked.
4. Leave the app open. The progress card counts the photos read on this device.

## Steps: read in a browser

1. Open app.dosya.dev in a recent browser and select the workspace.
2. Open **Personas** in the Files sidebar and select **Start reading on this device**.
3. Keep the dosya tab in front while it reads. On first use, the browser downloads about 35 MB of files it needs to read faces.

If the card says **This browser can't read photos. Your other devices can.**, this browser lacks something the reader needs. Update it or try another browser, or read in the desktop app instead.

## Pause one device

- Select **Pause** on the progress card, then **Resume** when you want it to continue.
- Or open **Personas settings** and switch **Read on this device** off or on.

Pausing affects only the computer you pause. Your phone and other computers carry on with their own settings.

## Expected result

The count on the progress card rises while the desktop app is open or the browser tab is visible. The newest photos come first. People appear on every device you sign in to once their face has been found in at least 3 photos.

## Related guides

- [Find and name people with Personas](/files/personas)
- [Read photos for Personas on your phone](/files/personas-read-on-phone)
- [Fix Personas when photos are not being read](/files/personas-not-reading)
- [Installing and signing in to the desktop app](/desktop/install-and-sign-in)
