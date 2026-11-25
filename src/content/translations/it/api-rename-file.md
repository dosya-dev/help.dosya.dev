---
{
  "articleId": "hc-api-rename-file",
  "locale": "it",
  "revision": 1,
  "title": "Rinomina un file tramite l'API REST",
  "summary": "Rinomina un file tramite il suo ID rispettando le regole sui nomi, mantenendo la cartella padre e l'identità e gestendo i conflitti di blocco, permessi o nome nella stessa cartella.",
  "category": "developers",
  "articleSlug": "api-rename-file",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/api/src/pages/api/files/[id]/rename.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/repo/resolve.ts, apps/api/src/lib/db.ts, apps/api/src/middleware.ts e apps/api/src/lib/validation-policy.generated.ts. La produzione non è stata modificata.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API rinomina file",
    "precauzioni per modifiche API REST",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "a609c8410611a80923f184e347d030da5f943f3887ebc056eb87b335639dc2da"
}
---
`PUT /api/files/:id/rename` modifica il nome archiviato mantenendo ID del file, cartella padre e cronologia delle versioni. L'estensione fa parte di `name`; modificarla può cambiare il modo in cui i client classificano il file o ne mostrano l'anteprima.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano la lettura del file attuale, la creazione del corpo con il nome validato, l'interpretazione della ricevuta di rinomina e la rilettura dello stesso ID e della cartella padre." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma mostra la lettura del file attuale, la creazione del corpo con il nome validato, l'interpretazione della ricevuta di rinomina e la rilettura dello stesso ID e della cartella padre. <a class="workflow-map-full" href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Usa una chiave API con accesso completo e un ruolo nello spazio di lavoro con `rename_files`.
- Leggi ID, cartella padre, stato del blocco e nome del file.
- Scegli un nome di 1–255 caratteri dopo aver eliminato gli spazi ai margini. Non può includere `/`, `\` o caratteri di controllo C0, né consistere solo in `.` o `..`.

## Passaggi

1. Recupera `GET /api/files/file_id` e conserva l'ID della cartella padre. Se l'estensione conta, includi esplicitamente quella desiderata nel nuovo nome.
2. Crea il corpo JSON esatto, per esempio `{"name":"Q4 forecast.pdf"}`. Virgolette e parentesi angolari sono ammesse; i client devono comunque applicare correttamente l'escape JSON.
3. Invia `PUT /api/files/file_id/rename` con autorizzazione bearer e `Content-Type: application/json`. Tieni questa chiamata separata da altre operazioni in blocco.
4. Verifica che la risposta sia HTTP 200 e `{ "ok": true, "name": "Q4 forecast.pdf" }`. Considera 400 come input non valido, 403 come rifiuto per ambito, ruolo o blocco, 404 come non disponibile e 409 come conflitto di nome nella stessa cartella.
5. Leggi di nuovo lo stesso ID file e verifica che `name` sia cambiato mentre l'ID della cartella padre è rimasto invariato. Usa l'eventuale `X-D1-Bookmark` restituito per i controlli basati su D1, senza considerarlo una garanzia di ordinamento per il contenuto dell'oggetto dello spazio di lavoro.
6. Apri o scarica il file rinominato se l'estensione è cambiata. Questo controllo rileva un'automazione che ha modificato per errore il suffisso anche se i byte sono rimasti intatti.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Panoramica per sviluppatori dosya con accessi ad API e SDK per rinominare un file tramite l'API REST." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica per sviluppatori fornisce i punti di accesso ad API e SDK citati in “Rinomina un file tramite l'API REST”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La ricevuta di successo riporta il nome normalizzato. Una nuova lettura dei metadati mostra lo stesso ID file e la stessa cartella padre con il nuovo nome; le versioni rimangono associate a quell'ID.

## Risoluzione dei problemi

**Il server restituisce 400.** Elimina gli spazi ai margini. Controlla lunghezza, barre, caratteri di controllo, `.` e `..`.

**Il server restituisce 409.** Un altro elemento nella stessa cartella usa già il nome richiesto. Scegli un altro nome o risolvi il conflitto prima di una nuova richiesta.

**Il server restituisce 403.** Verifica l'accesso completo della chiave, `rename_files` e che il file non sia bloccato per chi effettua la chiamata.

## Guide correlate

- [Usa le operazioni sulle cartelle](/developers/api-folder-operations)
- [Guida rapida all'API REST](/developers/rest-api-quickstart)
