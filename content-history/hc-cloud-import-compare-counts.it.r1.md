---
{
  "articleId": "hc-cloud-import-compare-counts",
  "locale": "it",
  "revision": 1,
  "title": "Confrontare i conteggi dell’importazione dal cloud",
  "summary": "Verifica un’importazione dal cloud confrontando il totale rilevato con i conteggi dei file completati, non riusciti e saltati; poi controlla i file nella radice dello spazio di lavoro.",
  "category": "integrations",
  "articleSlug": "cloud-import-compare-counts",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/index.ts e apps/api/src/lib/cloud-import/discover.ts. Non sono state eseguite importazioni in produzione.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "confrontare conteggi importazione dal cloud",
    "totali migrazione archiviazione cloud",
    "file non importati",
    "elementi cloud saltati"
  ],
  "sourceRevision": 5,
  "sourceHash": "0cadde83dad13cb24ba73bd2482a08cafbabcd7ed08357ea7bbc2327bc6a3cd8"
}
---
Il numero accanto a **Elementi selezionati** indica quante radici hai spuntato nel selettore del fornitore, non quanti file arriveranno. Una cartella spuntata può contenere molti elementi al suo interno. dosya esplora prima il contenuto selezionato, poi stabilisce il totale dei file da trasferire.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp" alt="Procedura di verifica dell’importazione dal cloud: radici selezionate, file rilevati, completati, non riusciti ed elementi non supportati saltati." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confronta i totali del trasferimento dopo la scoperta; tieni separati dal totale dei file supportati gli elementi non supportati saltati. <a href="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Comprendi ogni conteggio

- Il conteggio degli elementi selezionati include file e cartelle spuntati e inviati da Google Drive, OneDrive o Dropbox. Una cartella selezionata è una radice anche se contiene migliaia di file. La richiesta accetta al massimo **500** radici selezionate.
- La preparazione mostra un numero crescente di file trovati finora. La barra è volutamente indeterminata perché il totale finale è sconosciuto.
- L’indicazione dei file importati sul totale significa che la scoperta è terminata. `T` comprende selezioni dirette supportate e file supportati scoperti nelle cartelle selezionate.
- I file completati sono quelli consegnati. **Con errori** conta i file supportati non consegnati. Per gli errori di trasferimento ordinari, i tentativi si interrompono dopo il terzo fallimento; un rifiuto dovuto alle regole o una destinazione di copie di sicurezza bloccata può causare un errore immediato.
- Gli elementi non supportati trovati durante l’esplorazione sono riportati separatamente come saltati. Non sono inclusi in `T`.

Per i file supportati vale quindi **completati + non riusciti = totale**. Non aggiungere gli elementi saltati a `total` e non aspettarti che il numero di radici selezionate nel selettore coincida con questi valori.

## Procedura

1. Prima di scegliere **Importa**, registra il conteggio nel piè di pagina e la destinazione nella radice dello spazio di lavoro; annota quali elementi spuntati sono cartelle.
2. Dopo **Importazione avviata**, osserva la scheda attiva. Durante la preparazione attendi la scoperta invece di confrontare il valore variabile con il numero di cartelle del fornitore.
3. Quando la scheda indica i file importati sul totale, registra `T`. La pagina aggiorna i dati dei processi attivi ogni **5 secondi**.
4. Tieni aperta l’app fino a ricevere la notifica finale. **Importazione completata** riporta il numero di file completati e aggiunge i conteggi saltati e non riusciti se almeno uno dei due è diverso da zero.
5. Verifica il calcolo con `T` registrato: `completed + failed` deve essere uguale a `T`; registra `skipped` su una riga separata.
6. Apri **File** nella radice dello spazio di lavoro attivo. Conta un campione rappresentativo dei file consegnati in ogni cartella radice importata e confronta nomi e percorsi con l’account del fornitore.

<figure class="help-screenshot"><a href="/screenshots/import-google-import-result-2026-10-11.webp"><img src="/screenshots/import-google-import-result-2026-10-11.webp" alt="Vista Files di dosya dopo un’importazione da Google Drive, per confrontare gli elementi consegnati con i totali registrati." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa l’albero di destinazione per verificare che la notifica di completamento corrisponda ai file effettivamente consegnati, soprattutto in presenza di errori o elementi saltati. <a href="/screenshots/import-google-import-result-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Se i numeri sembrano incoerenti

I processi conclusi scompaiono dalla scheda di avanzamento attiva. L’interfaccia web attuale non offre un pannello permanente per consultare i conteggi precedenti: annota il totale durante l’esecuzione e la notifica finale. Se hai perso la notifica, esamina la destinazione invece di ricavare un totale dal numero di elementi selezionati.

I documenti nativi del fornitore possono essere importati come .pdf, `.xlsx`, `.docx` o `.pptx`; conta il file esportato in dosya una sola volta, senza aggiungere anche il documento di origine. Un elemento con lo stesso nome di uno già presente nella destinazione non viene sovrascritto senza avviso: viene infine conteggiato in **Con errori**. Gli elementi non supportati indicati come **Impossibile importare.** non possono essere spuntati direttamente, mentre quelli non supportati trovati all’interno di una cartella selezionata contribuiscono al conteggio dei saltati.

L’annullamento interrompe il lavoro rimanente ma non elimina i file già completati. Anche un processo non riuscito può lasciare nella destinazione elementi già importati. Controlla l’albero cloud prima di riprovare: una nuova importazione è un nuovo processo, non una ripetizione atomica del risultato precedente.

## Risultato previsto

Il totale registrato dei file supportati equivale alla somma dei file completati e non riusciti, gli elementi saltati sono documentati separatamente e l’albero di destinazione contiene i file conteggiati come completati. Ogni differenza è riconducibile a un elemento identificato come non riuscito, saltato, esportato o già consegnato, non al numero iniziale di radici selezionate.

## Guide correlate

- [Monitorare l’avanzamento dell’importazione](/integrations/import-progress)
- [Verificare la struttura delle cartelle](/integrations/cloud-import-verify-folders)
