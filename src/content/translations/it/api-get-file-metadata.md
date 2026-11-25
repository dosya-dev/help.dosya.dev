---
{
  "articleId": "hc-api-get-file-metadata",
  "locale": "it",
  "revision": 1,
  "title": "Recupera i metadati di un file tramite l'identificatore API",
  "summary": "Recupera un record di file tramite identificatore, interpreta tutti i metadati e i valori nulli restituiti e distingui le risposte per file mancanti, nascosti, bloccati o con accesso negato.",
  "category": "developers",
  "articleSlug": "api-get-file-metadata",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/repo/types.ts, apps/api/src/pages/api/files/[id]/index.content-hash.unit.test.ts e apps/api/src/pages/api/files/[id]/index.folder-lock.unit.test.ts. Stato produzione: l'elenco aggiornato dei campi non è ancora stato riconvalidato su una risposta del servizio attivo.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "API metadati file",
    "flussi di lettura API REST",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "32b5ec8a47882ca7033034815847aeef766bf5b6a097d87faa2dd905894358ae"
}
---
L'endpoint per un singolo file restituisce in un record identità, archiviazione, posizione, versione, visibilità e conteggi di collaborazione. I campi nulli sono valori validi e non indicano necessariamente una ricerca senza esito.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano come ottenere un ID file attendibile, chiamare l'endpoint dei metadati, confrontare identità e byte e gestire risultati nulli, bloccati, nascosti o negati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano come ottenere un ID file attendibile, chiamare l'endpoint dei metadati, confrontare identità e byte e gestire risultati nulli, bloccati, nascosti o negati. <a class="workflow-map-full" href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Requisiti di accesso

Chiama `GET https://api.dosya.dev/api/files/:id` con una chiave **Sola lettura** o **Accesso completo** abilitata per **API REST**. La chiave può essere vincolata a uno spazio di lavoro, ma un vincolo a una cartella rende REST non disponibile. Il ruolo del membro corrente deve includere `access_files`.

## Passaggi

1. Ottieni un ID `file_…` noto da un elenco attendibile, una risposta di caricamento o un webhook e conserva insieme a esso lo spazio di lavoro previsto.
2. Invia `GET /api/files/:id` con l'intestazione bearer e richiedi JSON invece di seguire un valore formattato per l'interfaccia.
3. Confronta `file.id`, `workspace_id`, `folder_id` e `name` con il record scelto dall'integrazione.
4. Confronta `size_bytes`, `mime_type`, `extension`, `region`, `current_version`, `etag` e `content_hash` con l'operazione da verificare.
5. Interpreta `created_at` e `updated_at` come secondi Unix e ammetti valori nulli come `uploader_name` o `content_hash`.
6. Registra i metadati necessari all'applicazione, ometti dai log pubblici i dettagli di visibilità o identità e gestisci 403/404 in base al corpo esatto della risposta.

## Campi del file restituiti

Il corpo di una risposta riuscita è `{ok:true,file:{…}}`. L'oggetto file include `id`, `name`, `size_bytes`, `mime_type`, `extension`, `region`, `uploaded_by`, `uploader_name`, `created_at`, `updated_at`, `deleted_at`, `lock_mode`, `is_hidden`, `hidden_mode`, `current_version`, `workspace_id`, `folder_id`, `content_hash`, `etag`, `share_count` e `comment_count`.

`content_hash:null` è previsto per elementi che non hanno ancora ricevuto un hash verificato o calcolato su richiesta. Se manca la riga relativa all'autore del caricamento, `uploader_name` può essere nullo, mentre `uploaded_by` rimane presente.

## Risultato previsto

HTTP 200 restituisce l'ID file e lo spazio di lavoro attesi da chi effettua la chiamata, con dimensione in byte e metadati di versione adatti a una decisione sull'integrità o sulla sincronizzazione.

## Risoluzione dei problemi

`Missing file ID` è un errore 400 nell'input della route. `File not found` può indicare un'assenza o una decisione di nascondere o limitare l'accesso per tutelare la privacy. Un 403 può indicare appartenenza, permesso della pagina file, limiti della cartella del membro, blocco completo della cartella, ambito della chiave, superficie o vincolo allo spazio di lavoro. Non usare un ciclo generico di tentativi per queste condizioni.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per “Recupera i metadati di un file tramite l'identificatore API”: pagina REST API dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Recupera i metadati di un file tramite l'identificatore API”: pagina REST API dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Guide correlate

- [Elenca i file con l'API](/developers/api-list-files)
- [Gestisci gli errori API](/developers/api-errors-pagination)
