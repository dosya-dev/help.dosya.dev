---
{
  "articleId": "hc-cli-parse-json-output",
  "locale": "en",
  "revision": 6,
  "title": "Parse Dosya CLI JSON in a script",
  "summary": "Preserve the Dosya CLI exit status, parse valid command-specific JSON even for partial failures, and gate dependent work on a verified success.",
  "category": "developers",
  "articleSlug": "cli-parse-json-output",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Reviewed locally on 2026-12-11 against apps/cli/src/output.ts, apps/cli/src/commands/sync.ts, apps/cli/src/sync/outcome.ts and apps/cli/src/commands/upload.ts for CLI 1.2.0. Production commands were not executed.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "cli parse json output",
    "Dosya CLI automation details",
    "Dosya help",
    "cloud storage API"
  ]
}
---
A robust shell wrapper preserves the Dosya process status before running `jq`. JSON output is command-specific, and batch commands normally emit usable success and failure receipts before exiting non-zero when any member failed: 1 for most batch commands, 6 for a partial `dosya sync run`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" alt="Four workflow panels show separating output, preserving the CLI exit class, validating command-specific JSON, and inspecting batch failure receipts." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>The diagram covers separating output, preserving the CLI exit class, validating command-specific JSON, and inspecting batch failure receipts before dependent work. <a class="workflow-map-full" href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Before you start

- Use temporary files with restrictive permissions for outputs that may contain names or IDs.
- Keep `set -o pipefail` when using a pipeline, or avoid a pipeline so the parser cannot hide the CLI status.
- Choose a precise `jq -e` assertion for the command’s documented response.

## Steps

1. Create separate stdout and stderr files, then run the command with `--json`; for example, `dosya whoami --json >result.json 2>result.err`.
2. Capture `status=$?` immediately and classify it without replacing it with `jq`’s status. Keep stderr beside that original numeric result.
3. When stdout is nonempty, run `jq -e . result.json` even after a nonzero exit. Preserve valid command output; if parsing fails, report that separately without losing the Dosya status.
4. Apply a command-specific selector, such as the required user identifier from `whoami` or the expected item collection from `ls`. There is no universal response envelope.
5. For `mv`, `rm`, recursive upload or download, trash, or star batches, inspect the command’s `failures` entries and successful counts; partial work normally produces valid JSON and exits 1. `dosya sync run --json` prints one object per sync pair with a `status` of `ok`, `partial` or `failed`, and a `files` list giving each planned action, its `path`, and `done` or `failed` with the server's reason; a partial run exits 6.
6. Start dependent work only when the Dosya status is 0 and the command-specific postcondition passes. Retain a sanitized partial receipt for recovery, then remove sensitive temporary files.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Dosya CLI overview with installation and command references for parse dosya cli json in a script." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>The CLI overview supplies the installation and command references used by “Parse Dosya CLI JSON in a script”. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Open full-size screenshot</a>.</figcaption></figure>

## Expected result

The wrapper preserves the CLI failure class, extracts useful receipts from valid nonzero output, and starts dependent work only after exit 0 and the command-specific postcondition both pass.

## Troubleshooting

**The JSON file is empty.** Read stderr and the saved process status; do not let `jq` become the reported failure.

**A batch exits 1 or 6 with valid JSON.** Preserve successful counts and failure entries, repair or report each failed member, and keep the overall task unsuccessful. For a sync run, `jq -r '.[].files[] | select(.status=="failed") | .path'` lists the files to retry.

**Warnings break parsing.** They should be on stderr. Remove stream merging and confirm the wrapper invokes the current CLI binary.

## Related guides

- [Authenticate the Dosya CLI](/developers/cli-authenticate)
- [Use CLI JSON output](/developers/cli-json-output)
- [Back up a folder with the dosya CLI](/developers/cli-backup-folder)
