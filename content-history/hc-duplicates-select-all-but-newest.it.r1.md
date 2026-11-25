---
{
  "articleId": "hc-duplicates-select-all-but-newest",
  "locale": "it",
  "revision": 1,
  "title": "Selezionare tutti i duplicati tranne il più recente",
  "summary": "Usa Tutti tranne il più recente come punto di partenza, controlla la scelta per ordine di creazione in ogni gruppo ed evita di cestinare l’unica copia utile.",
  "category": "files",
  "articleSlug": "duplicates-select-all-but-newest",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato rispetto a apps/web/src/pages/duplicates.tsx e apps/api/src/lib/duplicates/group.ts oltre a apps/api/src/pages/api/files/batch-delete.ts il 2026-10-14. Non è stata eseguita alcuna eliminazione in produzione.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "duplicati tutti tranne il più recente",
    "pulizia file duplicati",
    "aiuto dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d90c573aa30db5502301d602ab4593c8e3edd6bcc76c78f6836f798389789c24"
}
---
**Tutti tranne il più recente** spunta le voci più vecchie nei gruppi di duplicati e lascia deselezionata la prima per ordine di creazione. Facilita la selezione, ma non prova che il file non selezionato sia quello giusto da conservare.

<figure class="help-screenshot"><a href="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi per usare Select all but newest, controllare le caselle risultanti e verificare che la copia più recente desiderata non sia selezionata." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Lo schema mostra il risultato della selezione multipla da controllare prima di confermare lo spostamento nel cestino. <a href="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Come si determina il più recente.** I file di un gruppo sono ordinati per `created_at` decrescente, poi per ID file quando le date coincidono. dosya non confronta importanza della cartella, commenti, condivisioni, chiarezza del nome o preferenze personali nell’assegnare l’indicatore.

## Procedura

1. Apri **Duplicati** e controlla il totale dello spazio di lavoro e i gruppi visibili. La vista mostra al massimo i 100 gruppi con maggiore spazio recuperabile alla volta.
2. Scegli **Tutti tranne il più recente** a livello di pagina oppure lo stesso controllo su un solo gruppo per limitare l’ambito.
3. Esamina ogni riga spuntata. La voce `newest` dovrebbe restare deselezionata e le copie più vecchie essere selezionate. Deseleziona ogni file più vecchio che sia ancora la copia di lavoro di riferimento.
4. Apri le cartelle che contengono i file se nomi o date non chiariscono l’uso lavorativo. La selezione non modifica i file.
5. Leggi il pulsante complessivo **Sposta nel cestino: N** e la quantità recuperabile. Se dosya avvisa **In N gruppi hai selezionato TUTTE le copie: nessuna copia di questi file resterà fuori dal cestino**, fermati e deseleziona almeno una copia da conservare.
6. Continua solo se intendi usare la conferma separata per il cestino. **Pulisci** annulla la selezione corrente delle caselle.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Vista Duplicates con controllo Select all but newest sopra due gruppi e caselle accanto alle copie identiche." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’immagine mostra dove inizia la selezione multipla e quali dettagli dei file restano disponibili per il controllo manuale. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Se confermi la pulizia.** La finestra indica **Vuoi spostare N file nel cestino?** e **Recupererai X. I file verranno spostati nel cestino e potrai ripristinarli da lì.** Le richieste vengono inviate in blocchi da 500. I blocchi precedenti possono restare nel cestino se uno successivo fallisce, quindi verifica il risultato senza presumere che tutta l’operazione sia atomica.

**Recupero.** I file scelti vengono eliminati in modo reversibile e possono essere ripristinati entro il periodo di conservazione del cestino. La cartella precedente aiuta a decidere se un file ripristinato debba tornare nel lavoro attivo.

## Risultato previsto

La scorciatoia lascia deselezionata la copia più recente per ordine di creazione in ogni gruppo interessato e sceglie le corrispondenze più vecchie. Mantieni il controllo finale su ogni casella prima che un file entri nel cestino.

## Guide correlate

- [Esaminare ogni gruppo identico prima della selezione](/files/review-duplicates)
- [Ripristinare copie dopo una pulizia errata](/files/restore-deleted)
