---
{
  "articleId": "hc-s3-verify-large-transfer",
  "locale": "it",
  "revision": 1,
  "title": "Verificare in sicurezza un trasferimento S3 di grandi dimensioni",
  "summary": "Usa il caricamento multipart per un oggetto grande, rispetta i limiti di parti e credenziali, completa o interrompi il caricamento e verifica dimensione ed ETag salvati.",
  "category": "integrations",
  "articleSlug": "s3-verify-large-transfer",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Revisione locale di “Verificare in sicurezza un trasferimento S3 di grandi dimensioni” rispetto all’implementazione rilasciata il 2026-10-14: `apps/api/src/lib/s3/operations/create-multipart.ts`, `apps/api/src/lib/s3/operations/upload-part.ts`, `apps/api/src/lib/s3/operations/complete-multipart.ts`, `packages/prod-smoke/src/rclone-config.ts`. L’interfaccia di produzione è instradata da `apps/web/src/router.tsx` e dai relativi gestori API; non sono descritti comportamenti non rilasciati. Correzione circoscritta all’unità della soglia verificata il 2026-10-22 rispetto a apps/api/src/lib/s3/operations/upload-part.ts: MAX_BUFFERED_PART_BYTES è 50 * 1024 * 1024 byte, quindi la soglia del buffer è 50 MiB. La data di revisione dell’intero articolo e le immagini mantengono l’ambito originale. Nessun trasferimento remoto è stato eseguito.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "verificare grande trasferimento s3",
    "dettagli affidabilità connessione compatibile S3",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "663890d6711cc8e34f60ab9dc88369275ba9f5ed16db97a3a78a3fd465722d8c"
}
---
Per gli oggetti S3 grandi usa il caricamento multipart. La configurazione rclone verificata da dosya passa a multipart a `64Mi`; il gateway accetta numeri di parte da 1 a 10.000 e limita ogni parte a 5 GiB.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" alt="Mappa S3 in quattro passaggi: imposta la soglia multipart a 64Mi nel profilo rclone per usare il percorso verificato. Mantieni i numeri delle parti tra 1 e 10.000 e ogni parte entro 5 GiB. Completa solo quando esiste l’ETag di ogni parte, altrimenti interrompi il caricamento. Esegui HEAD sull’oggetto completato e verifica lunghezza rispetto ai byte di origine ed ETag." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra come verificare un grande trasferimento S3: imposta la soglia multipart a 64Mi nel profilo rclone per usare il percorso verificato; mantieni i numeri delle parti tra 1 e 10.000 e ogni parte entro 5 GiB; completa solo quando esiste l’ETag di ogni parte, altrimenti interrompi il caricamento; infine esegui HEAD sull’oggetto completato e verifica lunghezza rispetto ai byte di origine ed ETag. <a class="workflow-map-full" href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Annota la dimensione in byte dell’origine, bucket e chiave di destinazione e impostazioni multipart del client. Mantieni spazio di archiviazione sufficiente fino al completamento. I limiti di dimensione dei file per credenziale e ruolo vengono valutati quando il gateway può vedere il totale multipart completo.

Le parti fino a 50 MiB sono memorizzate nel buffer e ritentate alla scrittura nell’archiviazione; quelle più grandi sono trasmesse direttamente e non possono riprodurre il corpo già consumato nella stessa richiesta. Il client deve riprovare il numero della parte fallita. Interrompi esplicitamente un caricamento multipart incompleto per liberare le parti salvate e il relativo posto di concorrenza.

## Passaggi

1. Imposta la soglia multipart del client sotto il limite di trasporto per singola richiesta; per rclone usa il valore rilasciato `upload_cutoff = 64Mi`.
2. Avvia il caricamento sul bucket esatto dello spazio di lavoro e sulla chiave relativa alla cartella di ancoraggio, poi annota l’ID del caricamento restituito senza esporre credenziali.
3. Controlla le risposte riuscite delle parti e i loro ETag; mantieni i numeri tra 1 e 10.000 e ogni dimensione dichiarata entro 5 GiB.
4. Se una parte fallisce, riprova con lo stesso numero; se abbandoni il trasferimento, invia AbortMultipartUpload invece di lasciarlo incompleto.
5. Completa il caricamento e verifica che CompleteMultipartUpload risponda con successo; il completamento ricontrolla permessi, ruolo, quota, blocco per copie di sicurezza e limiti sulla dimensione totale.
6. Usa `HEAD` per confrontare `Content-Length` salvato con i byte di origine, registra l’ETag multipart e scarica o controlla un campione del contenuto se serve una verifica più approfondita.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Riferimento per verificare un grande trasferimento S3: pagina panoramica dell’accesso compatibile con S3 di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per verificare un grande trasferimento S3: pagina panoramica dell’accesso compatibile con S3 di dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Un file dosya completo compare nella chiave richiesta con lo stesso numero di byte dell’origine. L’ETag multipart conferma l’assemblaggio nella forma prevista per più parti; non è un checksum MD5 dell’intero file.

Se il completamento restituisce **QuotaExceeded**, **EntityTooLarge**, un rifiuto per blocco o **NoSuchUpload**, non presumere che il file sia stato salvato. Risolvi il problema, interrompi eventuali caricamenti ancora attivi e avvia una nuova sessione multipart. Il percorso attuale di completamento applica i limiti di dimensione dei file della credenziale e del ruolo e la quota; non applica l’impostazione `max_file_size_gb` dello spazio di lavoro.

## Guide correlate

- [Connettersi con strumenti compatibili con S3](/integrations/s3-connect)
- [Risolvere i problemi di accesso S3](/troubleshooting/s3)
