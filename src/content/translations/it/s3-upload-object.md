---
{
  "articleId": "hc-s3-upload-object",
  "locale": "it",
  "revision": 1,
  "title": "Caricare un oggetto con un client S3",
  "summary": "Carica un piccolo oggetto tramite l'indirizzo S3 dosya, interpreta l'ETag restituito e verifica chiave, dimensione in byte e comportamento della sovrascrittura in sicurezza.",
  "category": "integrations",
  "articleSlug": "s3-upload-object",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente per “Caricare un oggetto con un client S3” rispetto all'implementazione rilasciata il 2026-10-14: `apps/api/src/lib/s3/operations/put-object.ts`, `apps/api/src/lib/s3/router.ts`, `apps/api/src/pages/s3/[...path].ts`, `apps/web/src/lib/integrations.ts`. La superficie in produzione resta instradata da `apps/web/src/router.tsx` e dai gestori API corrispondenti; non è descritto alcun comportamento non rilasciato.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3 caricare oggetto",
    "operazioni client compatibile S3",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "78eb80c48891645d791a7c01de72b9efd82ce3e2ba7fa469a68fa014e2f51ab8"
}
---
Un `PutObject` S3 dosya scrive nel contenitore `{workspace-id}` alla chiave configurata. I segmenti di prefisso mancanti possono diventare cartelle se il ruolo del membro consente di crearle; caricare su una chiave file esistente crea una nuova versione dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi per caricare un oggetto con client S3: annota dimensione del file di prova e chiave, scegli una destinazione senza sovrascritture. Carica una volta senza segreti nella cronologia della shell usando l'ID dello spazio di lavoro come contenitore. Richiedi HTTP 200 da PutObject e conserva l'ETag restituito come ricevuta. Esegui HEAD sulla stessa chiave e confronta dimensione salvata ed ETag." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema mostra il caricamento di un oggetto con un client S3: annota dimensione del file di prova e chiave, scegli una destinazione senza sovrascritture; carica una volta senza segreti nella cronologia della shell usando l'ID dello spazio di lavoro come contenitore; richiedi HTTP 200 da PutObject e conserva l'ETag restituito come ricevuta; esegui HEAD sulla stessa chiave e confronta dimensione salvata ed ETag. <a class="workflow-map-full" href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Usa l'indirizzo `https://api.dosya.dev/s3`, la regione `us-east-1`, indirizzamento path-style e una credenziale S3 con ambito di caricamento o completo. Il ruolo del membro deve consentire S3 e caricamenti.

Inizia con un oggetto eliminabile inferiore a 50 MB. Le richieste semplici richiedono un `Content-Length` valido; i client possono invece usare la suddivisione AWS in blocchi supportata. Restano attivi regole dello spazio di lavoro sulle estensioni, limiti per file, credenziale o ruolo, quota, percorsi nascosti e blocchi delle cartelle.

## Passaggi

1. Crea un piccolo file di prova locale e annota dimensione esatta in byte e chiave di destinazione, incluse maiuscole e ogni segmento di prefisso.
2. Verifica che il contenitore sia l'ID dello spazio di lavoro e che la chiave sia nell'eventuale cartella di ancoraggio assegnata alla credenziale.
3. Carica una volta con il comando client `put`, `cp` o `PutObject`, tenendo le credenziali fuori dalla cronologia dei comandi.
4. Richiedi una risposta HTTP `200` e salva `ETag` restituito; un'intestazione checksum viene restituita solo dopo la verifica dosya.
5. Esegui `HEAD` o un elenco consentito per la stessa chiave e confronta dimensione indicata ed ETag salvato con il risultato del caricamento.
6. Apri la destinazione in dosya e verifica che esista un solo file; se carichi intenzionalmente di nuovo la stessa chiave, verifica l'avanzamento del numero di versione.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Riferimento per “Caricare un oggetto con un client S3”: panoramica dell'accesso compatibile S3 di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Caricare un oggetto con un client S3”: panoramica dell'accesso compatibile S3 di dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L'oggetto è archiviato una sola volta alla chiave richiesta con i byte previsti. I nuovi prefissi annidati creano cartelle solo se consentito e una sovrascrittura conserva la cronologia come nuova versione del file senza creare una seconda riga omonima.

I rifiuti esatti identificano il controllo: **API key scope 'read' cannot upload files**, **Upload not allowed**, **Creating folders is not allowed**, **Destination folder is locked**, **Object is locked**, **QuotaExceeded** o **EntityTooLarge**. Correggi il controllo prima di riprovare.

## Guide correlate

- [Collegare un client S3](/integrations/s3-connect)
- [Limitare i permessi S3](/developers/s3-permissions)
