---
{
  "articleId": "hc-quick-send",
  "locale": "en",
  "revision": 1,
  "title": "Send a file without an account with Quick Send",
  "summary": "Use Quick Send at dosya.dev/send to upload one file up to 1 GB, copy a link that works for six hours, and know when a share link from your account fits better.",
  "category": "sharing",
  "articleSlug": "quick-send",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against src/pages/send/index.astro, src/pages/send/[code].astro, src/components/send/{SendWidget,SendLimitsTable}.astro, src/lib/send/{limits,faq}.ts, apps/api/src/lib/send/{limits,ids}.ts, apps/api/src/pages/api/send/init.ts, apps/api/src/pages/api/send/[code]/{complete,download,meta}.ts and apps/api/migrations/0563_quick_send.sql. Uploads, the bot check and the daily limit were not exercised on production.",
  "related": [
    "hc-quick-send-link",
    "hc-create-link",
    "hc-link-expiry",
    "hc-password-link",
    "hc-lan-transfer"
  ],
  "keywords": [
    "quick send",
    "send file without account",
    "send large file free",
    "anonymous file upload",
    "temporary file link",
    "dosya.dev/send",
    "send file link no sign up"
  ]
}
---
Quick Send is a page on dosya.dev that turns one file into a download link, with no account and no email address on either side. The link lasts six hours from the end of the upload, then we delete the file. It suits a one-off handover, such as a video for a quick review or an installer for a friend.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/quick-send-help-workflow-2026-12-18.webp" alt="Four panels show choosing a file on dosya.dev/send, the upload percentage, the ready link with Copy link, and the time the link stops working." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>One file, one link, six hours. Keep your own copy, because an expired file cannot be brought back. <a class="workflow-map-full" href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## The limits

- **File size:** one file per link, up to 1 GB. To send a folder or several files, zip them first and send the zip.
- **Link lifetime:** six hours, counted from the moment the upload finishes. The time cannot be changed.
- **Uploads:** five files a day per connection. A shared connection, such as an office network or a VPN exit, shares that count.
- **Downloads:** as many as the recipient likes while the link is alive.

Quick Send works the same whether or not you are signed in to dosya. The file does not go into any workspace and does not use your storage.

## Steps

1. Open [dosya.dev/send](https://dosya.dev/send/) in any browser, on a computer or a phone.
2. Select **Choose a file**, or drop the file onto the box.
3. Wait while **One moment…** is shown. A short bot check runs here, usually without a puzzle.
4. Watch the percentage under **Sending your file…** and keep the tab open until it finishes.
5. When **Your link is ready** appears, select **Copy link** and paste the link into a chat, an email or a text message.
6. Read the line under the button, which says when the link stops working, and tell the recipient.

To send something else, select **Send another file**.

## If the upload stops

The page names the problem. **That file is too big** means the file is over 1 GB. **You have sent 5 files today** shows the time you can send again. **We could not check you are a person** asks you to reload the page and try again. **The upload stopped** usually points to a dropped connection: select **Try again**. If you close the tab during the upload, it cannot be resumed, so start over.

## When a share link from your account is better

Quick Send has one setting, and that is on purpose. If you need a password, your own expiry date, a download limit, a record of who opened the file, or a file larger than 1 GB, upload it to your dosya workspace and create a share link there. A free account includes 5 GB of storage. See [Create a secure file sharing link](/sharing/create-link).

## Expected result

You have a link of the form dosya.dev/send/ followed by a 12-character code. Opening it shows the file name, its size, the time left and a **Download** button. After six hours the same link shows **This link no longer works**.

## Related guides

- [Open a Quick Send link, or fix one that does not work](/sharing/quick-send-link)
- [Create a secure file sharing link](/sharing/create-link)
- [Setting link expiry and checking the actual expiration](/sharing/link-expiry)
- [Password protect a file sharing link](/sharing/password-link)
- [Send files between devices on the same network](/sharing/lan-transfer)
