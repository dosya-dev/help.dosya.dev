---
{
  "articleId": "hc-album-places",
  "locale": "en",
  "revision": 1,
  "title": "See your photos by place and trip",
  "summary": "Use the Places tab to see photos with a location grouped into trips, open a trip on its route map and understand why a photo is missing.",
  "category": "files",
  "articleSlug": "album-places",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* and apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. Trip grouping was checked against the grouping code, not against a large real photo library.",
  "related": [
    "hc-album-get-started",
    "hc-album-search",
    "hc-map-missing-photo",
    "hc-album-create"
  ],
  "keywords": [
    "Places",
    "photo trips",
    "photos on a map",
    "GPS photos",
    "trip album",
    "photos by location",
    "missing location"
  ]
}
---
Places groups your photos and videos into trips using the location your camera or phone saved in each file. A trip card shows a few covers, a small route map, the dates and the number of items.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-places-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-places-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-places-help-workflow-2026-12-18.webp" alt="Four panels show opening Places, choosing a trip card, following the route map and checking a photo without a place." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Only photos and videos that carry a real location appear in Places. <a class="workflow-map-full" href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-places-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## How trips are made

- Only items with real GPS data in their EXIF details count. Photos without a location never appear here.
- Items join one trip while there is no gap of more than two days between them, and a trip lasts at most about a month.
- Each trip is named after its nearest towns, for example "Kaş · Kalkan +2".
- Archived photos are left out. See [Archive photos to tidy your timeline](/files/album-archive).
- If more than 20,000 of your items have a place, only the newest 20,000 are grouped, and the page says so.

## Steps

1. In Album, open the **Places** tab.
2. Scroll the trip cards. The heading counts how many trips we found.
3. Select a trip to open its route map, with one numbered section per place.
4. Open a photo, or right-click it for **Add to album** or **Archive**.
5. To keep a trip, select its photos from the timeline and add them to a **Trip** album, which shows the same kind of route map.
6. Check the photo you expected. If it is missing, open its details in Files and look for a location.

## When a photo is not in Places

- **No location in the file.** Many apps strip location when you share or export a photo. Upload the original instead.
- **It is archived.** Unarchive it from the **Archive** tab.
- **You cannot open it.** Places follows the same access rules as Files.

If a trip you opened says **This trip is no longer here.**, its photos were moved, archived or deleted since the list was made. Go back to **Places** to see the current trips.

## Expected result

Every located photo you can open belongs to one trip, and trips are listed newest first.

## Related guides

- [Search your photos by person, place or date](/files/album-search)
- [Create and manage albums](/files/album-create)
