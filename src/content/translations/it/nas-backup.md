---
{
  "articleId": "hc-nas-backup",
  "locale": "it",
  "revision": 1,
  "title": "Creare copie di sicurezza di un NAS Synology, QNAP o ASUSTOR",
  "summary": "Connetti l’app di copia del NAS a dosya con credenziali S3, scegli le impostazioni per Synology, QNAP o ASUSTOR e prova un ripristino.",
  "category": "integrations",
  "articleSlug": "nas-backup",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Fonti verificate localmente il 2026-11-08 rispetto a src/lib/nas-guides.ts, src/pages/nas-cloud-backup/synology-hyper-backup.astro, src/pages/nas-cloud-backup/qnap-hybrid-backup-sync.astro, src/pages/nas-cloud-backup/asustor-cloud-backup.astro, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/web/src/pages/integrations/s3.tsx, apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/lib/s3/host-style.ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/subresources.ts, apps/api/src/pages/api/internal/files/purge-trash.ts e apps/ftp-server/src/vfs.ts. Etichette dei fornitori e procedure di copia seguono le relative guide nel repository. Per questo articolo non sono stati eseguiti test su un dispositivo NAS, copie, ripristini o test completi.",
  "related": [
    "hc-s3-connect",
    "hc-api-key",
    "hc-duplicati",
    "hc-trash-retention"
  ],
  "keywords": [
    "copia di sicurezza NAS",
    "copia con Synology Hyper Backup",
    "copia con QNAP HBS 3",
    "copia con ASUSTOR Cloud Backup Center",
    "copia di sicurezza S3",
    "ripristino NAS"
  ],
  "sourceRevision": 1,
  "sourceHash": "09ff1b6556424559a32c5c8f71255dcc7fb3307f882c86f49859ebe3a739458b"
}
---
L’app di copia di sicurezza del NAS può inviare file a dosya a intervalli programmati. Usa Hyper Backup su Synology, Hybrid Backup Sync 3 su QNAP o Cloud Backup Center su ASUSTOR. Ogni app gestisce le proprie attività di copia e ripristino.

## Passaggi: prepara destinazione e credenziali

Installa o aggiorna l’app di copia del NAS. Sincronizza l’orologio del NAS con un server di riferimento: un’ora errata può impedire l’autenticazione S3. Scegli uno spazio di lavoro dosya con spazio sufficiente per i file, le versioni conservate e i dati delle copie eliminati.

1. In dosya scegli lo spazio di lavoro di destinazione e apri **Integrazioni → S3**. Copia **Bucket**, che è l’ID dello spazio di lavoro, non il nome visualizzato.
2. Apri **Profilo → Chiavi API → Crea una chiave API**. Assegna alla chiave un nome per questo NAS e scegli **Accesso completo**, così l’app può caricare, verificare, ripristinare e rimuovere i vecchi dati delle copie.
3. Apri **Restrizioni e scadenza**. In **Protocolli**, scegli **Solo quelli che scelgo** e **Gateway S3**. Imposta **Spazio di lavoro** sulla destinazione della copia. Verifica che eventuali scadenze o limitazioni degli orari attivi siano compatibili con la pianificazione.
4. Scegli **Genera la chiave**. Espandi la riga della nuova chiave e scegli **Attiva** accanto a **Credenziali S3**.
5. Salva **ID chiave di accesso** e **Chiave di accesso segreta**. Il segreto viene mostrato solo quando viene generato. Queste sono le credenziali per il modulo S3 del NAS; la chiave API `dos_…` è una credenziale diversa.

Usa lo spazio di lavoro esistente come bucket. Un’app di copia non può creare uno spazio di lavoro dosya creando un bucket. Anche il tuo ruolo deve consentire l’accesso S3 e le operazioni sui file necessarie.

## Copia con Synology: Hyper Backup

Installa Hyper Backup da **Package Center** su DSM 7. In Hyper Backup scegli **+ → Data backup task**, poi **S3 Storage** e **Next → Create backup task**.

| Campo | Valore |
| --- | --- |
| S3 Server | **Custom Server URL** |
| Server address | `s3.dosya.dev` |
| Signature version | **v4** |
| Request style | **Path Style** |
| Access key / Secret key | Le credenziali S3 generate |
| Bucket name | Scegli l’ID dello spazio di lavoro dall’elenco |
| Directory | Una cartella dedicata, per esempio `HyperBackup` |

1. Scegli le cartelle condivise e le eventuali impostazioni delle app supportate da copiare.
2. In **Impostazioni della copia**, imposta pianificazione e controllo di integrità. Se attivi **Enable client-side encryption**, salva password e file della chiave scaricato in un luogo esterno al NAS. Decidi cifratura e compressione prima di creare l’attività: non potrai cambiarle dopo.
3. In **Rotation Settings**, attiva la rotazione delle copie e scegli una politica di conservazione, per esempio **Smart Recycle**. Imposta un numero di versioni adatto allo spazio disponibile.
4. Quando viene chiesto se avviare subito la copia, scegli **No**. Apri le impostazioni dell’attività e cambia **Multipart Upload Part Size** a **64 MB** prima di scegliere **Back up now**. Le parti predefinite da 512 MB sono troppo grandi per questa connessione.

Dopo la prima copia, apri **Backup Explorer** con la lente dell’attività. Scegli una versione e ripristina alcuni file con **Copy to** o **Scarica**. Per cartelle intere usa **Restore → Data** e scegli una destinazione separata per la prima prova.

