---
{
  "articleId": "hc-lightroom-review-connections",
  "locale": "it",
  "revision": 1,
  "title": "Controllare i cataloghi Lightroom collegati",
  "summary": "Controlla ogni collegamento a un catalogo Lightroom per computer, tempo dalla connessione e ultimo utilizzo; identifica le voci obsolete prima di revocare la chiave corrispondente.",
  "category": "integrations",
  "articleSlug": "lightroom-review-connections",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/me/api-keys/index.ts e apps/api/src/lib/lightroom/connect.ts. La tabella dell’intero account non è stata aperta in produzione.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "lightroom controllare collegamenti",
    "configurazione Lightroom Classic",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d1e765aee5ed6e5d02514c59d39f5a6823dea1c30831ea15c851731e84b4cd8c"
}
---
La pagina web **Integrazioni → Lightroom Classic** elenca le credenziali dei cataloghi create dalla procedura di collegamento del plugin. La tabella riguarda tutto l’account: cambiare lo spazio di lavoro attivo modifica la tabella delle gallerie sottostante, non le righe dei collegamenti Lightroom mostrate.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: individua un computer Lightroom, leggi tempo dalla connessione e ultimo utilizzo, poi annota la riga esatta del catalogo obsoleto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: individua un computer Lightroom, leggi tempo dalla connessione e ultimo utilizzo, poi annota la riga esatta del catalogo obsoleto. <a class="workflow-map-full" href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Accedi all’account dosya usato per l’approvazione Lightroom e apri **Integrazioni → Lightroom Classic**.
2. In **I tuoi collegamenti Lightroom**, confronta ogni nome **Computer** con un’installazione Lightroom Classic che controlli ancora. Il nome mostrato proviene dall’etichetta della chiave dopo `Lightroom Classic:`.
3. Leggi il tempo trascorso dalla connessione sotto il nome del computer, distinguendo la creazione della chiave dall’uso del catalogo. È il momento di creazione della chiave API, non la data del file del catalogo.
4. Confronta **Ultimo utilizzo** con l’attività di pubblicazione recente. **Mai** indica che per quel collegamento non è ancora registrato alcun uso autenticato.
5. Se la tabella mostra **Ancora nessun catalogo collegato. Segui i passaggi qui sotto per collegarne uno.**, verifica di aver aperto l’account dosya corretto prima di avviare un altro collegamento.
6. Annota la riga esatta del computer obsoleto prima di usare il suo menu delle azioni; più collegamenti ai cataloghi possono avere nomi simili e la revoca è immediata.

Un nuovo collegamento Lightroom richiede l’appartenenza non limitata a una cartella di uno spazio di lavoro con `upload_files`, `create_share_links` e `create_folders`. L’approvazione crea anche una chiave API ed è quindi soggetta al limite di chiavi API dell’account.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Riferimento per controllare i cataloghi Lightroom collegati: scheda dell’integrazione Lightroom Classic con illustrazione di un diaframma fotografico." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per controllare i cataloghi Lightroom collegati: scheda dell’integrazione Lightroom Classic con illustrazione di un diaframma fotografico. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Ogni installazione Lightroom attiva ha una riga del computer riconoscibile con tempi plausibili di connessione e ultimo utilizzo. Le righe sconosciute, duplicate o obsolete sono identificate per una revoca consapevole, senza confonderle con le gallerie dello spazio di lavoro attivo.

**Impossibile caricare i collegamenti. Riprova.** indica che la richiesta dell’elenco delle chiavi non è riuscita; non dimostra che tutti i cataloghi siano disconnessi. Ricarica dopo aver effettuato l’accesso e conserva i nomi delle righe prima di modificare qualcosa.

## Guide correlate

- [Creare e gestire chiavi API](/developers/api-key)
- [Scegliere un’app dosya](/account/choose-app)
