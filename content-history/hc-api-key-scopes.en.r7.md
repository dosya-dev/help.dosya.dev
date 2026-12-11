---
{
  "articleId": "hc-api-key-scopes",
  "locale": "en",
  "revision": 7,
  "title": "Choose read, upload, backup or full API-key permission",
  "summary": "Choose Read-only, Upload only, Backup or Full access from the operations the client needs, then prove both an allowed request and a denied boundary.",
  "category": "developers",
  "articleSlug": "api-key-scopes",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Reviewed locally on 2026-12-11 against apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.backup.unit.test.ts, apps/api/src/lib/access/create-only.ts and apps/api/src/middleware.ts. Production status: the Backup permission and the Upload only refusal of same-name uploads are live; the examples were not run against the live service for this revision.",
  "related": [
    "hc-api-key",
    "hc-api-key-backup",
    "hc-api-key-folder",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "API key scope",
    "read key",
    "upload key",
    "backup key",
    "full access",
    "least privilege",
    "cloud storage"
  ]
}
---
Dosya permissions are separate operation classes rather than a ladder. **Upload only** does not include reads, **Backup** adds reads and new versions but never removal, and enabled protocols never add missing capabilities.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" alt="Four panels compare the four permissions, keep Full access for removal and sharing, test an allowed request, and verify an operation outside the scope is refused." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Four panels compare Read-only, Upload only, Backup and Full access, keep Full access for removal and sharing, test an allowed request, and verify an operation outside the scope is refused. <a class="workflow-map-full" href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Permission model

**Read-only** lists and downloads. **Upload only** owns upload transactions and can create destination folders, but cannot list existing data or change a file that is already there. **Backup** combines both and can also add a new version of an existing file; it cannot delete, trash, rename, move, copy, share, or manage members, keys or settings. **Full access** covers every operation the member role allows, still bounded by the key's restrictions.

For REST, GET, HEAD, and OPTIONS normally require read. Every `/api/upload/*` route and `POST /api/folders` require write. The sync routes behind `dosya sync` and `dosya upload --skip-existing` (`/api/sync/manifest`, `/api/sync/commit`, `/api/folders/batch` and `/api/sync/chunks/*`) need read and write together, which only Backup and Full access hold. Unclassified mutations fail closed as Full access operations.

## Steps

1. Write down the exact endpoints and methods the client will call, including verification or cleanup requests.
2. Choose **Read-only** when all required work is listing or downloading, **Upload only** when the job only adds new files and verifies elsewhere, or **Backup** when an unattended job uploads, re-sends changed files as versions and checks the result itself.
3. Select **Full access** only when the workflow must rename, move, share, delete, or manage the workspace.
4. Add protocol, workspace, origin, usage, and expiry guards without assuming they replace the operation permission.
5. Generate the key and run one intended request whose status and output prove the chosen capability works.
6. Run one harmless request outside that class and require `This credential's scope is '<scope>' and cannot perform METHOD /path`.

## Important upload detail

The Upload only card says **Add new files. Cannot read or delete what is already there.** An upload aimed at a live file, by its ID or by a name the folder already holds, is refused with `This API key can only upload new files; it cannot replace an existing file.` A file in the trash does not count, so that upload becomes a new file beside it.

The Backup card says **Read, upload and add new versions. Cannot delete, rename, move or share.** The same upload with a Backup key becomes a new version, and the previous bytes stay in the file's version history. Each workspace keeps a limited number of versions per file, so many re-uploads of one file eventually push its oldest version out.

A key's effective access is the intersection of permission, selected surface, workspace or folder reach, current role, IP and time conditions, usage limits, plan rules, and content locks. Full access does not bypass any of those controls.

Keys cannot be edited after creation. To narrow or widen a production credential, duplicate its available settings, generate a new secret, migrate the client, and revoke the former key after validation.

## Expected result

The selected key performs the one required operation class, the deliberate boundary request receives the exact scope refusal, and no restriction is mistaken for an additional grant.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-12-11.webp"><img src="/screenshots/api-key-permission-2026-12-11.webp" alt="Dosya API-key permission step with Read-only, Upload only, Backup and Full access choices for a least-privilege credential." width="580" height="737" loading="lazy" decoding="async" /></a><figcaption>Choose the narrowest permission and validate both sides of its boundary. <a href="/screenshots/api-key-permission-2026-12-11.webp">Open full-size screenshot</a>.</figcaption></figure>

## Related guides

- [Create and manage an API key](/developers/api-key)
- [Create a backup API key](/developers/api-key-backup)
- [Restrict a key to a folder](/developers/api-key-folder-access)
- [Limit protocol surfaces](/developers/api-key-protocols)
