---
{
  "articleId": "hc-sftp-verify-host-key-change",
  "locale": "en",
  "revision": 6,
  "title": "Verify an SFTP host key change",
  "summary": "Compare a changed SFTP host key with the fingerprint we publish, replace the saved key only after an exact match, and reconnect with confidence.",
  "category": "integrations",
  "articleSlug": "sftp-verify-host-key-change",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Source-reviewed locally on 2026-10-14 against apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/status/src/probes/sftp.ts, and apps/help/src/content/articles/sftp-connect.md. A real rotation was not exercised. The production host-key fingerprint (sftp.dosya.dev port 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) was checked 2026-12-11 against ssh-keyscan of the production gateway and matches the key file on the gateway.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "sftp verify host key change",
    "SFTP connection reliability details",
    "Dosya help",
    "cloud storage integration"
  ]
}
---
**REMOTE HOST IDENTIFICATION HAS CHANGED!** means the key presented by the server differs from the one your client saved for that host and port. It may follow a legitimate rotation, a stale alias, or a connection to the wrong server; it can also indicate interception. Do not delete the saved record until the new fingerprint matches the value we publish.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" alt="Four-step workflow for cancelling the changed-key session, checking the endpoint, comparing every character with the published fingerprint, and replacing only the verified record." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Four-step workflow for cancelling the changed-key session, checking the endpoint, comparing every character with the published fingerprint, and replacing only the verified record. <a class="workflow-map-full" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

Dosya's documented target is `sftp.dosya.dev` on port `2222`, with an ED25519 host key whose fingerprint is `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. We publish this value in the help centre and in our security whitepaper, and if we ever change the key, both will say so in advance. Known-host records for nonstandard ports are often keyed by both hostname and port, so confirm which entry the client is challenging.

## Steps

1. Cancel the connection before sending the account email's API-key password. Save the warning text, presented algorithm and fingerprint, hostname, port, client version, and time.
2. Inspect the saved site for aliases, raw IP addresses, proxies, or port 22. Correcting a wrong endpoint is safer than modifying trust for the wrong host.
3. Compare the new fingerprint character for character with the published value: ED25519, `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. To print the key your network path presents, run `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -`. The scan alone proves nothing; the comparison does.
4. A mismatch with the published value is a failed check, whether one character or the key type differs. Keep the old trust record and the connection closed, do not send the API key, and email security@dosya.dev with the fingerprint you saw, the time and the network you were on.
5. Only when the new value matches the published fingerprint, remove or replace the single saved entry for `sftp.dosya.dev:2222` using the client's host-key manager. Do not clear the entire known-host database or enable automatic trust.
6. Reconnect, verify the prompt now shows the confirmed key, authenticate with the dedicated API key, and perform a read-only workspace listing. Report any second change immediately.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Dosya SFTP overview showing the documented port 2222 endpoint checked before changing a saved host-key record." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Dosya SFTP overview showing the documented port 2222 endpoint checked before changing a saved host-key record. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Open full-size screenshot</a>.</figcaption></figure>

Changing the SSH host-key record has no effect on API-key validity, scope, workspace pin, or role permissions. Conversely, revoking an API key does not update the SSH trust record. These are independent identity checks.

Do not send your `dos_…` secret, complete client configuration, or private known-host database to us. The old and new public fingerprints, algorithm, endpoint, timestamp, network, and client name are enough to investigate a mismatch.

## Expected result

The saved trust entry changes only after the new fingerprint matches the value published in this help centre. The following connection reaches `sftp.dosya.dev:2222`, presents that verified key, and completes a harmless workspace listing.

## Related guides

- [Connect an SFTP client](/integrations/sftp-connect)
- [Troubleshoot SFTP](/troubleshooting/sftp)
