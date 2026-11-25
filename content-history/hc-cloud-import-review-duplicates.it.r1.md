---
{
  "articleId": "hc-cloud-import-review-duplicates",
  "locale": "it",
  "revision": 1,
  "title": "Esaminare i nomi duplicati dopo un’importazione dal cloud",
  "summary": "Controlla gli esiti dei nomi uguali dopo l’importazione, distingui le cartelle unite dai file con errori e conserva le due origini finché non verifichi che i contenuti coincidano.",
  "category": "integrations",
  "articleSlug": "cloud-import-review-duplicates",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/api/src/lib/cloud-import/types.ts, apps/web/src/lib/cloud-import-toasts.ts. Il comportamento in produzione di “Esaminare i nomi duplicati dopo un’importazione dal cloud” non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "esaminare duplicati importazione dal cloud",
    "verifica risultato importazione dal cloud",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "e3ea9d05c4ef86ae5038563da95e92a97dc5e40526218647a0fccb7d567ede9b"
}
---
Esamina i duplicati tenendo presenti le due regole effettive del sistema: le cartelle attive con lo stesso nome nella stessa cartella superiore vengono unite, mentre un file con lo stesso nome nella destinazione blocca quello importato. La notifica di completamento mostra i conteggi, non i nomi dei file in conflitto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: salva il conteggio finale degli errori prima di lasciare il risultato dell’importazione. Confronta gli elementi del fornitore con la cartella unita su dosya. Controlla dimensione, data e contenuto di ogni file di destinazione con lo stesso nome. Rinomina intenzionalmente, importa solo l’origine mancante e verificala." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa inizia con il salvataggio del conteggio finale degli errori prima di lasciare il risultato dell’importazione. Termina con la rinomina intenzionale, l’importazione della sola origine mancante e la sua verifica. <a class="workflow-map-full" href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Salva i conteggi della notifica finale, soprattutto quello degli eventuali errori, prima di lasciare il risultato dell’importazione.
2. Apri la cartella principale importata e individua i punti in cui il nome di una cartella remota coincideva con quello di una cartella già presente su dosya.
3. Confronta l’elenco degli elementi del fornitore con la cartella unita su dosya. Controlla i nomi e apri i contenuti, senza basarti solo sul numero di elementi.
4. Per ogni file previsto ma assente, cerca una riga dosya con lo stesso nome in quella cartella e controlla dimensione, data e contenuto.
5. Conserva sia l’origine presso il fornitore sia il file esistente su dosya finché non decidi se rinominare l’origine, rinominare la destinazione o conservarne solo uno.
6. Dopo aver creato un nome univoco, importa solo l’origine mancante e verifica che la seconda riga si apra prima di eliminare qualsiasi cosa altrove.

Un conflitto tra file causa un errore per l’elemento. Non conferma una sovrascrittura e non viene creata una copia del conflitto. Le cartelle riutilizzate conservano identità e date esistenti. Solo le nuove cartelle importate ricevono le date dell’origine quando il fornitore le mette a disposizione. Dropbox non fornisce date per le cartelle.

## Risultato previsto

Ogni file previsto nell’origine è presente come copia verificata su dosya oppure risulta tra gli errori dovuti a nomi uguali. Nessun file esistente è stato sostituito e gli elementi combinati delle cartelle unite sono stati esaminati con attenzione.

## Guide correlate

- [Monitorare l’avanzamento dell’importazione](/integrations/import-progress)
- [Verificare la struttura delle cartelle](/integrations/cloud-import-verify-folders)
