---
{
  "articleId": "hc-web-command-search",
  "locale": "en",
  "revision": 1,
  "title": "Search Dosya with Command-K or Ctrl-K",
  "summary": "Open global search from the keyboard, find files, settings, integrations, and help, then choose the correct result group without losing workspace context.",
  "category": "files",
  "articleSlug": "search-with-command-k",
  "status": "published",
  "lastReviewed": "2026-10-15",
  "verification": "Verified from apps/web/src/components/layout/global-search.tsx and its current component tests on 2026-10-15, including shortcuts, two-character file requests, result limits, keyboard behavior, workspace reset, recents, and help-center links. No production search query was submitted.",
  "related": ["hc-search-files", "hc-search-exact-file-name", "hc-navigate-web-app", "hc-image-editor"],
  "keywords": ["Command K search", "Ctrl K search", "Dosya global search", "search cloud files", "find settings", "help center search"]
}
---
The large header field labeled **Search files, settings, integrations, help** is Dosya’s global search. Press **Command-K** on macOS or **Ctrl-K** on Windows and Linux to focus it. Press `/` when the cursor is outside another input to open the same field.

Global search combines destinations, integrations, help articles, and file or folder matches from the active workspace. It differs from the smaller **Search files...** control on the Files page, which narrows the current Files view.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-light-href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/web-command-search-workflow-map-2026-10-15.webp" alt="Global-search keyboard workflow showing the shortcut, query, grouped results, and final destination verification." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Open the header search from the keyboard, distinguish the result group, and verify the active workspace before opening a file. <a class="workflow-map-full" href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-light-href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Steps: search from the keyboard

1. Check the active workspace when the target is a file or folder, because file results come from that workspace.
2. Press **Command-K** or **Ctrl-K**; use `/` only when focus is not already inside a field or rich-text editor.
3. Type at least **two characters** to start the debounced file-and-folder request; Dosya waits 250 milliseconds after typing stops.
4. Read the result headings: **Files & folders**, **Go to**, **Integrations**, and **Help**. A strong destination match can appear first as the selected top result.
5. Move with Arrow Down or Arrow Up and press Enter, or choose a row with the pointer. Choose **See all** beside Files or Help when the short list is insufficient.
6. Confirm the destination, workspace, folder, or help-center address after navigation; press **Escape** to close the list without opening a result.

## Result behavior

The compact list shows up to five file matches and three folder matches. **See all** beside Files opens the full search page with the same query. Help results open help.dosya.dev in a separate browser tab, and **See all** beside Help opens the help center’s complete matching list.

With an empty query, the field shows recent non-help destinations for the signed-in user and active workspace. Choosing a file, folder, setting, or integration records it as a recent item. Help articles are not placed in this recent list.

When no row is selected, Enter opens `/search` with the query. When a strong match is preselected, Enter opens that result instead. Arrow keys wrap from the last row to the first and back again.

Switching workspace clears the query, closes the menu, removes old file results, and invalidates an in-flight request. This prevents a delayed response from the previous workspace appearing under the new one.

## Expected result

The shortcut focuses global search, the list separates matches by purpose, and the selected result opens in the correct workspace or external help-center tab.

## Troubleshooting

**No file results appear for one character.** Continue until the query contains two characters. Static destinations can rank sooner, but the file API does not run below that threshold.

**The shortcut does not open search while editing text.** Command-K and Ctrl-K are left to a rich-text field for its own link command. Click outside the editor or select the header field directly.

**The message says “Couldn't search files.”** Settings, integrations, and locally loaded help results may still appear. Retry after checking connectivity, then use the full Files search if the workspace request continues to fail.

**A known file is missing.** Confirm the workspace first. Global file matches observe membership and visibility rules and do not combine private content from every workspace.

**Enter opened a page instead of full search.** A strong top hit was already selected. Press Arrow Down to another row, click **See all**, or refine the query.

## Related guides

- [Search for files in the correct workspace](/files/search-files)
- [Search for an exact file name](/files/search-exact-file-name)
- [Find your way around the web app](/account/navigate-web-app)
- [Edit an image in the web app](/files/edit-image)
