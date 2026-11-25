---
{
  "articleId": "hc-remote-import-services",
  "locale": "de",
  "revision": 1,
  "title": "Unterstützten Dienst für einen Cloud-Import wählen",
  "summary": "Prüfen Sie unterstützte und ausgeschlossene Quellen sowie den passenden Weg für einen nativen Import oder lokales rclone.",
  "category": "integrations",
  "articleSlug": "remote-import-services",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Deutsche Übersetzung am 08.11.2026 mit englischer Revision 1, deutscher Terminologieliste und deutschem UI-Katalog abgeglichen. Die Produktquellen und Grenzen der Quellprüfung stehen in der englischen Fassung. Kein zusätzlicher Test mit einem echten Konto oder Dienst.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-tokens",
    "hc-rclone-copy"
  ],
  "keywords": [
    "unterstützten dienst für einen cloud-import wählen"
  ],
  "sourceRevision": 1,
  "sourceHash": "a632bcb6afc455629cbfe5e44e84e385852933214f492a3e5045b9a0c4e4c9fa"
}
---
Wählen Sie die Quelle unter **Integrationen → Import aus einer anderen Cloud**. Suchen Sie mit **Dienste suchen**, einem Kategoriefilter oder der Schaltfläche für alle Dienste nach dem Dienst. Die Übertragung läuft auf den Servern von dosya. Die [lokale Einrichtung von rclone](/integrations/rclone) beschreibt das Kopieren über Ihren eigenen Computer.

## Schritte: unterstützten Dienst wählen

| Kategorie | Dienste |
| --- | --- |
| Objektspeicher | Amazon S3 und S3-kompatibler Speicher, Backblaze B2, Azure Blob Storage, Azure Files, Google Cloud Storage, OpenStack Swift, Storj, QingStor, Internet Archive, Akamai NetStorage, Cloudinary, ImageKit |
| Server und Protokolle | SFTP, FTP, SMB / CIFS, WebDAV, HTTP-Verzeichnis, Seafile, Enterprise File Fabric, DOI-Datensatz |
| Cloud-Speicher | MEGA, pCloud, Box, Citrix ShareFile, Yandex Disk, Zoho WorkDrive, put.io, premiumize.me, HiDrive, Koofr, OpenDrive, Mail.ru Cloud, SugarSync, PikPak, 1Fichier, Gofile, Pixeldrain, Linkbox, Quatrix, FileLu, Filen, Internxt, Uloz.to, Files.com, Drime, Shade FS, Huawei Drive |

Die Felder hängen vom Dienst ab. Geben Sie die Zugangsdaten des Quellkontos ein, nicht Ihr dosya-Passwort. Ein **Token**-Hinweis bedeutet, dass ein zusätzlicher [Autorisierungsschritt](/integrations/remote-import-tokens) nötig ist.

## Quellen mit anderem Importweg

Für Google Drive, OneDrive und Dropbox nutzen Sie die eigenen Importanleitungen: [Google Drive](/integrations/google-drive), [OneDrive](/integrations/onedrive) und [Dropbox](/integrations/dropbox).

Der Remote-Import unterstützt iCloud, Proton Drive, Jottacloud und Google Photos nicht. Ein Bucket in Google Cloud Storage ist etwas anderes als Google Photos oder Google Drive.

Die Quelle muss von den Servern von dosya erreichbar sein. Private Netzwerkadressen, localhost und die eigenen Adressen von dosya werden abgelehnt. Ein NAS, das nur in Ihrem Heimnetz erreichbar ist, kann über seine private Adresse nicht als entfernte SMB- oder SFTP-Quelle dienen. Ändern Sie nicht Ihre Netzwerksicherheit, nur um diese Sperre zu umgehen.

Wenn Sie einen Dienst gewählt haben, [testen Sie die Verbindung und starten Sie den Import](/integrations/remote-import-start).

## Erwartetes Ergebnis

Nach der Auswahl eines unterstützten Dienstes erscheinen dessen Verbindungsfelder. Ein erfolgreicher Verbindungstest listet Quelldateien auf, damit Sie den zu importierenden Ordner wählen können.

## Weitere Anleitungen

- [Import aus einer anderen Cloud](/integrations/remote-import)
- [Cloud-Dienst für Remote-Import autorisieren](/integrations/remote-import-tokens)
- [rclone auf Ihrem Computer ausführen](/integrations/rclone)
