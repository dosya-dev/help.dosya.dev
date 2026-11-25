---
{
  "articleId": "hc-webhook-delete-endpoint",
  "locale": "it",
  "revision": 1,
  "title": "Eliminare una destinazione webhook inutilizzata",
  "summary": "Esporta le prove degli invii necessarie, elimina la destinazione webhook scelta e scopri che la cronologia e i tentativi in attesa vengono rimossi definitivamente.",
  "category": "developers",
  "articleSlug": "webhook-delete-endpoint",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente esaminato localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/webhooks/index.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/api/src/pages/api/internal/webhooks/retry.ts, apps/api/src/lib/webhooks/guard.ts, apps/api/src/lib/notifications/integrations.ts. Il comportamento in produzione per “Eliminare una destinazione webhook inutilizzata” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "eliminare endpoint webhook",
    "gestione destinazione webhook",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "1e03ee7cbed1a2f8c4efa498a5174f6bd60a14e948a490f0c5e2b8a2c6a16bc5"
}
---
Eliminare una destinazione webhook rimuove la cronologia degli invii e i tentativi in attesa, oltre a fermare i nuovi eventi. Esporta prima le prove necessarie: dosya non offre un’operazione di ripristino.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" alt="Quattro pannelli mostrano l’apertura dell’endpoint esatto, l’esportazione delle prove necessarie, l’avviso irreversibile Delete webhook e la conferma della rimozione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano l’apertura dell’endpoint esatto, l’esportazione delle prove necessarie, l’avviso irreversibile Delete webhook e la conferma della rimozione. <a class="workflow-map-full" href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Accedi in modo interattivo, scegli lo spazio di lavoro e apri **Integrazioni → Webhook**. Il ruolo nello spazio deve includere `manage_settings`; una richiesta API con chiave limitata richiede **Accesso completo**.
2. Individua l’endpoint tramite URL HTTPS completo, descrizione, indicatori degli eventi sottoscritti e stato **Attiva** o **Disattivata**. Non basarti sulla posizione: gli endpoint sono elencati dal più recente.
3. Apri **Invii** e annota gli ID evento, stati di risposta, numeri di tentativi o prove degli errori richiesti dal tuo processo di controllo. L’eliminazione rimuove tutte le righe di invio dell’endpoint.
4. Scegli **Elimina** sulla scheda dell’endpoint. In **Elimina il webhook**, verifica l’URL e leggi `This can’t be undone and its delivery history will be lost.`
5. Scegli il pulsante distruttivo **Elimina**. L’API elimina insieme le righe di invio e il record dell’endpoint, impedendo la creazione di eventi futuri e la selezione di nuovi tentativi. Non può annullare un tentativo già selezionato o avviato da un worker: il ricevitore potrebbe osservare un’ultima richiesta già in corso.
6. Verifica **Webhook eliminato**, ricarica la pagina e genera un evento controllato tra quelli sottoscritti solo se è sicuro. Non dovrebbe apparire una nuova riga per l’endpoint eliminato. Tieni conto dell’eventuale ultima richiesta in corso e ricorda che lo stesso URL del ricevitore può ancora ricevere richieste da un altro endpoint attivo.

Eliminare un endpoint inutilizzato può liberare uno dei limiti: 16 endpoint per spazio di lavoro e tre in totale per un utente gratuito tra tutti gli spazi di lavoro. Gli altri amministratori dello spazio ricevono una notifica nell’app.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per eliminare una destinazione webhook inutilizzata: pagina panoramica REST API di dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per eliminare una destinazione webhook inutilizzata: pagina panoramica REST API di dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La scheda dell’endpoint e la cronologia degli invii salvata scompaiono. dosya non crea nuove righe per quell’endpoint né seleziona più i suoi tentativi, anche se un tentativo già in corso può ancora raggiungere il ricevitore una volta.

**Impossibile eliminare** indica che l’endpoint potrebbe ancora esistere. Ricarica prima di riprovare, affinché una risposta tardiva non porti ad agire sulla riga sbagliata.

**Il controllo non è disponibile.** Verifica lo spazio di lavoro scelto e chiedi un ruolo con `manage_settings`; proprietario e amministratore non sono gli unici ruoli validi, perché anche un ruolo personalizzato può avere quel permesso.

## Guide correlate

- [Creare un webhook](/developers/webhook-create)
- [Controllare gli invii](/developers/webhook-deliveries)
