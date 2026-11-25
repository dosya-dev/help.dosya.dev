---
{
  "articleId": "hc-preview-csv-table",
  "locale": "it",
  "revision": 1,
  "title": "Visualizza l’anteprima di un CSV come tabella",
  "summary": "Visualizza in tabella i dati separati da virgole, punti e virgola o tabulazioni, scopri i limiti di 2 MB e 300 righe per l’anteprima e scarica il file originale completo.",
  "category": "files",
  "articleSlug": "preview-csv-table",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/lib/csv-table.ts, apps/web/src/lib/helpers.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "anteprima tabella csv",
    "anteprime documenti e dati",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "14fd6f2ea23cc13e2643b771c6d1d5ebc9cfb8ef2f9eea1f35126116aae75b46"
}
---
Il visualizzatore web riconosce i file `.csv` e `.tsv` prima di trattarli come testo generico e mostra una tabella quando riconosce righe separate da virgole, punti e virgola o tabulazioni. La prima riga analizzata viene usata come intestazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" alt="Flusso di anteprima CSV: apri un file CSV o TSV, controlla le prime e le ultime righe analizzate, scarica il file se raggiungi il limite di 2 MB o di righe e verifica i totali in un foglio di calcolo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso di anteprima CSV: apri un file CSV o TSV, controlla le prime e le ultime righe analizzate, scarica il file se raggiungi il limite di 2 MB o di righe e verifica i totali in un foglio di calcolo. <a class="workflow-map-full" href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il recupero dei dati per l’anteprima del testo si ferma a 2 MB. La tabella mostra al massimo 300 righe di dati; le righe successive sono segnalate come **+ _N_ more rows - download the file for all of it**. Le celle restano su una riga e possono apparire abbreviate nelle colonne strette, senza modificare i byte del file scaricato.

## Passaggi

1. Apri il file `.csv` o `.tsv` nel visualizzatore web Files.
2. Attendi che compaia la tabella e confronta l’intestazione in grassetto con la prima riga nel formato originale.
3. Nell’anteprima CSV controlla alcune righe iniziali e finali, in particolare virgole o punti e virgola tra virgolette, tabulazioni, interruzioni di riga e celle vuote.
4. Leggi il numero di righe sopra la tabella e l’avviso sotto la tabella quando ci sono più di 300 righe di dati.
5. Scegli **Scarica** quando il file supera 2 MB, l’analisi restituisce testo anziché una tabella o l’anteprima segnala righe non mostrate.
6. Usa **Scarica** per aprire il CSV in un programma per fogli di calcolo e verificare il numero totale di righe e colonne prima dell’analisi.

Il parser supporta campi tra virgolette e dati separati da virgole, punti e virgola o tabulazioni. Esamina la prima riga e, a parità, preferisce la tabulazione, poi il punto e virgola e infine la virgola. Un documento da cui non si può ricavare una tabella utile viene mostrato come testo normale. Il troncamento dell’anteprima cambia solo ciò che viene mostrato; non riscrive né elimina righe dal cloud.

## Risultato previsto

Un file CSV o TSV adatto mostra in tabella un’intestazione e fino a 300 righe di dati. Quando l’anteprima non può mostrare l’intero file, l’interfaccia segnala la presenza di altre righe e il file originale scaricato resta completo.

## Guide correlate

- [Visualizza l’anteprima dei file](/files/preview-files)
- [Esamina un archivio](/files/archive-preview)
