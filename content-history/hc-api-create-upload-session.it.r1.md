---
{
  "articleId": "hc-api-create-upload-session",
  "locale": "it",
  "revision": 1,
  "title": "Crea una sessione di caricamento API REST",
  "summary": "Avvia un caricamento tramite API REST con destinazione, dimensione, ambito e impostazioni multipart corretti, poi controlla la sessione restituita prima di inviare i byte.",
  "category": "developers",
  "articleSlug": "api-create-upload-session",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/upload-page-gate.unit.test.ts e src/pages/developer/api.astro. Stato produzione: le nuove istruzioni per la sessione attendono ancora la verifica sul servizio attivo.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API crea sessione caricamento",
    "sessioni di caricamento API REST",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "662e0cbf577067cdc7342d42f72b5aef84fe68a81b7205fd9005e8666a93e3c7"
}
---
Crea una sessione di caricamento solo dopo aver individuato destinazione e limiti della credenziale. La base REST è `https://api.dosya.dev/api` e le richieste si autenticano con `Authorization: Bearer dos_…`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano la scelta di spazio di lavoro e cartella, l'invio dei campi di inizializzazione, il controllo della sessione 201 e la scelta tra PUT singola e multipart da 10 MiB." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano la scelta di spazio di lavoro e cartella, l'invio dei campi di inizializzazione, il controllo della sessione 201 e la scelta tra PUT singola e multipart da 10 MiB. <a class="workflow-map-full" href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Requisiti

Usa una chiave **Solo caricamento** o **Accesso completo** abilitata per **API REST**. Una chiave vincolata a uno spazio di lavoro è compatibile con REST, una vincolata a una cartella no. Le chiavi vincolate a cartelle sono rifiutate prima della route di caricamento.

Un normale caricamento REST richiede sia `upload_files` sia `access_upload` nel ruolo dello spazio di lavoro corrente. Solo il gateway SFTP aggira il controllo sulla pagina di caricamento perché la superficie è regolata dal permesso separato `access_sftp`. dosya può rispondere con `You don't have upload permission in this workspace` o `You don't have access to the upload page` se uno dei due controlli del ruolo REST non passa.

## Passaggi

1. Scegli lo spazio di lavoro di destinazione e, se il file va in una cartella, registra il suo identificatore `fld_…`.
2. Invia `POST /api/upload/init` con JSON contenente `workspace_id`, `file_name` e il valore in byte `file_size`; aggiungi `folder_id` solo per una destinazione diversa dalla radice.
3. Aggiungi `mime_type` se noto. Il valore predefinito è `application/octet-stream`; `file_id` e `expected_version` servono per la sostituzione intenzionale di una versione, mentre `force_multipart` deve essere booleano.
4. Controlla nella risposta 201 lo stesso spazio di lavoro, il nome file ripulito, dimensione dichiarata, tipo MIME, estensione, regione e un nuovo `session_id`.
5. Leggi `resumable`: `null` indica di inviare una PUT a `upload_url`; un oggetto indica di usare i suoi valori `part_upload_url`, `complete_url` e `status_url`.
6. Conserva i dettagli della sessione con lo stato locale del trasferimento e inizia a inviare byte solo dopo aver verificato che destinazione e modalità restituite corrispondano al caricamento previsto.

## Regole e limiti della richiesta

Il nome file viene ripulito prima della validazione e può contenere al massimo 255 caratteri. Fornisci un valore numerico accurato per `file_size`; se lo ometti, viene trattato come zero, mentre un valore negativo viene rifiutato. `expected_version`, se presente, deve essere un intero non negativo. `force_multipart:true` richiede un file più grande di zero byte.

I file oltre 50 MiB usano automaticamente multipart. Per un file più piccolo puoi attivarlo con `force_multipart:true`. Le sessioni multipart usano parti da 10 MiB e riportano `total_parts`; le normali sessioni più piccole restituiscono `resumable:null`.

L'inizializzazione controlla anche quota di spazio di archiviazione, dimensione massima del file della credenziale, regole dello spazio di lavoro su estensione e dimensione, spazio per membro, cartella di destinazione, blocchi e concorrenza. Per questo endpoint non esiste un'intestazione `Idempotency-Key` separata.

## Risultato previsto

L'API restituisce HTTP 201 con `ok:true`, un `session_id` univoco, `upload_url`, i dettagli normalizzati del file e un oggetto con le istruzioni multipart oppure `resumable:null`. La sola creazione della sessione non completa il caricamento del file.

## Risoluzione dei problemi

`workspace_id is required`, `file_name is required` e `file_size must not be negative` indicano dati non validi. `force_multipart must be a boolean` e `force_multipart requires a file_size greater than 0` indicano errori di configurazione multipart. Un 403 che menziona un vincolo alla cartella indica che devi ricreare la chiave senza questa restrizione, incompatibile con REST.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per “Crea una sessione di caricamento API REST”: pagina REST API dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Crea una sessione di caricamento API REST”: pagina REST API dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Guide correlate

- [Carica tramite API](/developers/api-upload-file)
- [Guida rapida all'API REST](/developers/rest-api-quickstart)
