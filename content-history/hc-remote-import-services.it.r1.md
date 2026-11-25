---
{
  "articleId": "hc-remote-import-services",
  "locale": "it",
  "revision": 1,
  "title": "Scegli un servizio supportato per l’importazione dal cloud",
  "summary": "Scopri quali servizi sono disponibili per l’importazione remota dal cloud, quali sono esclusi e quando usare un’importazione nativa o eseguire rclone sul tuo computer.",
  "category": "integrations",
  "articleSlug": "remote-import-services",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente esaminato localmente il 2026-11-08 rispetto a apps/api/src/lib/rclone-import/allowlist.ts, apps/api/src/lib/rclone-import/options.ts e apps/web/src/components/rclone-import/remote-import-wizard.tsx. Controllati nel codice comandi, etichette e limitazioni applicabili. Non sono stati provati account cloud reali, importazioni effettive o dispositivi fisici.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-tokens",
    "hc-rclone-copy"
  ],
  "keywords": [
    "servizi importazione remota",
    "importazione MEGA pCloud Box",
    "importazione SFTP SMB WebDAV"
  ],
  "sourceRevision": 1,
  "sourceHash": "a632bcb6afc455629cbfe5e44e84e385852933214f492a3e5045b9a0c4e4c9fa"
}
---
Scegli l’origine in **Integrazioni → Importa da un altro cloud**. Usa **Cerca servizi**, un filtro per categoria o **Mostra tutto** per trovarla. Il trasferimento avviene sui server di dosya; la [configurazione locale di rclone](/integrations/rclone) è un metodo distinto per copiare file dal tuo computer.

## Passaggi: scegli un servizio supportato

| Categoria | Servizi |
| --- | --- |
| Object storage | Amazon S3 e storage compatibili con S3, Backblaze B2, Azure Blob Storage, Azure Files, Google Cloud Storage, OpenStack Swift, Storj, QingStor, Internet Archive, Akamai NetStorage, Cloudinary, ImageKit |
| Server e protocolli | SFTP, FTP, SMB / CIFS, WebDAV, directory HTTP, Seafile, Enterprise File Fabric, dataset DOI |
| Archivi cloud | MEGA, pCloud, Box, Citrix ShareFile, Yandex Disk, Zoho WorkDrive, put.io, premiumize.me, HiDrive, Koofr, OpenDrive, Mail.ru Cloud, SugarSync, PikPak, 1Fichier, Gofile, Pixeldrain, Linkbox, Quatrix, FileLu, Filen, Internxt, Uloz.to, Files.com, Drime, Shade FS, Huawei Drive |

I campi dipendono dal servizio. Inserisci le credenziali dell’account di origine, non la password di dosya. Il badge **Token** indica un [passaggio di autorizzazione](/integrations/remote-import-tokens) aggiuntivo.

## Origini da importare con altri metodi

Per Google Drive, OneDrive e Dropbox, consulta le guide separate per l’importazione nativa: [Google Drive](/integrations/google-drive), [OneDrive](/integrations/onedrive) e [Dropbox](/integrations/dropbox).

L’importazione remota non supporta iCloud, Proton Drive, Jottacloud o Google Photos. Un bucket Google Cloud Storage è diverso da Google Photos e Google Drive.

L’origine deve essere raggiungibile dai server di dosya. Gli indirizzi di rete privati, localhost e gli indirizzi di dosya vengono rifiutati. Un NAS accessibile solo sulla rete domestica non può essere usato come origine SMB o SFTP remota tramite il suo indirizzo privato. Non modificare la sicurezza della rete solo per aggirare questa limitazione.

Dopo aver scelto un servizio, [verifica la connessione e avvia l’importazione](/integrations/remote-import-start).

## Risultato previsto

Selezionando un servizio supportato si aprono i campi di connessione. Se la verifica riesce, vengono elencati i file di origine e puoi scegliere la cartella da importare.

## Guide correlate

- [Importare da un altro cloud](/integrations/remote-import)
- [Autorizzare un servizio cloud per l’importazione remota](/integrations/remote-import-tokens)
- [Eseguire rclone sul computer](/integrations/rclone)
