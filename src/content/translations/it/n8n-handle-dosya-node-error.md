---
{
  "articleId": "hc-n8n-handle-dosya-node-error",
  "locale": "it",
  "revision": 1,
  "title": "Gestire un errore del nodo dosya in n8n",
  "summary": "Interpreta il messaggio del nodo dosya, i tentativi limitati, l'output di Continue On Fail e i rifiuti legati al piano o ai permessi prima di rieseguire un elemento del flusso.",
  "category": "integrations",
  "articleSlug": "n8n-handle-dosya-node-error",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/transport.test.mts e apps/n8n/test/actions.test.mts. Il comportamento in produzione per “Gestire un errore del nodo dosya in n8n” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "n8n gestire errore nodo dosya",
    "dettagli operazioni flusso n8n",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "c0139bd98e7b3981c7480891bd78f91304a97d46b1d63c20519460333e78abd8"
}
---
Leggi il messaggio di errore e la descrizione del nodo prima di rieseguire un elemento. Il livello di trasporto conserva, quando possibile, il rifiuto leggibile di dosya, aggiunge un suggerimento per risolvere il problema e limita i tentativi automatici alle richieste che è sicuro ripetere.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: annotare l'errore del nodo, risolvere un rifiuto 403, seguire Retry-After e decidere se è sicuro rieseguire l'elemento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: annotare l'errore del nodo, risolvere un rifiuto 403, seguire Retry-After e decidere se è sicuro rieseguire l'elemento. <a class="workflow-map-full" href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri l'esecuzione non riuscita e annota il nome del nodo, l'indice dell'elemento, il codice HTTP, il messaggio, la descrizione e l'ora di esecuzione. Oscura la chiave API e gli URL pubblici prima di condividere i dati diagnostici.
2. Per **dosya.dev did not accept the API key** (`401`), sostituisci la chiave digitata male, scaduta o revocata. Rieseguire con la stessa credenziale non la ripristina.
3. Per `403`, intervieni in base al rifiuto specifico: per le scritture serve Full access; l’ancoraggio a una cartella non può usare REST; i permessi di appartenenza e il vincolo allo spazio di lavoro continuano ad applicarsi.
4. Per `404`, verifica l'ID associato e se l'elemento è stato spostato nel cestino o nascosto alla chiave. Per `413`, confronta il file con i limiti per singolo file del piano, dello spazio di lavoro e della chiave.
5. Per `429`, segui il Retry-After mostrato. Il nodo effettua al massimo tre tentativi e attende solo se l'attesa è pari o inferiore a 30 secondi; attese più lunghe vengono segnalate per un nodo Wait o un'esecuzione successiva.
6. Decidi se rieseguire. Le letture e la creazione di cartelle idempotenti e le richieste di caricamento con una chiave di idempotenza possono essere ritentate in caso di errori di trasporto temporanei e 502/503/504; la creazione di link di condivisione no.

Con **Continue On Fail**, ogni input non riuscito diventa un elemento nel formato `{ "error": "…" }` con l'indice dell'input associato e gli input successivi continuano. Senza questa opzione, il nodo genera un errore e si ferma. Un elemento precedente riuscito non viene annullato se uno successivo non riesce.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Riferimento per “Gestire un errore del nodo dosya in n8n”: pagina panoramica dell'integrazione n8n di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Gestire un errore del nodo dosya in n8n”: pagina panoramica dell'integrazione n8n di dosya. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L'esecuzione corretta si completa oppure produce intenzionalmente un elemento di errore per ogni input non riuscito. I tentativi restano limitati, le attese lunghe del server vengono rispettate e le azioni non idempotenti già eventualmente completate vengono controllate prima di una nuova richiesta.

**Could not reach dosya.dev** su un passaggio non idempotente avverte che l'operazione potrebbe essere già stata eseguita. I messaggi di spazio che iniziano con **You’ve used …** richiedono di liberare spazio nel piano o passare a un piano superiore; per il limite di spazio dello spazio di lavoro serve che l'amministratore aumenti tale limite.

## Guide correlate

- [Collegare dosya a n8n](/integrations/n8n-connect)
- [Creare un flusso n8n](/integrations/n8n-workflow)
