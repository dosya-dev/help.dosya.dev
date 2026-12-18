---
{
  "articleId": "hc-website-badge",
  "locale": "en",
  "revision": 1,
  "title": "Add the Backed up with dosya.dev badge to your website",
  "summary": "Pick a light, dark or automatic badge in Integrations, copy the HTML, and paste it into the footer of a WordPress, Squarespace, Wix, Webflow, Shopify or plain HTML site.",
  "category": "integrations",
  "articleSlug": "website-badge",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/web/src/pages/integrations/badge.tsx, apps/web/src/lib/integrations.ts (badgeSnippet, BADGE_FILES, BADGE_SIZE), apps/web/src/components/layout/dashboard-sidebar.tsx and apps/web/src/i18n/messages/en.json. The builder steps were taken from the page text and were not repeated inside each website builder.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups",
    "hc-rclone-copy",
    "hc-s3-connect"
  ],
  "keywords": [
    "website badge",
    "backed up with dosya badge",
    "backup badge footer",
    "dosya badge html",
    "add badge to wordpress footer",
    "trust badge backup",
    "embed dosya badge"
  ]
}
---
The website badge is a small "Backed up with dosya.dev" image you can place in your site's footer. It tells visitors that the site's backups are kept on dosya. It is meant for sites whose backups really are stored here, whether through the WordPress plugin, rclone, S3 or another tool.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-light-href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/website-badge-help-workflow-2026-12-18.webp" alt="Four panels show opening Website badge in Integrations, picking a style, copying the code and the badge in a site footer." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>The image loads from dosya.dev, so a pasted badge stays current without any change on your side. <a class="workflow-map-full" href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-light-href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Before you start

Your site's backups should already be going to dosya. If they are not, set that up first. For WordPress, see [Connect a WordPress site](/integrations/wordpress-connect).

You need a way to add a snippet of HTML to your footer. Most website builders have a code or embed block for this.

## Pick a style

The page offers three styles. The preview shows how the badge looks on a light page and on a dark page.

- **Auto:** follows your visitor's light or dark setting. Use this when your site has both modes.
- **Light:** for light footers.
- **Dark:** for dark footers.

The badge is 213 by 32 pixels and links to dosya.dev. Please do not recolour or redraw it.

## Steps

1. In the dosya web app, open **Integrations** in the sidebar and select the **Website badge** card.
2. Under **Pick a style**, choose **Auto**, **Light** or **Dark**, and check both previews.
3. Under **Copy the code**, copy the whole HTML snippet.
4. Under **Add it to your site**, select the tab for your builder: WordPress, Squarespace, Wix, Webflow, Shopify or **Any HTML site**.
5. Follow the three short instructions on that tab to paste the code into your footer, then save or publish.
6. Open your live site, find the badge in the footer, and click it to confirm it opens dosya.dev.

## Builder notes

- **WordPress:** a block theme uses the Footer template part with a Custom HTML block. A classic theme uses a Custom HTML widget in a footer area.
- **Squarespace:** add a Code block to the footer and turn off its Display Source option after pasting.
- **Wix:** after pasting, drag the embed box into the footer and size it to 213 by 32.
- **Any HTML site:** paste the code inside the footer, just before the closing footer tag, then upload or deploy the change.

If the badge does not show, check that the full snippet was pasted, including the opening and closing link tags. If your site blocks images from other domains, allow images from dosya.dev.

## Expected result

The badge sits in your site's footer in the style you chose, and clicking it opens dosya.dev in the browser.

## Related guides

- [Connect a WordPress site](/integrations/wordpress-connect)
- [Manage WordPress backups](/integrations/wordpress-backups)
- [Copying files with rclone over WebDAV](/integrations/rclone)
- [Connect an S3-compatible client](/integrations/s3-connect)
