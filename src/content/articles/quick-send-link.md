---
{
  "articleId": "hc-quick-send-link",
  "locale": "en",
  "revision": 1,
  "title": "Open a Quick Send link, or fix one that does not work",
  "summary": "Download a file someone sent you with Quick Send, read the time left, and find out why a Quick Send link says it no longer works.",
  "category": "sharing",
  "articleSlug": "quick-send-link",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against src/pages/send/[code].astro, src/lib/send/{limits,faq}.ts, apps/api/src/lib/send/{limits,ids,store}.ts, apps/api/src/pages/api/send/[code]/{meta,download,report}.ts and apps/api/migrations/0563_quick_send.sql. Downloads, resumed downloads and the report form were not exercised on production.",
  "related": [
    "hc-quick-send",
    "hc-unavailable-link",
    "hc-create-link"
  ],
  "keywords": [
    "quick send link expired",
    "this link no longer works",
    "download quick send file",
    "dosya.dev/send link",
    "quick send wrong code",
    "report quick send file",
    "quick send download failed"
  ]
}
---
When someone sends you a file with Quick Send, you get a link that starts with dosya.dev/send/. You do not need an account or an app to download it. The link only works for six hours after the sender finished the upload, so download the file soon after you receive it.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" alt="Four panels show the Quick Send page with file name and size, the countdown, the Download button and the saved file in the downloads folder." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>The countdown on the page is the only deadline. When it reaches zero, the file is gone for everyone. <a class="workflow-map-full" href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## What the page shows

A working link shows the file name, its size and "available for" followed by the hours and minutes left. Below that is the **Download** button. The file is always saved as a download and never opens inside the browser. Only open files you were expecting.

You can download the file again, or pass the link on, as often as you like until the time runs out.

## Steps

1. Open the link exactly as you received it, without adding or removing characters.
2. Check the file name and size against what the sender told you.
3. Note the time left next to "available for".
4. Select **Download** and choose where to save the file if your browser asks.
5. Wait for your browser to finish the download, then open the file from your downloads folder.
6. If the file looks wrong or harmful, open **Report this file**, pick a reason, and select **Send report**.

## When the page says This link no longer works

Every problem shows the same message, **This link no longer works**, so the page cannot tell you which one happened. The usual causes:

- **The six hours are over.** We delete the file soon after the link expires and cannot restore it. Ask the sender to send it again.
- **The code is wrong.** A code has 12 characters, using lowercase letters and the digits 2 to 9. It never contains 0, 1, o, l or i. A code copied from a screenshot or read aloud is easy to get wrong, so ask for the link as text.
- **The upload never finished.** If the sender closed the tab early, no link was created.
- **The file was reported or removed.** When separate people report a file, the link stops working while we review it.

## Download problems

If a large download stops partway, start it again. Download managers that resume from where they stopped are supported. Asking for the file many times in a minute from one connection gets a short wait before the next try. When the countdown reaches zero, the page reloads and the link stops working, so start a big download well before then.

## Expected result

The file is in your downloads folder with the name shown on the page, and its size matches the size the page listed.

## Related guides

- [Send a file without an account with Quick Send](/sharing/quick-send)
- [Troubleshoot an unavailable sharing link](/sharing/unavailable-link)
- [Create a secure file sharing link](/sharing/create-link)
