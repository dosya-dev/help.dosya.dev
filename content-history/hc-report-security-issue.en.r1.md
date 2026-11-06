---
{
  "articleId": "hc-report-security-issue",
  "locale": "en",
  "revision": 1,
  "title": "Report a security vulnerability safely",
  "summary": "Submit a reproducible vulnerability through the Dosya bug-bounty form, preserve other users' data, and distinguish security research from abuse or support requests.",
  "category": "troubleshooting",
  "articleSlug": "report-security-issue",
  "status": "published",
  "lastReviewed": "2026-10-15",
  "verification": "Reviewed locally on 2026-10-15 against src/pages/bug-bounty.astro, public/.well-known/security.txt, src/pages/report-abuse.astro, and the current submission form fields and handling. No vulnerability probe or external submission was performed.",
  "related": ["hc-contact-support-safely", "hc-support-privacy", "hc-suspicious-activity", "hc-encryption-at-rest"],
  "keywords": ["report security vulnerability", "Dosya bug bounty", "responsible disclosure", "security issue", "vulnerability report", "security.txt"]
}
---
Use the Dosya **bug-bounty form** at [dosya.dev/bug-bounty](https://dosya.dev/bug-bounty/) for a product vulnerability. The form is the submission channel and supplies the fields needed for triage. **security@dosya.dev** accepts questions about the program; it is not the vulnerability-submission inbox.

Test only with **your own account**, workspaces, files, and data. Stop after the minimum evidence needed to demonstrate the issue. Do not access, change, download, or delete another person’s content, and do not run destructive or high-volume scans.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-light-href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" alt="Safe vulnerability reporting map from bounded reproduction through form submission and the fourteen-day triage target." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Collect the smallest safe proof, select the affected asset and severity, then submit reproducible text through the dedicated form. <a class="workflow-map-full" href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-light-href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Steps: submit a useful report

1. Reproduce the behavior with a dedicated test item in your own account, then stop as soon as the security impact is clear.
2. Record the affected URL or component, account role, platform, app version, time, prerequisites, and exact sequence needed to reproduce it.
3. Remove secrets, session cookies, API keys, personal data, and unrelated file contents from console output, request traces, and screenshots.
4. Open [the bug-bounty form](https://dosya.dev/bug-bounty/), enter **Your name** and **Email**, then choose a **Severity** and **Affected asset**.
5. Paste the reproduction steps, impact, and safe proof. Please **do not attach files**; link to a controlled video or writeup when visual evidence is necessary.
6. Submit once, retain your copy, and allow the published **14 days** for acknowledgement and a triage decision unless the issue is critical and actively exploitable.

## What to include

A strong report names the vulnerable surface and states what an attacker can achieve. Include the expected secure behavior and the actual result. If a request is involved, provide a redacted request and response, the HTTP method and status, and which identifiers belong to the test account.

Choose the closest affected asset from the form, such as **Web app (app.dosya.dev)**, **API (api.dosya.dev)**, **Desktop app**, **Mobile app**, **CLI**, **WebDAV gateway**, **S3-compatible gateway**, **SFTP**, **Admin portal**, or **SDK / public repositories**. Select Critical, High, Medium, or Low based on demonstrated impact rather than a hypothetical chain.

The response target is an acknowledgement and triage decision within 14 days: accepted with a severity, duplicate, or out of scope with a reason. Accepted findings move to reward and remediation discussion. The disclosure policy defaults to **90 days**; coordinate publication timing with the security team.

## Choose a different channel when appropriate

- Report illegal or harmful shared content through [dosya.dev/report-abuse](https://dosya.dev/report-abuse/) rather than `/bug-bounty`.
- Send sign-in, billing, upload, or file-recovery problems to support when there is no security vulnerability.
- If you see suspicious activity in your own account, secure the account and preserve session evidence while support investigates.
- Use security@dosya.dev for scope or program questions before testing an uncertain target.

## Expected result

The security team receives one redacted, reproducible submission through the correct form, with enough bounded evidence to triage impact without exposing another user or destabilizing the service.

## Research boundaries

Avoid social engineering, denial of service, credential stuffing, automated traffic that affects availability, and any attempt to retain data beyond the test. Delete test data after validation. If another person’s information appears unexpectedly, stop, do not copy it, and explain that boundary in the report.

## Related guides

- [Prepare a privacy-safe support request](/troubleshooting/contact-support-safely)
- [Share diagnostics with support safely](/troubleshooting/support-privacy)
- [Respond to suspicious account activity](/account/suspicious-activity)
- [Understand encryption at rest and in transit](/account/encryption-at-rest)

