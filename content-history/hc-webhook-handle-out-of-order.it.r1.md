---
{
  "articleId": "hc-webhook-handle-out-of-order",
  "locale": "it",
  "revision": 1,
  "title": "Gestire eventi webhook ricevuti fuori ordine",
  "summary": "Usa i campi di occorrenza degli eventi e i numeri di versione dei file per scartare operazioni webhook obsolete; riconcilia lo stato attuale quando manca un campo di ordinamento.",
  "category": "developers",
  "articleSlug": "webhook-handle-out-of-order",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente esaminato localmente il 2026-10-14 rispetto a apps/api/src/lib/webhooks/emit.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/pages/api/upload/[sessionId]/complete.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/share/[token].ts. Il comportamento in produzione per “Gestire eventi webhook ricevuti fuori ordine” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "gestire eventi webhook fuori ordine",
    "affidabilità del ricevitore webhook",
    "guida dosya",
    "API spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "93399af806d441a81603b03a57e2f9c0ff58f63f6fdf4d15c7539ee16f64effa"
}
---
L’ordine di arrivo dei webhook non garantisce l’ordine degli stati. I ritardi dei tentativi e il nuovo invio manuale possono far arrivare un payload precedente dopo un evento più recente; l’ora di creazione della riga di invio registra il tentativo, non la modifica originale.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano il confronto dei dati di occorrenza, il rifiuto di una versione precedente, la riconciliazione di un’eliminazione senza versione e il salvataggio dello stato più recente accettato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano il confronto dei dati di occorrenza, il rifiuto di una versione precedente, la riconciliazione di un’eliminazione senza versione e il salvataggio dello stato più recente accettato. <a class="workflow-map-full" href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Verifica la firma, elimina i duplicati tramite `id` dell’evento al livello principale e interpreta `type`, `created`, `workspace_id` e `data`. Gli ID evento sono valori opachi e non devono essere ordinati.
2. Salva `created` al livello principale come ora di occorrenza Unix in secondi, non come sequenza di ordinamento totale. Eventi distinti possono condividere lo stesso secondo e un nuovo invio mantiene il vecchio payload pur ricevendo una nuova riga di invio.
3. Per `file.uploaded`, associa lo stato a `data.file_id` e confronta l’intero `data.version`. Applica una versione superiore, tratta lo stesso ID evento come duplicato e ignora una versione inferiore arrivata dopo una più recente.
4. Per `share.accessed`, usa `data.accessed_at` per l’occorrenza dell’accesso e conserva ogni ID evento distinto. Due visualizzazioni di un link sono eventi separati anche se gli orari sono vicini.
5. Per `file.deleted`, nota che i payload attuali forniscono `file_id`, `name` e `permanent`, ma nessuna versione della risorsa. Riconcilia lo stato attuale di dosya tramite una lettura API autorizzata separata prima di attivare un’eliminazione irreversibile a valle.
6. Prova ritardando un evento di caricamento precedente, elaborando prima una versione superiore del file e poi rilasciando la vecchia richiesta. Verifica che la versione salvata non torni indietro e che entrambi i tentativi ricevano conferme deliberate.

Il mittente non garantisce un ordine tra eventi o endpoint. Mantieni uno stato monotono per risorsa dove esiste un campo affidabile e riconcilia lo stato attuale dove manca.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per la gestione di eventi webhook fuori ordine: pagina panoramica REST API di dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per la gestione di eventi webhook fuori ordine: pagina panoramica REST API di dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il ricevitore converge sulla versione più recente nota del file, conserva gli accessi distinti alle condivisioni e non deduce l’ordine di eliminazione da ID casuali o orari di invio. I tentativi tardivi non possono riportare indietro lo stato a valle.

**Due eventi hanno lo stesso valore `created`.** Usa il campo specifico della risorsa o riconcilia lo stato attuale; il timestamp dell’involucro ha precisione di un secondo.

**Un’eliminazione non può essere riconciliata.** Isola l’evento per la revisione di un operatore e rispondi secondo la regola di nuovi tentativi del ricevitore, senza indovinare una transizione irreversibile.

## Guide correlate

- [Verificare le firme webhook](/developers/webhook-signatures)
- [Controllare gli invii](/developers/webhook-deliveries)
