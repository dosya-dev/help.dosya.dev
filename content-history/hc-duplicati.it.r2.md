---
{
  "articleId": "hc-duplicati",
  "locale": "it",
  "revision": 2,
  "title": "Copia di sicurezza con Duplicati tramite S3, WebDAV o SFTP",
  "summary": "Configura dosya come destinazione Duplicati tramite S3, WebDAV o SFTP, mantieni i volumi di caricamento entro i limiti e ripristina i file in una nuova cartella.",
  "category": "integrations",
  "articleSlug": "duplicati",
  "status": "published",
  "lastReviewed": "2026-11-29",
  "verification": "Verifica locale del codice il 2026-11-08 rispetto a src/pages/integration/duplicati.astro, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/web/src/pages/integrations/s3.tsx, apps/web/src/pages/integrations/webdav.tsx, apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/lib/s3/host-style.ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/subresources.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/pages/api/internal/files/purge-trash.ts e apps/ftp-server/src/vfs.ts. Le etichette Duplicati e le indicazioni sulla dimensione dei volumi seguono la guida del repository per Duplicati 2.4.1. Per questo articolo non sono stati eseguiti installazione, connessione, copia di sicurezza, ripristino o test dall’inizio alla fine con Duplicati. Revisione 2 allineata alla revisione inglese 2 il 29/11/2026.",
  "related": [
    "hc-s3-connect",
    "hc-webdav-connect",
    "hc-sftp-connect",
    "hc-nas-backup"
  ],
  "keywords": [
    "copia di sicurezza Duplicati",
    "Duplicati con S3",
    "Duplicati con WebDAV",
    "Duplicati con SFTP",
    "ripristino copia di sicurezza",
    "dimensione volume remoto"
  ],
  "sourceRevision": 1,
  "sourceHash": "50882ecc0520697fd70166193e60585d50d307226a0f00fd62e85bc04e724711"
}
---
Duplicati viene eseguito sul computer o NAS e gestisce cifratura, pianificazione, conservazione e ripristino delle copie di sicurezza. dosya ne archivia i file. Inizia con una piccola cartella di origine e ripristinala prima di aggiungere gli altri dati.

## Passaggi: prepara le credenziali

1. Scegli lo spazio di lavoro di destinazione in dosya. Per S3 apri **Integrazioni → S3** e, in **Impostazioni di connessione**, copia il nome del bucket in minuscolo che inizia con `ws-`. Porta allo stesso spazio di lavoro dell’ID mostrato accanto a **Bucket**.
2. Apri **Profilo → Chiavi API → Crea una chiave API**. Assegna un nome alla chiave per questa copia e scegli **Accesso completo**. Duplicati deve poter elencare, caricare, scaricare ed eliminare i file della copia durante la verifica o l’applicazione delle regole di conservazione.
3. In **Restrizioni e scadenza**, scegli **Solo quelli che scelgo** per **Protocolli** e seleziona **Gateway S3**, **WebDAV** o **SFTP** in base alla destinazione. Scegli lo **Spazio di lavoro** di destinazione e controlla eventuali scadenze o limiti di orario.
4. Scegli **Genera la chiave**. Per WebDAV o SFTP salva subito la chiave API `dos_…` e usala come password di connessione.
5. Per S3 espandi la riga della chiave salvata e scegli **Attiva** accanto a **Credenziali S3**. Salva **ID chiave di accesso** e **Chiave di accesso segreta** prima di uscire dalla finestra. Il segreto appare solo al momento della generazione.

Il tuo ruolo nello spazio di lavoro deve consentire il protocollo scelto e le operazioni sui file necessarie a Duplicati. Usa una cartella di destinazione diversa per ogni attività.

## Aggiungi una copia con S3

In Duplicati scegli **Add backup → New backup**. Assegna un nome alla copia, lascia **Encryption** su AES-256 e imposta una frase segreta. Conservala fuori dal computer o NAS. Senza questa frase dosya non può recuperare una copia crittografata.

Nel passaggio di destinazione scegli **S3 Compatible** in **Select storage type**.

| Campo | Valore |
| --- | --- |
| Server | `s3.dosya.dev` |
| Use TLS (https) | Attivo |
| Bucket name | Nome in minuscolo `ws-…` da Integrazioni → S3 |
| Folder path | Un percorso dedicato, per esempio `duplicati/laptop` |
| Access Key ID | ID della chiave di accesso `DOSYA…` generata |
| Secret Access Key | Il relativo segreto S3 |

Lascia selezionata l’opzione predefinita **AWS Library**. Usa il bucket esistente dello spazio di lavoro; Duplicati non può creare un nuovo spazio di lavoro dosya. Non inserire qui l’ID dello spazio di lavoro: contiene lettere maiuscole, quindi Duplicati lo segnala come nome di bucket non valido e MinIO Library lo rifiuta.

Scegli **Test now** e verifica che la connessione riesca prima di continuare. Una destinazione non usata dovrebbe risultare vuota. Se Duplicati chiede di creare un bucket, ricontrolla prima il nome del bucket e i permessi della chiave.

