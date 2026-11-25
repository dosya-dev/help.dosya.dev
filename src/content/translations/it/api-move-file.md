---
{
  "articleId": "hc-api-move-file",
  "locale": "it",
  "revision": 3,
  "title": "Sposta un file in sicurezza tramite l'API REST",
  "summary": "Sposta un file in modo atomico con l'API REST, gestisci i conflitti di ambito, blocco e nome, poi verifica che l’ID sia rimasto invariato e controlla la cartella padre con richieste di lettura specifiche della route.",
  "category": "developers",
  "articleSlug": "api-move-file",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/files/index.ts, apps/api/src/lib/repo/resolve.ts, apps/api/src/lib/db.ts e apps/api/src/middleware.ts. La produzione non è stata modificata né utilizzata per la prova.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API sposta file",
    "precauzioni per modifiche API REST",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "1d8ce1789748e20f356d4711bd1da0c897ba89f2bf61225ae28b8aabdc882882"
}
---
`PUT /api/files/:id/move` cambia la cartella padre di un file senza modificarne ID o versioni. Invia `folder_id` come ID della cartella di destinazione o `null` per la radice dello spazio di lavoro. Aggiungi `name` solo se la stessa richiesta atomica deve anche rinominare il file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-move-file-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano come registrare gli ID del file e della destinazione, creare il corpo della richiesta di spostamento, interpretare il 200 o il rifiuto e verificare la cartella padre restituita." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma mostra come registrare gli ID del file e della destinazione, creare il corpo della richiesta di spostamento, interpretare il 200 o il rifiuto e verificare lo stesso ID file nella cartella padre restituita. <a class="workflow-map-full" href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Usa una chiave API REST con accesso completo; le chiavi di sola lettura o solo caricamento non possono spostare file.
- Il tuo ruolo nello spazio di lavoro deve includere `upload_files`. Una richiesta che fornisce anche `name` richiede `rename_files`.
- Registra l’ID del file, la cartella attuale e la cartella di destinazione. Per testare l'automazione scegli un file sacrificabile.
- La destinazione deve appartenere allo stesso spazio di lavoro ed essere visibile a chi effettua la chiamata.

## Passaggi

1. Leggi prima il file e la destinazione. Registra l’ID del file, la cartella padre attuale e l’ID esatto della destinazione prima di inviare la modifica.
2. Prepara il JSON con la destinazione: `{"folder_id":"folder_destination"}`. Usa `{"folder_id":null}` per la radice oppure aggiungi `"name":"renamed.pdf"` per spostare e rinominare insieme.
3. Invia `PUT /api/files/file_id/move` con `Authorization: Bearer $DOSYA_API_KEY` e `Content-Type: application/json`. Se perdi la risposta, non riprovare alla cieca.
4. Verifica che la risposta sia HTTP 200 e leggi `{ "ok": true, "name": "…" }`. Un 400 può indicare che il file è già in quella cartella, 403 un rifiuto per permesso o blocco, 404 nasconde una risorsa non disponibile e 409 segnala un conflitto di nome nella stessa cartella.
5. Invia `GET /api/files/file_id` e verifica che lo stesso ID riporti il `folder_id` previsto e l'eventuale nuovo nome. Usa `X-D1-Bookmark` se restituito dalla modifica, ma solo per ordinare le letture basate su D1; i metadati del contenuto del file possono provenire dal repository dello spazio di lavoro.
6. Elenca sia la cartella padre precedente sia quella di destinazione se le operazioni successive dipendono dalla presenza del file. Continua solo quando l'ID è assente dalla prima e presente nella destinazione.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Panoramica per sviluppatori dosya con accessi ad API e SDK per spostare un file in sicurezza tramite l'API REST." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica per sviluppatori fornisce i punti di accesso ad API e SDK citati in “Sposta un file in sicurezza tramite l'API REST”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L'API restituisce 200 con `ok: true`; una lettura dei metadati specifica della route mostra l’ID originale del file nella cartella padre scelta. Se hai anche rinominato il file, il risultato verificato mostra il nome fornito.

## Risoluzione dei problemi

**La richiesta restituisce 409.** Scegli un `name` diverso oppure risolvi il conflitto con l'elemento esistente nella destinazione prima di riprovare.

**La richiesta restituisce 403.** Controlla `upload_files`, aggiungi `rename_files` per rinominare il file e verifica lo stato del blocco. Cambiare l'ambito della chiave API non aggira un ruolo o un blocco dello spazio di lavoro.

**La risposta è andata persa.** Leggi il file prima di inviare un'altra modifica. La route di spostamento non ha una chiave di idempotenza; se il file è nella destinazione prevista, la prima richiesta è già stata applicata.

## Guide correlate

- [Usa le operazioni sulle cartelle](/developers/api-folder-operations)
- [Guida rapida all'API REST](/developers/rest-api-quickstart)
