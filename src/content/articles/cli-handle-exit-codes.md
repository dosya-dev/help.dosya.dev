---
{
  "articleId": "hc-cli-handle-exit-codes",
  "locale": "en",
  "revision": 6,
  "title": "Handle Dosya CLI exit codes",
  "summary": "Branch scripts on Dosya CLI exit codes, preserve stderr, and distinguish usage, authentication, network, permission, partial-run and maintenance results.",
  "category": "developers",
  "articleSlug": "cli-handle-exit-codes",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Reviewed locally on 2026-12-11 against apps/cli/src/index.ts, apps/cli/src/output.ts, apps/cli/src/errors.ts, apps/cli/src/sync/outcome.ts, apps/cli/src/commands/sync.ts, apps/cli/src/commands/verify.ts and apps/cli/src/commands/upload.ts for CLI 1.2.0. Production commands were not executed.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "cli handle exit codes",
    "Dosya CLI automation details",
    "Dosya help",
    "cloud storage API"
  ]
}
---
Dosya CLI uses stable process statuses for automation: 0 success, 1 generic failure, 2 usage, 3 authentication, 4 network, 5 forbidden, 6 partial, and 75 maintenance. Signal exits remain 130 for SIGINT and 143 for SIGTERM. Exit 6 arrived in CLI 1.2.0; run `dosya --version` to check yours.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" alt="Four workflow panels show capturing streams and status, telling a partial exit 6 from a failed exit 1, classifying usage or auth failures, and rescheduling maintenance." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>The diagram covers capturing streams and status, telling a partial run (exit 6) from a failed one (exit 1), classifying usage or auth failures, and rescheduling maintenance. <a class="workflow-map-full" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Before you start

- Capture stdout, stderr, and `$?` separately. Routine text and JSON use stdout; diagnostics, warnings, debug output, and progress use stderr.
- Decide which classes the job may retry. Authentication and permission failures need correction, not a tight retry.
- A 503 response with code `surface_disabled` maps directly to maintenance exit 75.

## Steps

1. Run the command without piping stdout directly into another process; first preserve both streams and the original exit status.
2. Treat 0 as command success. Treat 6 as a partial result: `dosya sync run` did some of the work but some files failed or deletions are held back, or `dosya verify` found files missing or different. Run the same command again, or read its `--json` output to see which files are affected. A recursive `dosya upload` still exits 1 when any file failed; with `--json` its receipt lists the uploaded and failed files.
3. Map 2 to invalid command syntax or arguments, 3 to a missing or rejected credential, and 5 to an authenticated caller lacking permission.
4. Map 4 to transport or connectivity failure. Apply bounded retry only when the command itself is safe to repeat.
5. Map 75 to temporary maintenance, including `surface_disabled`. Reschedule after an operator-approved delay rather than treating it as a permanent configuration error.
6. Record stderr and the numeric status. Preserve 130 and 143 as cancellations so a scheduler does not mislabel an interrupted job as application failure.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Dosya CLI overview with installation and command references for handle dosya cli exit codes." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>The CLI overview supplies the installation and command references used by “Handle Dosya CLI exit codes”. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Open full-size screenshot</a>.</figcaption></figure>

## Expected result

Automation branches on the original numeric status, retains human-readable diagnostics from stderr, and never parses an error message to guess whether failure was usage, auth, network, forbidden, or maintenance.

## Troubleshooting

**A pipeline reports the parser’s status.** Save the Dosya process status before invoking `jq`, or enable shell pipeline-status handling deliberately.

**Exit 1 has little detail.** Inspect stderr; it is the generic class for failures that do not map to a narrower status. For `dosya sync run`, exit 1 means nothing planned could be done, while exit 6 means part of it was.

**A job treated exit 6 as success.** Exit 6 is never success. A scheduler that only checks for non-zero already catches it; one that only checks for 1 misses it.

**A retry could mutate data twice.** Verify remote state first. An exit code identifies the failure class, not whether the server committed before the connection ended.

## Related guides

- [Authenticate the Dosya CLI](/developers/cli-authenticate)
- [Use CLI JSON output](/developers/cli-json-output)
- [Back up a folder with the dosya CLI](/developers/cli-backup-folder)
