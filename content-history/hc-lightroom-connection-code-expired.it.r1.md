---
{
  "articleId": "hc-lightroom-connection-code-expired",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere un codice di connessione Lightroom scaduto",
  "summary": "Sostituisci una richiesta di approvazione Lightroom scaduta con un nuovo codice valido dieci minuti, approvalo una volta e verifica la nuova connessione allo spazio di lavoro.",
  "category": "integrations",
  "articleSlug": "lightroom-connection-code-expired",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/api/src/lib/lightroom/connect.ts, apps/api/src/pages/api/lightroom/connect/poll.ts, apps/web/src/pages/connect/lightroom.tsx il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "codice connessione Lightroom scaduto",
    "problemi connessione e pubblicazione Lightroom",
    "assistenza dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "2a1d888e83da4c5690a8d44eab3a99736dd346805f908f6cbd30ff8dc4d3e128"
}
---
Ogni richiesta di connessione Lightroom scade dopo 600 secondi. Una richiesta scaduta, rifiutata o già consumata non è più utilizzabile: il plugin non può estenderla e il browser invita a ricominciare.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" alt="Schema Lightroom in quattro passaggi: chiudi la richiesta scaduta; il vecchio codice non è più utilizzabile. Confronta il nuovo codice nel browser e ignora la precedente scheda di approvazione. Attendi Connected to dosya senza riusare una richiesta consumata. Esegui Check connection dopo l’approvazione e conferma la nuova credenziale dello spazio di lavoro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Chiudi la richiesta scaduta; il vecchio codice non è più utilizzabile” e termina con “Esegui Check connection dopo l’approvazione e conferma la nuova credenziale dello spazio di lavoro”. <a class="workflow-map-full" href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Chiudi la finestra di avanzamento non riuscita dopo che Lightroom segnala `The connection request expired. Start again.` Una vecchia scheda del browser può invece indicare **This request has expired**.
2. Torna a **File > Plug-in Manager > dosya.dev** e scegli **Connect...** per creare un token di richiesta diverso e un codice di otto caratteri.
3. Attendi la nuova scheda del browser e conferma che il codice corrisponda alla nuova finestra Lightroom. Non approvare la scheda precedente anche se è ancora aperta.
4. Scegli il valore desiderato di **Pubblica gallerie nello spazio di lavoro** e poi **Consenti** prima della fine del nuovo intervallo di 10 minuti.
5. Lascia che Lightroom continui a verificare fino a **Connected to dosya**. `This connection request was already used. Start again.` significa che un’altra verifica ha già consumato la richiesta.
6. Esegui **Check connection** e conferma utente e spazio di lavoro. Se l’approvazione fallisce per il limite di chiavi API, revoca una chiave inutilizzata in **Impostazioni → Chiavi API**, poi crea un’altra richiesta.

**Altri messaggi definitivi.** `The connection was declined in the browser.` segue **Nega**. `Canceled.` indica che la finestra di avanzamento Lightroom è stata annullata. Nessuno di questi esiti salva una chiave utilizzabile.

**Errori temporanei.** Un errore di rete o del server durante la verifica non scarta subito la richiesta; le verifiche continuano fino alla scadenza. Fare clic ripetutamente su **Connect...** crea più richieste attive e rende più facile approvare il codice sbagliato.

## Risultato previsto

Solo la nuova richiesta viene approvata e consumata, Lightroom salva la chiave emessa e **Check connection** indica lo spazio di lavoro scelto senza errore di scadenza.

## Guide correlate

- [Collegare Lightroom](/integrations/lightroom-connect-catalog)
- [Pubblicare una galleria Lightroom](/integrations/lightroom-publish-gallery)
