---
{
  "articleId": "hc-cloud-import-verify-hierarchy",
  "locale": "it",
  "revision": 1,
  "title": "Verificare la gerarchia delle cartelle importate",
  "summary": "Verifica che radici e sottocartelle importate conservino la gerarchia del fornitore, tenendo conto degli elementi rinominati, uniti, esportati, saltati o con errori.",
  "category": "integrations",
  "articleSlug": "cloud-import-verify-hierarchy",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts e apps/web/src/components/file-detail-panel.tsx. Non è stato usato alcun account del fornitore in produzione.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "verificare gerarchia importazione dal cloud",
    "conservare struttura cartelle cloud",
    "importare cartelle Google Drive",
    "migrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "f42b96f17f2ba06b20f71f8c9e33110a8bd25285189fc0cfd13b7912c1aa8269"
}
---
Quando scegli una cartella del fornitore, dosya la importa come radice effettiva nella destinazione ed esplora gli elementi al suo interno. Non serve espandere ogni livello del fornitore prima di selezionare la cartella. Un file selezionato separatamente finisce invece direttamente nella destinazione.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp" alt="Verifica della gerarchia confrontando due radici selezionate del fornitore e le relative sottocartelle con la struttura risultante in Files su dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Segui ogni radice selezionata attraverso almeno un ramo profondo e distingui le sottocartelle conservate dalle modifiche intenzionali a nomi o formati. <a href="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Prepara un piccolo elenco dell’origine con il nome di ogni radice selezionata, un percorso annidato rappresentativo e il nome di un file terminale. Se possibile, includi due radici con una sottocartella dallo stesso nome: questo dimostra che i rami rimangono separati dalle rispettive cartelle superiori.

Attendi **Importazione completata** oppure annota gli eventuali totali **Errore** e **skipped**. Se annulli o chiudi dopo un avanzamento parziale, i file già consegnati non vengono rimossi, quindi un processo completato solo in parte non dimostra l’intera gerarchia.

## Procedura

1. Apri **File** nello spazio di lavoro attivo all’avvio dell’importazione. Le attuali finestre di integrazione del fornitore inviano i contenuti alla radice di quello spazio.
2. Trova ogni cartella selezionata del fornitore al livello principale su dosya. Una cartella attiva con lo stesso nome può essere riutilizzata: conferma il ramo importato tramite i suoi elementi discendenti. Un file selezionato direttamente dovrebbe trovarsi accanto a quelle radici, nella radice dello spazio di lavoro.
3. Apri ogni radice importata e segui, livello per livello, il percorso rappresentativo nel tuo elenco. Confronta la cartella superiore a ogni passaggio invece di cercare solo il nome del file terminale.
4. Per due radici con una sottocartella come `2026`, verifica che ciascuna rimanga sotto la propria cartella superiore importata. Il sistema associa le cartelle per identità del fornitore e cartella superiore locale: i rami paralleli non dovrebbero confluire in un’unica cartella condivisa tra radici.
5. Apri il pannello dei dettagli di un file consegnato se non sai da dove proviene. **Sorgente** e **Account** identificano il fornitore e l’account collegato usati per l’importazione.
6. Confronta gli elementi mancanti dell’importazione dal cloud con i conteggi **Errore** e **skipped** della notifica di completamento prima di avviare un altro processo.

<figure class="help-screenshot"><a href="/screenshots/import-google-import-result-2026-10-11.webp"><img src="/screenshots/import-google-import-result-2026-10-11.webp" alt="Cartelle Google Drive importate mostrate in Files su dosya per controllare i percorsi padre-figlio e alcuni file terminali rappresentativi." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La destinazione dosya dovrebbe contenere ogni radice di cartella selezionata con i percorsi degli elementi trovati al suo interno. <a href="/screenshots/import-google-import-result-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Differenze previste

dosya normalizza i nomi delle cartelle importate prima di crearle. Barre e barre inverse diventano trattini; punti, trattini e spazi iniziali vengono rimossi; un risultato vuoto diventa `Untitled`; i nomi delle cartelle sono limitati a **255 caratteri**. Confronta i nomi secondo queste regole invece di considerare ogni normalizzazione una perdita di dati.

Se esiste già una cartella attiva con lo stesso nome nella stessa cartella superiore, il sistema la riutilizza. Il nuovo contenuto può quindi unirsi a una cartella di destinazione preesistente. Non è una nuova cartella con un’istantanea: esamina il contenuto esistente prima di importare in uno spazio di lavoro già popolato.

I documenti nativi del fornitore vengono esportati nel formato mostrato accanto alla voce nel selettore, per esempio PDF o formati Microsoft Office. Gli elementi discendenti non supportati vengono saltati. Se nella cartella di destinazione esiste già un file con lo stesso nome, il sistema non lo sovrascrive. Dopo i tentativi falliti, il file compare nel conteggio degli errori.

## Risoluzione dei problemi

- Una radice manca ma alcuni elementi sono nella radice dello spazio di lavoro: verifica se hai scelto singoli file invece della cartella stessa.
- Un ramo si interrompe: controlla i conteggi finali degli elementi saltati e con errori, poi verifica se l’elemento del fornitore non era supportato o se esisteva già un file con lo stesso nome nella destinazione.
- Il contenuto compare in una cartella precedente con lo stesso nome: il sistema cerca e riutilizza intenzionalmente una cartella attiva corrispondente nella stessa cartella superiore.
- Una cartella di origine è cambiata dopo la selezione: il processo esplora lo stato del fornitore mentre è in corso. Usa l’elenco registrato ed esegui una nuova importazione controllata per le modifiche successive.

## Risultato previsto

Ogni cartella selezionata corrisponde alla sua radice su dosya, che può essere una cartella attiva riutilizzata. Gli elementi discendenti supportati conservano le relazioni padre-figlio e ogni eccezione si spiega con normalizzazione, riutilizzo, conversione, elementi saltati o errori.

## Guide correlate

- [Monitorare l’avanzamento dell’importazione](/integrations/import-progress)
- [Verificare la struttura delle cartelle](/integrations/cloud-import-verify-folders)
