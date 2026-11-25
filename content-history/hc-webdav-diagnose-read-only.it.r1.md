---
{
  "articleId": "hc-webdav-diagnose-read-only",
  "locale": "it",
  "revision": 1,
  "title": "Diagnostica un montaggio WebDAV di sola lettura",
  "summary": "Individua perché un montaggio WebDAV dosya è di sola lettura controllando l'ambito della chiave API, il ruolo, la vista intelligente, il vincolo alla cartella e i blocchi dei contenuti.",
  "category": "integrations",
  "articleSlug": "webdav-diagnose-read-only",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/webdav.tsx, apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/mkcol.ts, apps/api/src/lib/webdav/methods/move.ts e apps/api/src/lib/webdav/methods/get.ts. Nessuna scrittura tentata in produzione.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "WebDAV diagnosi sola lettura",
    "dettagli affidabilità connessione WebDAV",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "dd612265dc96de3ed79fcbd4b911c1b882ab604bce8cb60989a85be75bc8da31"
}
---
Un montaggio può elencare i file ma rifiutare le modifiche per motivi indipendenti. La chiave API può essere **Sola lettura**; il ruolo può non consentire caricamento, creazione, rinomina, spostamento o eliminazione; la destinazione può essere una vista intelligente di sola lettura; oppure un file, una cartella antenata, Vault o una copia di sicurezza WordPress può essere bloccato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: registra l'azione WebDAV rifiutata, confronta ambito e operazione, prova in All o nell'albero vincolato e controlla i blocchi del prodotto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: registra l'azione WebDAV rifiutata, confronta ambito e operazione, prova in All o nell'albero vincolato e controlla i blocchi del prodotto. <a class="workflow-map-full" href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

In un montaggio senza vincolo a una cartella, **All** rappresenta l'albero reale scrivibile. **Documents**, **Videos**, **Images**, **Shared** e **Deleted** sono viste piatte di sola lettura anche se lo stesso file è modificabile tramite **All**. Un montaggio vincolato a una cartella non ha viste intelligenti riservate, quindi una cartella reale chiamata Documents resta ordinaria.

## Passaggi

1. Riproduci un'operazione innocua con una cartella vuota dal nome univoco o un piccolo file e registra lo stato HTTP o il testo del client. Annota quale operazione non è riuscita: elenco, download, caricamento, creazione di una cartella, rinomina, spostamento o eliminazione.
2. In **Profilo → Chiavi API**, esamina **Permesso** della credenziale. **Sola lettura** non può eseguire PUT, MKCOL, MOVE, DELETE o LOCK; **Solo caricamento** può caricare ma non scaricare; MOVE/rinomina e DELETE richiedono **Accesso completo**.
3. Verifica che la chiave includa WebDAV, raggiunga questo spazio di lavoro o la cartella vincolata e rispetti le condizioni di IP, orari attivi, utilizzo, dimensione e concorrenza. Poi verifica che il ruolo consenta WebDAV e l'azione esatta richiesta sul file.
4. Se il percorso inizia con un'etichetta di vista intelligente, ripeti la prova in **All** nella cartella reale del file. Una lettura riuscita da **Documents** o **Shared** non prova che la vista accetti scritture.
5. Esamina lo stato del blocco del file o della cartella di destinazione e della cartella padre. dosya restituisce 423 per un file bloccato, un antenato sigillato, una copia di sicurezza protetta o una destinazione che non può ricevere nuovi contenuti; lo sblocco richiede la procedura del prodotto pertinente, non un token WebDAV LOCK.
6. Dopo aver corretto la causa identificata, riprova una volta, poi aggiorna il client e File di dosya. Rimuovi l'elemento di prova solo dopo aver verificato che la creazione o il caricamento siano stati effettivamente applicati.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Pagina WebDAV dosya: la fase Browse indica Open, edit, save files dopo la connessione del montaggio." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Pagina WebDAV dosya: la fase Browse indica Open, edit, save files dopo la connessione del montaggio. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Tra i messaggi comuni del server figurano: **API key scope 'read' cannot upload files**, **Upload not allowed**, **Folder creation not allowed**, **API key scope must be 'full' to move/rename**, **Delete not allowed**, **This is a read-only smart view** e **This role is not permitted to use WebDAV**. Un 412 indica una precondizione relativa a uno stato modificato, non un accesso in sola lettura; un 429 è un limite di utilizzo o richieste e richiede di rispettare `Retry-After`.

Ampliare l'ambito della chiave non può aggirare un ruolo restrittivo o un blocco dei contenuti. Preferisci una chiave dedicata con solo le operazioni necessarie al client.

## Risultato previsto

Si identifica la chiave, il ruolo, il percorso, la condizione o il blocco preciso che causa il rifiuto. Dopo una correzione autorizzata, una scrittura di prova riesce in **All** o nell'albero vincolato e appare in File di dosya; altrimenti il montaggio resta intenzionalmente di sola lettura.

## Guide correlate

- [Connettiti con WebDAV](/integrations/webdav)
- [Risolvi gli errori di blocco e permesso WebDAV](/integrations/webdav-lock-permission-errors)
