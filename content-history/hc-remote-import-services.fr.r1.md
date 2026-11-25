---
{
  "articleId": "hc-remote-import-services",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir un service pour l’importation depuis un cloud",
  "summary": "Consultez les services compatibles, les sources exclues et les conditions d’accès réseau avant de lancer une importation.",
  "category": "integrations",
  "articleSlug": "remote-import-services",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traduction comparée le 08/11/2026 au guide anglais de révision 1 et à ses étapes. Les contrôles de la source sont décrits dans la vérification du guide anglais. Aucun essai avec un compte réel ni sur un appareil physique n’a été effectué pour cette traduction.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-tokens",
    "hc-rclone-copy"
  ],
  "keywords": [
    "services d’importation",
    "cloud compatible",
    "source de fichiers"
  ],
  "sourceRevision": 1,
  "sourceHash": "a632bcb6afc455629cbfe5e44e84e385852933214f492a3e5045b9a0c4e4c9fa"
}
---
Choisissez la source dans **Intégrations → Importer depuis un autre cloud**. Utilisez **Rechercher un service**, un filtre de catégorie ou la liste complète pour la trouver. Le transfert s’effectue sur les serveurs de dosya. La [configuration locale de rclone](/integrations/rclone) est une autre méthode, qui copie les fichiers depuis votre ordinateur.

## Étapes : choisir un service compatible

| Catégorie | Services |
| --- | --- |
| Stockage objet | Amazon S3 et stockage compatible S3, Backblaze B2, Azure Blob Storage, Azure Files, Google Cloud Storage, OpenStack Swift, Storj, QingStor, Internet Archive, Akamai NetStorage, Cloudinary, ImageKit |
| Serveurs et protocoles | SFTP, FTP, SMB / CIFS, WebDAV, répertoire HTTP, Seafile, Enterprise File Fabric, jeu de données DOI |
| Stockage cloud | MEGA, pCloud, Box, Citrix ShareFile, Yandex Disk, Zoho WorkDrive, put.io, premiumize.me, HiDrive, Koofr, OpenDrive, Mail.ru Cloud, SugarSync, PikPak, 1Fichier, Gofile, Pixeldrain, Linkbox, Quatrix, FileLu, Filen, Internxt, Uloz.to, Files.com, Drime, Shade FS, Huawei Drive |

Les champs varient selon le service. Saisissez les identifiants du compte source, pas le mot de passe de votre compte dosya. La mention **Jeton** indique qu’une [autorisation supplémentaire](/integrations/remote-import-tokens) est nécessaire.

## Sources à importer autrement

Pour Google Drive, OneDrive et Dropbox, utilisez les guides d’importation intégrée correspondants : [Google Drive](/integrations/google-drive), [OneDrive](/integrations/onedrive) et [Dropbox](/integrations/dropbox).

L’importation distante ne prend pas en charge iCloud, Proton Drive, Jottacloud ni Google Photos. Un compartiment Google Cloud Storage est distinct de Google Photos et de Google Drive.

La source doit être accessible depuis les serveurs de dosya. Les adresses de réseau privé, localhost et les adresses de dosya sont refusées. Un NAS accessible uniquement sur votre réseau domestique ne peut pas servir de source SMB ou SFTP par son adresse privée. Ne modifiez pas la sécurité de votre réseau pour contourner ce refus.

Une fois le service choisi, [testez la connexion et lancez l’importation](/integrations/remote-import-start).

## Résultat attendu

La sélection d’un service compatible affiche ses champs de connexion. Un test réussi liste les fichiers source et permet de choisir le dossier à importer.

## Guides associés

- [Importer depuis un autre cloud](/integrations/remote-import)
- [Autoriser un service cloud pour l’importation](/integrations/remote-import-tokens)
- [Exécuter rclone sur votre ordinateur](/integrations/rclone)
