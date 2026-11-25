---
{
  "articleId": "hc-api-trash-file",
  "locale": "it",
  "revision": 1,
  "title": "Sposta un file negli elementi eliminati tramite API",
  "summary": "Sposta un file nel cestino in modo idempotente con trash_only, verificalo nell'elenco degli eliminati ed evita un secondo DELETE senza parametri che cancella definitivamente ogni versione.",
  "category": "developers",
  "articleSlug": "api-trash-file",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/files/delete-mode.ts, apps/api/src/pages/api/files/index.ts e apps/api/src/lib/access/rest-scope.ts. Non sono stati eliminati dati di produzione.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API file nel cestino",
    "precauzioni per le modifiche tramite API REST",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "1ba14ae01cd0765e32799d982d1bdb1708684da9ba013e1bed867c77eafb6ecb"
}
---
Usa `DELETE /api/files/:id?trash_only=1` quando l'automazione deve eseguire un'eliminazione recuperabile. Questa protezione rende innocuo l'invio ripetuto. Un DELETE senza parametri dipende dallo stato: sposta nel cestino un file attivo, ma elimina definitivamente un file già nel cestino.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano la lettura del file attivo, l'invio di un'eliminazione recuperabile, l'accettazione della ricevuta sicura e la ricerca dello stesso ID negli elementi eliminati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma mostra la lettura del file attivo, l'invio di un'eliminazione recuperabile, l'accettazione della ricevuta sicura e la ricerca dello stesso ID negli elementi eliminati. <a class="workflow-map-full" href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Usa una chiave API con accesso completo. Il tuo ruolo nello spazio di lavoro deve includere `delete_own_files` per i tuoi file o `delete_any_file` per quelli di altri proprietari.
- Registra ID, nome, numero di versioni e cartella padre prima dell'eliminazione.
- Gli elementi eliminati continuano a occupare spazio di archiviazione fino alla cancellazione definitiva, che è irreversibile.

## Passaggi

1. Leggi i metadati del file e verifica che l'ID appartenga allo spazio di lavoro previsto. Fermati se è già eliminato, a meno che il processo non gestisca esplicitamente quello stato.
2. Invia `DELETE /api/files/file_id?trash_only=1` con la chiave bearer. Escludi `permanent=1` dalla richiesta; i due parametri non devono essere combinati.
3. Accetta `{ "ok": true, "permanent": false }` per la prima operazione di spostamento nel cestino. Una richiesta sicura ripetuta può restituire `{ "ok": true, "already_trashed": true }`.
4. Interroga `GET /api/files?deleted=1` e trova lo stesso ID. La sola assenza dall'elenco normale non basta come prova: anche filtri e paginazione possono nascondere un elemento.
5. Conserva la ricevuta dello spostamento nel cestino con il record del processo. Non inviare un secondo DELETE senza parametri come tentativo generico: il server interpreterebbe lo stato nel cestino come autorizzazione a cancellare definitivamente.
6. Se la rimozione definitiva è esplicitamente approvata, invia `DELETE /api/files/file_id?permanent=1` e verifica la scomparsa dall'elenco degli eliminati. La cancellazione del file e di tutte le sue versioni è irreversibile.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Panoramica per sviluppatori dosya con accessi ad API e SDK per spostare un file negli elementi eliminati tramite API." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica per sviluppatori fornisce i punti di accesso ad API e SDK citati in “Sposta un file negli elementi eliminati tramite API”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La richiesta sicura sposta un file attivo negli elementi eliminati e, se ripetuta, riporta `already_trashed` invece di cancellarlo definitivamente. Lo spazio occupato diminuisce solo dopo una cancellazione definitiva richiesta separatamente.

## Risoluzione dei problemi

**Il file non è nell'elenco degli eliminati.** Controlla paginazione, spazio di lavoro e stato della risposta prima di riprovare.

**Risposta 403.** Verifica l'accesso completo della chiave, i permessi di proprietà e le regole di blocco.

**La risposta a un DELETE senza parametri è andata persa.** Esamina gli elenchi normale e degli eliminati prima di una nuova chiamata. Non ripetere la richiesta senza parametri se l'elemento potrebbe essere già nel cestino.

## Guide correlate

- [Usa le operazioni sulle cartelle](/developers/api-folder-operations)
- [Guida rapida all'API REST](/developers/rest-api-quickstart)
