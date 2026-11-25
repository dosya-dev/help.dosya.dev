---
{
  "articleId": "hc-webdav-refresh-stale-listing",
  "locale": "it",
  "revision": 1,
  "title": "Aggiorna un elenco WebDAV non aggiornato",
  "summary": "Aggiorna una cartella WebDAV di dosya modificata da un altro client, tieni conto del limite di 60 secondi della cache e riconosci gli elenchi lunghi troncati.",
  "category": "integrations",
  "articleSlug": "webdav-refresh-stale-listing",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/api/src/lib/webdav/listing-cache.ts, apps/api/src/lib/webdav/methods/propfind.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/webdav/path-resolver.ts, apps/api/src/lib/webdav/views.ts e apps/api/src/pages/webdav/[...path].ts. Nessuna cache di directory di produzione misurata.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "WebDAV aggiornare elenco non aggiornato",
    "dettagli affidabilità connessione WebDAV",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "e0520d7744c32cfc3219f4eaa2b981c6d2aa9d1ba5757f1c4f808f3fe3a73fe4"
}
---
dosya invalida le cache delle directory WebDAV dopo le modifiche supportate; se un'invalidazione va persa, un limite di 60 secondi sul server riduce il tempo in cui gli elenchi degli elementi diretti restano non aggiornati. Un client desktop può mantenere la propria cache più a lungo: aggiorna la cartella esatta e confrontala con File di dosya prima di rimontare.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: verifica l'elemento in File di dosya, apri la cartella corrispondente sotto All, attendi 60 secondi e controlla il troncamento PROPFIND." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: verifica l'elemento in File di dosya, apri la cartella corrispondente sotto All, attendi 60 secondi e controlla il troncamento PROPFIND. <a class="workflow-map-full" href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Un risultato in cache può conservare una vecchia voce fino alla scadenza, mentre un elemento mancante non indica sempre un problema di permessi. I contenuti nascosti restano intenzionalmente assenti per chi non ha accesso e le viste intelligenti piatte possono cambiare indipendentemente dalla posizione reale del file in **All**.

## Passaggi

1. In dosya **File**, verifica lo spazio di lavoro attuale, la cartella reale, il nome esatto e se l'elemento è stato creato, rinominato, spostato, sostituito, cestinato o ripristinato. Usa quella vista del browser come riferimento attendibile per questo controllo.
2. Nel client WebDAV vai alla cartella corrispondente in **All** o dentro la radice vincolata. Non confrontare una cartella dell'albero reale con **Documents**, **Images**, **Shared** o un'altra vista piatta.
3. Usa il comando di aggiornamento del client su quella cartella, poi esci e riaprila. Una scrittura WebDAV riuscita normalmente invalida subito gli elenchi di origine e destinazione.
4. Se il vecchio elenco rimane, attendi almeno 60 secondi e aggiorna di nuovo. La cache di lettura del server dosya usa questa scadenza fissa per directory con al massimo 1.000 elementi diretti; le cartelle più grandi sono servite con dati aggiornati.
5. Disconnetti e rimonta solo dopo il secondo aggiornamento, senza scritture attive. Riapri lo stesso percorso e confronta nome e dimensione con il browser.
6. Se mancano ancora voci, prova l'accesso diretto a un percorso noto e acquisisci la risposta PROPFIND. Un elenco Depth:1 è limitato a 25.000 elementi visibili e riporta `X-Dosya-Truncated: returned/total`; l'aggiornamento non può mostrare voci oltre il limite.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Pagina WebDAV di dosya con URL di connessione etichettato e fase Browse aggiornata in questa guida." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Pagina WebDAV di dosya con URL di connessione etichettato e fase Browse aggiornata in questa guida. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Resource not found** può indicare un percorso assente o nascosto. Una chiave vincolata a una cartella mostra solo il suo sottoalbero; se sposti la cartella nel cestino, il montaggio rifiuta l'accesso. Usa una chiave con accesso più ampio solo se il ruolo e le attività dell'utente lo richiedono.

Aggiornare e rimontare il client sono operazioni di lettura quando nessun file è aperto. Non annullano una rinomina, non ripristinano un elemento eliminato e non ricreano un caricamento mancante.

## Risultato previsto

Dopo l'aggiornamento, l'attesa di 60 secondi o un rimontaggio pulito, la cartella montata corrisponde alla posizione verificata in File di dosya. Altrimenti, gli elementi raccolti indicano un percorso nascosto o vincolato, uno spazio di lavoro errato, una risorsa mancante o un troncamento a 25.000 elementi, anziché un generico problema di cache.

## Guide correlate

- [Connettiti con WebDAV](/integrations/webdav)
- [Risolvi gli errori di blocco e permesso WebDAV](/integrations/webdav-lock-permission-errors)
