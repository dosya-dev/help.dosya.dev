---
{
  "articleId": "hc-cloud-import-verify-folders",
  "locale": "it",
  "revision": 1,
  "title": "Verificare la struttura delle cartelle importate",
  "summary": "Confronta la gerarchia importata con l’origine in più punti, considerando cartelle unite, oggetti saltati, conversioni e conteggi finali del processo.",
  "category": "integrations",
  "articleSlug": "cloud-import-verify-folders",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/web/src/lib/cloud-import-toasts.ts. Il comportamento in produzione di “Verificare la struttura delle cartelle importate” non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "verificare cartelle importazione dal cloud",
    "operazioni di importazione dal cloud",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "a44337d0388b0d5c83d9b5bc8e2cdfac91da0be9c535ab52232af919d1b406ce"
}
---
Verifica la struttura delle cartelle dopo la notifica finale, non durante la ricerca: i totali crescono mentre viene esplorata la struttura del fornitore. Usa più punti di controllo a diverse profondità invece di affidarti a un solo conteggio al livello principale.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: annota i punti di controllo nelle cartelle di origine alla radice, a metà percorso e nel ramo più profondo. Salva i totali finali degli elementi completati, saltati e con errori. Confronta tutti e tre i punti su dosya con i nomi e le conversioni dell’origine. Apri un file in ciascun punto e verifica il contenuto trasferito." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa inizia annotando i punti di controllo nelle cartelle di origine alla radice, a metà percorso e nel ramo più profondo e termina aprendo un file in ciascun punto per verificare il contenuto trasferito. <a class="workflow-map-full" href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Annota le radici selezionate nell’origine e il numero di elementi diretti alla radice, in una cartella intermedia e nel ramo significativo più profondo.
2. Attendi **Importazione completata** o un’altra notifica finale e salva i conteggi degli elementi completati, saltati e con errori.
3. Apri la radice dello spazio di lavoro attivo su dosya e associa ogni cartella remota selezionata alla cartella principale creata o riutilizzata.
4. Segui i tre punti di controllo nelle cartelle importate. Confronta nomi, elementi saltati perché non supportati ed estensioni di esportazione dei documenti nativi.
5. Apri almeno un file per ogni punto e verificane il contenuto. Il solo nome visibile non dimostra l’integrità del trasferimento.
6. Per i file mancanti dall’importazione, verifica se ci sono conflitti di nomi o regole dello spazio di lavoro prima di scollegare il fornitore cloud o eliminarne l’origine.

Una cartella selezionata viene associata prima della ricerca dei suoi elementi discendenti. Le cartelle attive con lo stesso nome nella stessa cartella superiore vengono riutilizzate. Le date dell’origine del fornitore vengono salvate se disponibili, ma le cartelle Dropbox non le forniscono e le radici selezionate direttamente non trasmettono date. Le schede finali non restano nella cronologia dell’interfaccia web.

## Risultato previsto

Ogni percorso di origine esaminato porta alla cartella desiderata su dosya, i file supportati si aprono e le differenze sono riconducibili a conversioni, elementi saltati, conflitti, annullamento o regole. Il fornitore resta collegato finché il confronto non è completo.

## Guide correlate

- [Collegare un account cloud](/integrations/connect-cloud-account)
- [Monitorare un’importazione](/integrations/import-progress)
