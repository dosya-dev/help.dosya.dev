---
{
  "articleId": "hc-mobile-preview-csv",
  "locale": "it",
  "revision": 1,
  "title": "Visualizzare dati CSV su mobile",
  "summary": "Leggi file CSV o TSV su mobile entro il limite di anteprima di 200 KiB, scopri come viene rilevato il delimitatore e come funziona il limite di 300 righe, e verifica tutti i dati in sicurezza.",
  "category": "files",
  "articleSlug": "mobile-preview-csv",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/CsvStage.tsx, apps/mobile/src/viewer/csvTable.ts, apps/mobile/src/viewer/stages/TextStage.tsx. Il comportamento in produzione non è stato testato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "anteprima CSV mobile",
    "anteprime documenti mobile",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "fa3db83b41319682226bc7a9f6534f70098fbb60315b5c58ce0ca23b4c80d204"
}
---
I file CSV e TSV usano la tabella integrata solo se la dimensione dichiarata è al massimo di 200 × 1024 byte e il contenuto ha almeno due righe e due colonne.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" alt="Flusso di anteprima CSV: verifica della dimensione, rilevamento del delimitatore, numero di righe e colonne, scorrimento in due direzioni, limite di 300 righe e verifica esterna." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso di anteprima CSV: verifica che il file sia idoneo, leggi il numero di righe e colonne, scorri in entrambe le direzioni, controlla i messaggi di troncamento o visualizzazione alternativa e verifica i dati esternamente. <a class="workflow-map-full" href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

dosya rileva virgola, punto e virgola o tabulazione fuori dalle virgolette nella prima riga. Supporta campi tra virgolette, virgolette raddoppiate come escape, delimitatori e ritorni a capo nei campi tra virgolette.

## Passaggi

1. Apri il CSV o TSV e verifica il nome, la dimensione, l’indicatore di blocco e l’intestazione della tabella.
2. Leggi il riepilogo **_N_ righe × _M_ colonne**; il conteggio delle righe esclude l’intestazione.
3. Scorri in orizzontale per le colonne successive e in verticale tra le righe di dati visualizzate.
4. Confronta l’intestazione e alcuni valori riconoscibili con la fonte che ha prodotto il file.
5. Se compare **+ _N_ righe in più. Salva il file per vedere tutto.**, considera la vista integrata un campione.
6. Se consentito, salva il file e aprilo in un’app per fogli di calcolo prima di prendere decisioni che richiedono tutte le righe o il contenuto completo di una cella lunga.

### Limiti di visualizzazione

La tabella visualizza al massimo 300 righe di dati dopo l’intestazione. Indica comunque il numero totale di righe analizzate e quante sono state omesse. La larghezza delle colonne è stimata dall’intestazione e dalle prime 20 righe visualizzate, tra 72 e 208 pixel; ogni cella mostra una sola riga.

Un file senza un delimitatore rilevabile, con un solo record o una sola colonna viene mostrato come testo con righe numerate. Un indicatore dell’ordine dei byte di Excel all’inizio del file viene rimosso prima dell’analisi.

I file oltre 200 KiB non vengono letti in JavaScript. Se il download è consentito, l’azione principale diventa **Salva sul telefono**. Un CSV troppo grande in sola visualizzazione non può essere esportato: ottieni il file dal proprietario con un accesso diverso.

## Risultato previsto

I dati strutturati idonei appaiono in una tabella scorribile in entrambe le direzioni con il numero effettivo di righe e colonne. I dati con struttura insufficiente passano alla vista testo; per le righe oltre le prime 300 o il contenuto tagliato delle celle lunghe occorre il file originale.

## Guide correlate

- [Sfogliare i file su mobile](/files/mobile-browse-files)
- [Scaricare su mobile](/files/mobile-download-file)