Su un NAS sostitutivo usa **Restore → Data → Restore from existing repositories**, inserisci gli stessi dati S3 e scegli la directory della copia. Se avevi attivato la cifratura, servono la password o il file della chiave.

## Copia con QNAP: Hybrid Backup Sync 3

Installa HBS 3 da **App Center**. Apri **Storage Spaces → Create → Amazon S3 & S3 Compatible**.

| Campo | Valore |
| --- | --- |
| Name | `dosya` |
| Service provider | **S3 Compatible** |
| Server address | `s3.dosya.dev` |
| Signature version | **v4** |
| Region | `us-east-1` |
| Access key / Secret key | Le credenziali S3 generate |
| Use SSL connection | Attivo |
| Validate SSL certificate | Attivo |
| Use a proxy server | Disattivo, salvo necessità della rete |

1. Scegli **Crea**, poi apri **Backup & Restore → Create → New backup job**.
2. Scegli le cartelle di origine, lo spazio di archiviazione **dosya**, l’ID dello spazio di lavoro come bucket e una cartella dedicata, per esempio `HBS3`.
3. Imposta **Scheduler** e **Version Management**. Attiva la gestione delle versioni e scegli quante conservarne.
4. In **Methods**, attiva **Use QuDedup** e **Use data compression**. In **Policies**, se vuoi attiva **Use client-side encryption** e salva la password fuori dal NAS. Non potrai cambiarla in seguito.
5. Scegli **Back up now**. Al termine, scegli l’attività in **Backup & Restore** e poi **Ripristina**. Usa **Selected location** per ripristinare in una cartella separata.

Mantieni QuDedup attivo se vuoi ricollegare questa copia cloud dopo aver sostituito il NAS. Sul nuovo NAS aggiungi lo stesso spazio di archiviazione e usa **Create → Restore job** per ripristinare o **Create → Relink backup job** per continuare la copia esistente. HBS 3 non offre una destinazione SFTP.

## Copia con ASUSTOR: Cloud Backup Center

Installa o aggiorna Cloud Backup Center da **App Central**. Per server S3 personalizzati usa la versione 1.0.3 o successiva su ADM 4, oppure 1.0.4 o successiva su ADM 5. Apri **Start** o **+**, scegli **Amazon S3** e poi **Successivo**.

| Campo | Valore |
| --- | --- |
| Server | **Optional Server** |
| Server address | `s3.dosya.dev` |
| Signature | **Version 4** |
| Access key / Secret key | Le credenziali S3 generate |
| Transfer mode | **Carica** |
| Enable SSL/TLS | Attivo |

1. Scegli le cartelle di origine del NAS e l’ID dello spazio di lavoro dall’elenco dei bucket. Scegli una cartella di destinazione dedicata.
2. Se scegli **1-on-1 Folder Synchronization**, le esecuzioni successive inviano le modifiche e rispecchiano le eliminazioni. Eliminare un file di origine può quindi eliminare anche la copia su dosya.
3. Scegli **Scheduled backup** e imposta l’ora. Nelle impostazioni avanzate attiva **Enable multipart uploads**, imposta **Maximum simultaneous transfer** su 4 o meno, assegna un nome all’attività e scegli **Concludi**.
4. Esegui **Back up now**. Per provare un ripristino, crea un’attività separata con la stessa connessione e **Transfer mode → Download**. Scarica la cartella della copia in una cartella NAS vuota.

Se usi invece **SFTP**, imposta **Host** su `sftp.dosya.dev`, **Port** su `2222`, **Username** sull’email dell’account e **Password** su una chiave API `dos_…` che consenta SFTP. Scegli lo spazio di lavoro per nome e poi la cartella della copia. Le credenziali S3 non sono la password SFTP.

La procedura documentata di Cloud Backup Center non stabilisce che siano disponibili cifratura lato client o conservazione delle versioni. Se ti serve un archivio di copie cifrato e con versioni, considera [Duplicati](/integrations/duplicati).

## Verifica il risultato e risolvi gli errori

Verifica che l’attività termini nell’app del NAS, poi ripristina alcuni file in una cartella diversa e aprili. Vedere i file della copia in dosya non dimostra da solo che l’app possa ripristinarli. Usa l’app di copia per gestire il suo archivio invece di rinominarne o eliminarne i file in dosya.

Per gli errori di autenticazione controlla orologio, coppia S3 copiata, versione della firma, restrizione del protocollo e accesso allo spazio di lavoro. Se Synology fallisce con caricamenti grandi, controlla l’impostazione delle parti da 64 MB. Lascia disattivati S3 Object Lock e le opzioni di archiviazione immutabile: il gateway dosya non le supporta.

I dati delle copie eliminati occupano spazio finché sono nel cestino. La rimozione automatica dipende dal piano del proprietario dello spazio di lavoro: sette giorni per il piano gratuito e 30 giorni per i piani a pagamento. Tienine conto quando scegli la conservazione delle copie.

## Risultato previsto

L’app del NAS segnala che l’attività è terminata e un ripristino in una cartella separata produce file apribili. Conserva i dati della connessione ed eventuali materiali per il recupero della cifratura, così da poterli usare per i ripristini futuri.

## Guide correlate

- [Connettere un client compatibile con S3](/integrations/s3-connect)
- [Gestire le chiavi API](/developers/api-key)
- [Capire la conservazione nel cestino](/files/trash-retention)
