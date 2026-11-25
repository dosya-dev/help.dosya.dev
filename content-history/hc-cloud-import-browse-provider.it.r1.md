---
{
  "articleId": "hc-cloud-import-browse-provider",
  "locale": "it",
  "revision": 1,
  "title": "Esplorare un account cloud collegato prima di importare",
  "summary": "Esplora in sicurezza l’account collegato, interpreta le etichette e la paginazione del selettore e mantieni la selezione tra le cartelle remote prima dell’importazione.",
  "category": "integrations",
  "articleSlug": "cloud-import-browse-provider",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/api/src/pages/api/cloud/browse.ts, apps/api/src/lib/cloud-import/types.ts. Il comportamento in produzione di “Esplorare un account cloud collegato prima di importare” non è stato provato; questa revisione attende la pubblicazione. Nuova verifica circoscritta delle etichette di importazione il 2026-10-22 rispetto a apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx e apps/web/src/components/cloud-import/connected-accounts-card.tsx: le pagine dei fornitori usano etichette specifiche; le righe account usano Import. La data lastReviewed dell’intero articolo resta invariata.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "esplorare fornitore per importazione dal cloud",
    "operazioni di importazione dal cloud",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "c224d19c7a289553024a6f70dc1033ec71c10009b31a661dab929b3f409bb048"
}
---
Il selettore del fornitore permette di esplorare Google Drive, OneDrive o Dropbox in sola lettura. Aprendo una cartella puoi esaminarne il contenuto; spuntandola selezioni l’intero sottoalbero per l’importazione, senza aprire ogni elemento al suo interno.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi per esplorare un account cloud collegato: apri Import files per il fornitore desiderato e controlla il titolo. Verifica l’email e torna a Home dopo un cambio account. Scegli solo righe importabili e annota le etichette di conversione. Confronta il conteggio e verifica che la destinazione sia la radice dello spazio di lavoro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa inizia con l’apertura di Import files per il fornitore desiderato e la verifica del titolo; termina con il confronto del conteggio e la conferma della radice dello spazio di lavoro come destinazione. <a class="workflow-map-full" href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Apri la pagina di integrazione del fornitore, scegli il suo pulsante di importazione specifico e verifica che il titolo della finestra indichi **Importa da Google Drive**, **OneDrive** o **Dropbox**, secondo il caso.
2. Se compare un selettore account, verifica l’email prima di esplorare; cambiare account riporta il percorso a **Home** e cancella la selezione precedente.
3. Scegli il nome di una cartella per aprirla, poi usa il percorso di navigazione per tornare a **Home** senza perdere le selezioni di quell’account.
4. Spunta solo le righe desiderate; lascia disabilitate quelle **Impossibile importare.** e annota l’estensione esatta dei documenti del fornitore indicati come “sarà importato come …”.
5. Scegli **Carica altro** ogni volta che compare: l’elenco corrente mostra solo una pagina del fornitore. Una pagina completa vuota mostra invece **Questa cartella è vuota**.
6. Confronta il conteggio degli elementi selezionati nel piè di pagina con la tua lista, verifica che la destinazione sia la radice dello spazio di lavoro e lascia aperta la finestra fino al termine del controllo.

Se il fornitore restituisce un errore 429, la vista corrente rimane aperta e compaiono i secondi rimanenti prima del nuovo tentativo automatico; attendi il conto alla rovescia invece di ricollegarti. Il messaggio **Impossibile elencare il contenuto della cartella.** offre il comando manuale **Riprova**. **Ricollega questo account per poter importare.** indica che il token salvato del fornitore è stato rifiutato e richiede la procedura separata **Ricollega**.

## Risultato previsto

Il percorso di navigazione indica la cartella remota esaminata, ogni riga spuntata appartiene all’account del fornitore associato all’email scelta, sono caricate tutte le pagine dei risultati e il conteggio nel piè di pagina corrisponde alle radici da importare. Una cartella selezionata conta come una radice, anche se la scoperta successiva ne espande tutti i discendenti.

## Guide correlate

- [Collegare un account cloud](/integrations/connect-cloud-account)
- [Monitorare un’importazione](/integrations/import-progress)
