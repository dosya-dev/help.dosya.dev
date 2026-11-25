---
{
  "articleId": "hc-cloud-import-retry-failed-items",
  "locale": "it",
  "revision": 1,
  "title": "Riprovare solo gli elementi con errori nell’importazione dal cloud",
  "summary": "Recupera i file con errori con una seconda importazione dei soli elementi mancanti: l’app web rilasciata non offre un pulsante per riprovare ogni elemento né un elenco dei problemi.",
  "category": "integrations",
  "articleSlug": "cloud-import-retry-failed-items",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/api/src/lib/cloud-import/transfer.ts, apps/api/src/pages/api/cloud/imports/[id]/index.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/web/src/components/cloud-import/provider-picker-dialog.tsx. Il comportamento in produzione di “Riprovare solo gli elementi con errori nell’importazione dal cloud” non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "riprovare elementi con errori importazione dal cloud",
    "verifica risultato importazione dal cloud",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "20f248d0162706ac947e037ef6e1579867fbb743651d482d564855be0b755a5a"
}
---
Non è disponibile l’azione **Retry failed items**. Il server effettua internamente fino a tre tentativi per gli errori ordinari degli elementi, interrompe subito quelli rifiutati dalle regole in modo deterministico e riporta i conteggi finali nella notifica di completamento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: registra i conteggi precedenti degli elementi con errori e di quelli saltati prima che la notifica scompaia. Risolvi prima le cause legate a spazio, regole, nomi duplicati o accesso al fornitore. Scegli solo le origini con errori o mancanti, mai la cartella originale. Verifica i file recuperati e che gli originali completati non siano stati scelti di nuovo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa inizia con la registrazione dei conteggi precedenti degli elementi con errori e di quelli saltati prima che la notifica scompaia. Termina con la verifica dei file recuperati e del fatto che gli originali completati non siano stati scelti di nuovo. <a class="workflow-map-full" href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Registra i conteggi degli elementi con errori e di quelli saltati nella notifica **Importazione completata** prima che scompaia. Un errore dell’intero processo mostra invece **Impossibile completare l’importazione.** e il testo dell’errore.
2. Correggi prima la causa probabile: libera spazio, consenti l’estensione finale, aumenta il limite di dimensione dei file dello spazio di lavoro, risolvi un conflitto di nomi o ripristina l’accesso al fornitore.
3. Confronta la selezione presso il fornitore con la radice dello spazio di lavoro su dosya e compila un elenco dei soli file mancanti o che sai aver generato un errore.
4. Apri lo stesso account del fornitore cloud e scegli direttamente ogni origine con errore o mancante, senza scegliere di nuovo la cartella originale.
5. Avvia questa nuova importazione e controllane la scheda: è un processo separato, non una continuazione della ricevuta precedente.
6. Dopo la notifica della nuova importazione, apri ogni file recuperato e verifica che gli originali completati non siano stati scelti di nuovo, causando conflitti di nomi.

L’API può restituire fino a 50 righe di problemi per elementi con errori o saltati in un processo, ma l’attuale client web non mostra i dati di quell’indirizzo del servizio. Le risposte 429 del fornitore e le migrazioni dello spazio di lavoro applicano un’attesa al processo senza consumare un tentativo dell’elemento. Altri errori temporanei consumano un tentativo e diventano permanenti al terzo.

## Risultato previsto

Un nuovo processo con una selezione mirata importa i file prima mancanti dopo che la causa è stata risolta. Gli elementi completati in precedenza restano in copia unica perché esclusi dalla nuova selezione.

## Guide correlate

- [Monitorare l’avanzamento dell’importazione](/integrations/import-progress)
- [Verificare la struttura delle cartelle](/integrations/cloud-import-verify-folders)
