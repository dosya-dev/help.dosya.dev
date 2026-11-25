---
{
  "articleId": "hc-cloud-import-review-picker-selection",
  "locale": "it",
  "revision": 1,
  "title": "Controllare la selezione nel selettore di importazione dal cloud",
  "summary": "Controlla ogni radice selezionata prima dell’invio, tenendo conto delle pagine e delle esportazioni. Una cartella selezionata non mostra necessariamente tutti i suoi elementi.",
  "category": "integrations",
  "articleSlug": "cloud-import-review-picker-selection",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/lib/cloud-import/discover.ts. Il comportamento in produzione di “Controllare la selezione nel selettore di importazione dal cloud” non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "controllare selezione importazione dal cloud",
    "controlli del fornitore per importazione dal cloud",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "de9fb5924b335e604f63d49c7aa3abd53956eb25bd4e766b19a356bdfd985269"
}
---
Il selettore mantiene le radici selezionate mentre navighi nello stesso account, ma non mostra in un elenco preliminare il contenuto di una cartella selezionata. La ricerca ricorsiva inizia solo dopo l’avvio: controlla manualmente il contenuto delle cartelle quando è importante delimitarne l’ambito.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: conferma l’email del fornitore e parti dal percorso di navigazione Home. Carica ogni pagina e annota le righe del fornitore non supportate e quelle convertite. Deseleziona gli elementi scelti per errore e osserva il conteggio aggiornarsi subito. Importa solo quando email, radici e destinazione nella radice dello spazio di lavoro corrispondono." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa inizia con la conferma dell’email del fornitore e il percorso di navigazione Home e termina con l’importazione solo quando email, radici e destinazione nella radice dello spazio di lavoro corrispondono. <a class="workflow-map-full" href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Conferma l’email del fornitore sopra il browser e parti dal percorso di navigazione **Home** per un controllo ordinato.
2. Visita ogni cartella che potresti selezionare, usa **Carica altro** per scorrere tutte le pagine e annota le righe non supportate o le estensioni di esportazione dei file nativi del fornitore.
3. Torna indietro lungo il percorso di navigazione dell’importazione dal cloud e seleziona la radice della cartella desiderata. Questa sola selezione include tutti i suoi elementi discendenti.
4. Deseleziona i file e le cartelle scelti per errore e osserva come cambia subito il conteggio nel piè di pagina del selettore.
5. Confronta il conteggio con la lista delle radici da controllare e verifica che nel piè di pagina compaia **importing into workspace root**.
6. Scegli **Importa** solo quando email di origine, radici selezionate e dicitura della destinazione corrispondono. Altrimenti usa **Annulla** e ricomincia da capo.

Il servizio accetta al massimo 500 radici selezionate in una richiesta e rifiuta una richiesta senza radici mostrando **Select at least one file or folder**. Il limite non riguarda gli elementi discendenti nelle cartelle selezionate. Riaprire la finestra o cambiare account del fornitore azzera sia la navigazione sia la selezione.

## Risultato previsto

Le radici inviate sono esattamente quelle della lista, le conversioni dei file nativi del fornitore sono previste e le cartelle elaborate ricorsivamente non contengono aree inattese che hai saltato durante il controllo. La notifica di avvio indica l’account usato.

## Guide correlate

- [Collegare un account cloud](/integrations/connect-cloud-account)
- [Esplorare i file del fornitore](/integrations/cloud-import-browse-provider)
