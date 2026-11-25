---
{
  "articleId": "hc-lightroom-connection-browser-not-open",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere il mancato avvio della pagina di collegamento Lightroom",
  "summary": "Se Lightroom non apre il browser per l’approvazione, ricostruisci l’URL ufficiale con il codice, completa l’approvazione e lascia aperta la finestra di attesa.",
  "category": "integrations",
  "articleSlug": "lightroom-connection-browser-not-open",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaHttp.lua, apps/api/src/lib/lightroom/connect.ts, apps/web/src/pages/connect/lightroom.tsx il 2026-10-14. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "lightroom browser collegamento non si apre",
    "problemi di connessione e pubblicazione Lightroom",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "96c1700a94fcbed6450973fe3cd5ccc67410a57633f5a3f6363029773ba5e5ca"
}
---
Lightroom chiede al sistema operativo di aprire l’URL di approvazione, ma se l’avvio non riesce il plugin non mostra l’URL né offre un pulsante per copiarlo. La finestra mostra però il codice utente, così puoi ricostruire il percorso ufficiale senza annullare la richiesta attiva.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi per la pagina di collegamento Lightroom che non si apre: lascia aperta la finestra e copia a mano il codice XXXX-XXXX. Accedi alla pagina ufficiale mantenendo il codice nell’URL. Torna alla finestra di attesa e aspetta la conferma di connessione a dosya. Dopo dieci minuti sostituisci la richiesta scaduta senza riusare il vecchio codice." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Lascia aperta la finestra di collegamento e copia a mano il codice XXXX-XXXX” e termina con “Sostituisci una richiesta scaduta dopo dieci minuti, senza riusare il vecchio codice”. <a class="workflow-map-full" href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Lascia aperta la finestra **Connect to dosya** e copia a mano il codice `XXXX-XXXX` mostrato. L’annullamento interrompe il controllo locale, anche se la richiesta può restare in attesa sul server.
2. Apri tu un browser aggiornato e inserisci `https://app.dosya.dev/connect/lightroom?code=XXXX-XXXX`, sostituendo il segnaposto con il codice esatto di Lightroom.
3. Accedi con una normale sessione del proprietario dell’account. Se la pagina indica che la richiesta è incompleta, controlla il valore `code=` nella query e mantieni il trattino oppure inserisci gli stessi otto caratteri.
4. Confronta il codice grande nel browser con quello di Lightroom, scegli lo spazio di lavoro richiesto e usa **Consenti** solo se il nome del dispositivo corrisponde al tuo computer con Lightroom Classic.
5. Torna a Lightroom lasciando aperta la finestra di avanzamento. Il controllo avviene ogni 3 secondi e, ricevuta la chiave monouso, dovrebbe apparire **Connected to dosya**.
6. Se la richiesta raggiunge 10 minuti, avvia una nuova procedura **Connect...**; un URL scaduto non può essere riattivato e il suo codice non va riutilizzato.

**Perché il browser può restare chiuso.** Il plugin delega direttamente a `LrHttp.openUrlInBrowser` di Lightroom. Non c’è né un browser interno al plugin né un callback verso Lightroom, quindi i problemi del browser predefinito o del gestore URL del sistema operativo sono esterni al servizio di approvazione.

**Non condividere l’URL.** La pagina avverte che chiunque riceva il link dovrebbe scegliere **Nega**. Confrontare il codice su entrambe le schermate lega l’azione locale intenzionale all’approvazione nel browser.

## Risultato previsto

La pagina di approvazione aperta manualmente accetta il codice ancora valido, Lightroom riceve l’approvazione prima della scadenza e la sezione dell’account mostra lo spazio di lavoro scelto.

## Guide correlate

- [Collegare Lightroom](/integrations/lightroom-connect-catalog)
- [Pubblicare una galleria Lightroom](/integrations/lightroom-publish-gallery)
