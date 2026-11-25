---
{
  "articleId": "hc-remote-import-services",
  "locale": "en",
  "revision": 1,
  "title": "Choose a supported cloud import service",
  "summary": "Check the services available for remote cloud import, which sources are excluded, and when to use a native importer or run rclone yourself.",
  "category": "integrations",
  "articleSlug": "remote-import-services",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Source-reviewed locally on 2026-11-08 against apps/api/src/lib/rclone-import/allowlist.ts, apps/api/src/lib/rclone-import/options.ts and apps/web/src/components/rclone-import/remote-import-wizard.tsx. Checked controls, labels and applicable restrictions in source. No real cloud account, live import or physical device was tested.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-tokens",
    "hc-rclone-copy"
  ],
  "keywords": [
    "remote import services",
    "MEGA pCloud Box",
    "SFTP SMB WebDAV import"
  ]
}
---
Choose your source in **Integrations → Import from another cloud**. Use **Search services**, a category filter or **Show all** to find it. The transfer runs on dosya's servers; [local rclone setup](/integrations/rclone) is a separate way to copy files from your own computer.

## Steps: choose a supported service

| Category | Services |
| --- | --- |
| Object storage | Amazon S3 and S3-compatible storage, Backblaze B2, Azure Blob Storage, Azure Files, Google Cloud Storage, OpenStack Swift, Storj, QingStor, Internet Archive, Akamai NetStorage, Cloudinary, ImageKit |
| Servers and protocols | SFTP, FTP, SMB / CIFS, WebDAV, HTTP directory, Seafile, Enterprise File Fabric, DOI dataset |
| Cloud drives | MEGA, pCloud, Box, Citrix ShareFile, Yandex Disk, Zoho WorkDrive, put.io, premiumize.me, HiDrive, Koofr, OpenDrive, Mail.ru Cloud, SugarSync, PikPak, 1Fichier, Gofile, Pixeldrain, Linkbox, Quatrix, FileLu, Filen, Internxt, Uloz.to, Files.com, Drime, Shade FS, Huawei Drive |

The fields depend on the service. Supply the source account's credentials, not your dosya password. A **Token** badge means there is an extra [authorization step](/integrations/remote-import-tokens).

## Sources to use elsewhere

For Google Drive, OneDrive and Dropbox, use the separate native import guides: [Google Drive](/integrations/google-drive), [OneDrive](/integrations/onedrive) and [Dropbox](/integrations/dropbox).

Remote import does not support iCloud, Proton Drive, Jottacloud or Google Photos. A Google Cloud Storage bucket is different from Google Photos or Google Drive.

The source must be reachable from dosya's servers. Private network addresses, localhost and dosya's own addresses are refused. A NAS available only on your home network cannot be used as a remote SMB or SFTP source through that private address. Do not change your network security merely to get past this refusal.

Once you have chosen a service, [test its connection and start the import](/integrations/remote-import-start).

## Expected result

Selecting a supported service opens its connection fields. A successful connection test lists the source files so you can choose the folder to import.

## Related guides

- [Import from another cloud](/integrations/remote-import)
- [Authorize a cloud service for remote import](/integrations/remote-import-tokens)
- [Run rclone on your computer](/integrations/rclone)
