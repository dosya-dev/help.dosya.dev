---
{
  "articleId": "hc-api-upload-size-validation",
  "locale": "it",
  "revision": 1,
  "title": "Verifica la dimensione di un file durante un caricamento API",
  "summary": "Applica i controlli sulle dimensioni dichiarate e misurate, aggiungi la verifica SHA-256 e leggi la dimensione finale in byte dalla ricevuta del file archiviato da dosya.",
  "category": "developers",
  "articleSlug": "api-upload-size-validation",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/api/src/pages/api/upload/file.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/measured-body.ts, apps/api/src/lib/upload/extension-policy.ts, apps/api/src/lib/usage/enforce.ts e apps/api/src/middleware.ts. Non sono stati creati caricamenti in produzione.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "verifica dimensione caricamento API",
    "sessioni di caricamento API REST",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "251a7cae0491712dd52977208d244bb9ebbd6fb2561d898ccd38b87d815f0c20"
}
---
dosya controlla la dimensione dichiarata prima di accettare i byte e misura il corpo durante la lettura. I caricamenti in una sola richiesta richiedono un `Content-Length` decimale; oltre 50 MiB occorre usare una sessione di caricamento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano la misura della sorgente, la scelta tra trasferimento unico o riprendibile, il controllo SHA-256 e la verifica della dimensione nella ricevuta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma mostra la misura della sorgente, la scelta tra trasferimento unico o riprendibile, il controllo SHA-256 e la verifica della dimensione archiviata nella ricevuta. <a class="workflow-map-full" href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Controlla `max_file_size_bytes` della chiave API, la quota di spazio di archiviazione e l'impostazione `max_file_size_gb` dello spazio di lavoro. I caricamenti REST non applicano un limite di dimensione del file a livello di ruolo.
- La chiave deve poter accedere allo spazio di lavoro scelto e il ruolo del membro deve consentire `upload_files` e `access_upload` per questa modalità di caricamento REST.
- Calcola un digest SHA-256 di 64 caratteri in minuscolo quando conta l'identità dei byte da un capo all'altro.
- Considera `Content-Length` un controllo, non una prova della dimensione archiviata; la ricevuta finale riflette i byte effettivamente ricevuti.

## Passaggi

1. Misura la sorgente prima del trasferimento. Usa il caricamento in una richiesta fino a 50 MiB inclusi; oltre questa soglia inizializza un caricamento riprendibile.
2. Per il trasferimento in una richiesta invia `Content-Length` composto solo da cifre. Se la lunghezza manca o non è valida, il server restituisce 411; oltre 50 MiB restituisce 413 con `Files over 50 MB use /api/upload/init and the resumable upload`.
3. Aggiungi `X-Dosya-Sha256: digest` quando disponibile. Se i valori non corrispondono, il server restituisce 400 con `hash_mismatch` e i valori atteso e ricevuto.
4. Invia il corpo conservando lo stato e l'errore JSON. Se il corpo misurato supera il buffer consentito, il server può restituire 413 con `upload_declared_size_mismatch`.
5. Gestisci i rifiuti in base al motivo indicato: `This API key does not permit files larger than N bytes (max_file_size_bytes)`, `File exceeds the X GB size limit for this workspace` o la risposta relativa alla quota di archiviazione.
6. Se il caricamento riesce, leggi dalla ricevuta la dimensione effettivamente archiviata e l'ID file, poi recupera i metadati. Non rifiutare un caricamento riuscito solo perché sono arrivati meno byte di quelli dichiarati; decidi in base al risultato misurato e al digest.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Panoramica per sviluppatori dosya con accessi ad API e SDK per verificare la dimensione di un file caricato via API." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica per sviluppatori fornisce i punti di accesso ad API e SDK citati in “Verifica la dimensione di un file durante un caricamento API”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Un corpo consentito produce una ricevuta la cui dimensione misurata coincide con i metadati e un eventuale SHA-256 conferma i byte. Un input troppo grande, non consentito o corrotto viene rifiutato prima di diventare un risultato attendibile.

## Risoluzione dei problemi

**Il server restituisce 411.** Indica la lunghezza effettiva in byte come numero decimale; un trasferimento a blocchi in una richiesta non soddisfa questo requisito.

**Il file supera 50 MiB.** Usa `/api/upload/init`, blocchi da 10 MiB e la route di completamento.

**Le dimensioni dichiarata e archiviata differiscono.** Considera attendibile la ricevuta, confronta il digest e controlla il produttore dei dati prima di continuare.

## Guide correlate

- [Carica tramite API](/developers/api-upload-file)
- [Guida rapida all'API REST](/developers/rest-api-quickstart)
