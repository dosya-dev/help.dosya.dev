---
{
  "articleId": "hc-personas-read-on-phone",
  "locale": "en",
  "revision": 2,
  "title": "Read photos for Personas on your phone",
  "summary": "Choose when the dosya app reads photos for Personas, keep it reading in the background on iPhone or Android, and check progress and waiting reasons.",
  "category": "files",
  "articleSlug": "personas-read-on-phone",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Source-reviewed locally on 2026-11-27 against apps/mobile/app/personas/index.tsx, apps/mobile/src/personas/PersonasSettings.tsx, apps/mobile/src/personas/ProgressCard.tsx, apps/mobile/src/personas/FirstRun.tsx, apps/mobile/src/personas/device/gate.ts, apps/mobile/src/personas/device/settings.ts, apps/mobile/src/personas/device/background.ts, apps/mobile/src/personas/device/background-strings.ts, apps/mobile/src/personas/device/models.ts, apps/mobile/src/personas/device/engine-host.ts, apps/mobile/modules/dosya-personas-background/index.ts, apps/mobile/src/files/menu/MenuSections.tsx and apps/mobile/src/i18n/messages/en.json. Background reading on a real iPhone or Android phone, iOS 26 continued reading, the Android notification, battery use and the store release that carries these settings were not tested.",
  "related": [
    "hc-personas",
    "hc-personas-not-reading",
    "hc-personas-read-on-computer",
    "hc-mobile-vault-unlock"
  ],
  "keywords": [
    "Personas phone",
    "Personas background reading",
    "When Personas reads",
    "read photos while charging",
    "Personas battery",
    "Personas mobile data"
  ]
}
---
On a phone, the dosya app reads your photos for Personas itself. You decide when it may do that: only while the app is on screen, while the phone charges, or at any time. The phone also checks Wi-Fi, battery and temperature, so reading does not eat into your data plan or leave you with a flat battery.

These settings belong to this phone only. Your computer and your other phones keep their own choices.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-read-on-phone-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" alt="Four panels show opening Personas on the phone, opening its settings, choosing when it reads, and deciding on mobile data." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption><strong>While charging</strong> is the default; turn on <strong>Use mobile data</strong> to read away from Wi-Fi. <a class="workflow-map-full" href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Before you start

- Sign in to the dosya app and select the workspace whose photos you want grouped.
- Turn Personas on for yourself in that workspace. The first steps are in [Find and name people with Personas](/files/personas).
- Have your Vault passphrase or recovery code ready. Personas uses it to protect your people. See [Unlock Vault on mobile](/files/mobile-vault-unlock).
- Open Personas once with the app in front and a connection. On first use the app downloads about 40 MB of files it needs to read faces, and it only does this while it is open.

## Steps: open Personas and its settings

1. In the **Files** tab, open the side menu and tap **Personas**.
2. If you see **Find people in your photos**, tap **Start reading on this device**. Set up or unlock Vault if the app asks.
3. Tap the gear in the top corner. Its name for screen readers is **Personas settings**.

## Steps: choose when your phone reads

1. In **Personas settings**, find **When Personas reads**.
2. Pick when the phone may read photos:
   - **Only while dosya is open**: reading happens only while the app is on screen. The phone still needs to be on a charger.
   - **While charging**: the default. Reading happens with the app open or in the background, as long as the phone is charging.
   - **Any time**: reading happens on battery too. It waits when the battery is below 20% and the phone is unplugged, or when Low Power Mode is on.
3. Decide on **Use mobile data**. It is off at first, which means photos are read only on Wi-Fi. Turn it on to allow reading over your mobile connection.

Whichever option you pick, reading waits while the phone is hot. Background reading also waits while dosya is playing music or audio.

## iPhone: background reading

With **While charging** or **Any time**, iPhone decides when dosya gets time in the background. In practice this is mostly overnight while the phone charges, so progress can arrive in batches.

- If **Background App Refresh is off for dosya** appears under the options, tap **Open Settings** and turn Background App Refresh on for dosya.
- On iOS 26 or later with **Any time**, the progress card on the Personas screen offers **Keep reading in background**. Tap it before you leave the app. iPhone then shows **Reading photos for Personas** with a count while it keeps going.
- Avoid swiping dosya out of the app switcher. iPhone may stop giving it background time after that.

## Android: background reading

- When you first pick **While charging** or **Any time**, dosya asks once to send notifications. Allow it. Android needs a visible notification for the app to keep reading behind the scenes.
- While it reads, a notification says **Reading photos for Personas** with a count. Its **Pause** button pauses Personas on this phone.
- If you see **Tap to keep reading photos for Personas**, tap it. The app opens and carries on.
- If **Notifications are off for dosya** or the battery warning appears under the options, tap **Open Settings** and allow dosya to run in the background. Phone makers name these controls differently.

The same kind of phone battery limits can hold back backup too. [Review battery restrictions that pause backup](/files/mobile-backup-battery-restrictions) walks through them.

## Check progress

- The card at the top of the Personas screen shows **Read … of … photos on this device**, a progress bar and **Pause** or **Resume**.
- Under the bar, **Keeps reading in the background while charging** or **Keeps reading in the background** confirms that background reading is set up.
- If the count stops, the card names what it is waiting for, such as **Waiting for Wi-Fi** or **Waiting for a charger**.
- In **Personas settings**, the **Last background read** line says when the phone last read in the background and how many photos it got through.
- The card goes away once every photo is read.

The newest photos are read first. A person shows up once their face has been found in at least 3 photos.

## Expected result

Your phone reads photos under the conditions you picked, the count on the Personas card rises over time, and new people appear in the grid. Photos this phone reads are added to your encrypted people index, so your other devices see the same people.

## Related guides

- [Find and name people with Personas](/files/personas)
- [Fix Personas when photos are not being read](/files/personas-not-reading)
- [Read photos for Personas on a computer](/files/personas-read-on-computer)
- [Unlock Vault on mobile](/files/mobile-vault-unlock)
- [Review battery restrictions that pause backup](/files/mobile-backup-battery-restrictions)
