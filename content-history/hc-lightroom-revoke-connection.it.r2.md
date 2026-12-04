---
{
  "articleId": "hc-lightroom-revoke-connection",
  "locale": "it",
  "revision": 2,
  "title": "Revocare il collegamento a un catalogo Lightroom",
  "summary": "Revoca la chiave di un catalogo Lightroom, verifica che il computer venga subito disconnesso e scopri perché le gallerie già pubblicate restano online.",
  "category": "integrations",
  "articleSlug": "lightroom-revoke-connection",
  "status": "published",
  "lastReviewed": "2026-12-03",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/pages/api/lightroom/connection.ts e apps/api/src/lib/lightroom/connect.ts. Il comportamento in produzione per “Revoke a Lightroom catalog connection” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "lightroom revocare collegamento",
    "configurazione Lightroom Classic",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "1c713ec390378722bf50a4eaa7a188ff2c9c5fb976375519621bf347e31d1b97"
}
---
Revocare un collegamento Lightroom elimina la chiave API creata per quel computer. Disconnette il catalogo subito dopo l’invalidazione della cache, ma non revoca i link delle gallerie né rimuove i file già pubblicati.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: individua la riga del catalogo Lightroom, scegli la revoca, leggi l’avviso e verifica la conferma di revoca del collegamento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: individua la riga del catalogo Lightroom, scegli la revoca, leggi l’avviso e verifica la conferma di revoca del collegamento. <a class="workflow-map-full" href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri **Integrazioni → Lightroom Classic** nell’account dosya che ha approvato il catalogo.
2. In **I tuoi collegamenti Lightroom**, confronta i valori **Computer**, **Collegato** e **Ultimo utilizzo** con l’installazione che deve smettere di pubblicare.
3. Apri il menu delle azioni di quella riga e scegli **Revoca**.
4. Leggi **Vuoi revocare il collegamento con _computer_?** e il relativo avviso: **Lightroom Classic su quel computer verrà disconnesso e non potrà più pubblicare. Le gallerie già pubblicate restano online.**
5. Scegli una sola volta il pulsante di revoca **Revoca** e attendi **Collegamento revocato — Quel catalogo è disconnesso da dosya.** La riga dovrebbe sparire senza ricaricare la pagina.
6. Sul computer interessato, aggiorna lo stato senza effettuare operazioni rischiose. Se il catalogo deve tornare a pubblicare, collegalo di nuovo con l’approvazione nel browser. La chiave revocata non può essere ripristinata.

Questa azione rimuove una chiave API, non il catalogo Lightroom, la raccolta, la galleria, l’URL di condivisione o le foto salvate. Un nuovo collegamento crea una credenziale e richiede comunque i permessi dello spazio di lavoro per caricamenti, cartelle e link di condivisione.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Riferimento per revocare un collegamento a un catalogo Lightroom: scheda dell’integrazione Lightroom Classic con illustrazione di un diaframma fotografico." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per revocare un collegamento a un catalogo Lightroom: scheda dell’integrazione Lightroom Classic con illustrazione di un diaframma fotografico. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

La riga del collegamento scelto scompare e quell’installazione Lightroom non può più autenticarsi. Le gallerie già pubblicate restano raggiungibili secondo le rispettive impostazioni di scadenza, password e revoca del link.

**Revoca non riuscita.** La riga resta al suo posto e viene mostrato il messaggio del server. Non presumere che l’accesso sia terminato finché non appare la notifica di successo o la chiave non è più presente in **Profilo → Chiavi API**.

## Guide correlate

- [Creare e gestire chiavi API](/developers/api-key)
- [Scegliere un’app dosya](/account/choose-app)