## Usa invece WebDAV

Scegli **WebDAV** come tipo di destinazione e inserisci queste impostazioni.

| Campo | Valore |
| --- | --- |
| Server | `api.dosya.dev` |
| Use SSL | Attivo |
| Path on server | Il percorso dall’indirizzo Integrazioni → WebDAV, seguito da una cartella dedicata alla copia |
| Username | Email del tuo account dosya |
| Password | La tua chiave API `dos_…` abilitata per WebDAV |

Per esempio, se l’app mostra `https://api.dosya.dev/webdav/mount/ws_example/Personal/`, usa `webdav/mount/ws_example/Personal/duplicati-laptop` come **Path on server**. Mantieni ID e nome dello spazio di lavoro presenti nel tuo indirizzo. Non incollare l’URL intero nel campo del server.

Scegli **Test now**. Ogni nuova cartella della copia va creata nel percorso dello spazio di lavoro.

## Usa invece SFTP

Scegli **SFTP (SSH)** come tipo di destinazione.

| Campo | Valore |
| --- | --- |
| Server | `sftp.dosya.dev` |
| Port | `2222` |
| Folder path | `/<workspace name>/duplicati-laptop` |
| Username | Email del tuo account dosya |
| Password | La tua chiave API `dos_…` abilitata per SFTP |

Usa il nome visualizzato dello spazio di lavoro nel percorso SFTP. La radice del server elenca gli spazi di lavoro, quindi la cartella della copia deve trovarsi all’interno di uno di essi. Per un percorso più profondo crea prima le cartelle superiori. Durante la configurazione Duplicati può creare un livello mancante, non un’intera catena.

Scegli **Test now**. Se compare un avviso sulla chiave host SSH, segui la [guida alla chiave host SFTP](/integrations/sftp-host-key-warning) prima di accettare una chiave inattesa.

## Scegli origini, pianificazione e conservazione

1. Scegli file e cartelle di origine in Duplicati, poi imposta una pianificazione compatibile con gli orari di attività del computer o NAS.
2. Nelle opzioni lascia **Remote volume size** a **50 MB**. Mantienila a **64 MB o meno**. Richieste di caricamento più grandi possono essere rifiutate, quindi aumentare il valore può far fallire le copie.
3. Scegli **Backup retention**, per esempio **Smart backup retention**, e lascia spazio sufficiente nello spazio di lavoro per le versioni conservate.
4. Lascia disattivate le opzioni di blocco dei file remoti o S3 Object Lock. Il gateway dosya non supporta S3 Object Lock.
5. Salva l’attività e avviala. Attendi che Duplicati finisca, poi prova un ripristino.

I volumi eliminati restano nel cestino di dosya e occupano spazio fino alla rimozione definitiva. La rimozione automatica avviene dopo sette giorni per un proprietario con piano gratuito o 30 giorni per uno a pagamento. Ridurre la conservazione in Duplicati potrebbe quindi non liberare subito spazio dosya.

## Ripristina e verifica i file

In Duplicati apri **Ripristina**, scegli la copia e una versione, poi indica i file da recuperare. Per la prima prova ripristina in una nuova cartella, quindi apri i file recuperati e controllane il contenuto.

Se il computer originale non è disponibile, installa Duplicati su un altro computer e scegli **Restore → Direct restore from backup files**. Inserisci la stessa destinazione e frase segreta di cifratura. Una nuova chiave dosya con accesso alla destinazione può sostituire una credenziale di connessione persa, ma non la frase segreta di cifratura.

Lascia che Duplicati gestisca i file della copia. Rinominare o eliminare singoli volumi in dosya può impedire il ripristino.

## Risolvi i problemi comuni

- **Bucket name is invalid** o **Bucket name cannot have upper case**: sostituisci l’ID dello spazio di lavoro con il nome `ws-` in minuscolo da Integrazioni → S3 e mantieni **AWS Library**. Porta allo stesso spazio di lavoro, quindi i backup esistenti restano dove sono.
- Connessione rifiutata o autenticazione non riuscita: controlla TLS o SSL, tipo di credenziale, restrizione del protocollo e permessi dello spazio di lavoro. S3 richiede la coppia di chiavi di accesso generata; WebDAV e SFTP richiedono la chiave `dos_…`.
- Caricamenti non riusciti con volumi grandi: riporta **Remote volume size** a 50 MB e controlla gli errori di caricamento dell’attività.
- Cartella SFTP non trovata: includi il nome dello spazio di lavoro e crea le cartelle superiori mancanti.
- Spazio di archiviazione pieno: controlla copie attive, versioni conservate e cestino prima di cambiare la conservazione dell’attività.

## Risultato previsto

Duplicati completa una copia di sicurezza e ripristina i file di prova in una cartella separata. Aprili prima di affidarti all’attività pianificata.

## Guide correlate

- [Collegare un client compatibile con S3](/integrations/s3-connect)
- [Connettersi con WebDAV](/integrations/webdav)
- [Connettersi con SFTP](/integrations/sftp-connect)
- [Creare una copia di sicurezza di un NAS](/integrations/nas-backup)
