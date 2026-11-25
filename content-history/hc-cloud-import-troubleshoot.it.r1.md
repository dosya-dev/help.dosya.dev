---
{
  "articleId": "hc-cloud-import-troubleshoot",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere i problemi di un’importazione dal cloud",
  "summary": "Individua il problema con un elemento supportato, la destinazione esatta e la ricevuta del processo. Gestisci poi in sicurezza riconnessione, quota o completamento parziale.",
  "category": "troubleshooting",
  "articleSlug": "cloud-imports",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/pages/api/cloud/imports/[id]/index.ts, apps/api/src/pages/api/cloud/imports/[id]/cancel.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/api/src/lib/cloud-import/sweep.ts. Il comportamento in produzione di “Risolvere i problemi di un’importazione dal cloud” non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-destination",
    "hc-cloud-import-progress",
    "hc-storage-usage"
  ],
  "keywords": [
    "errore importazione dal cloud",
    "errore importazione Google Drive",
    "errore importazione OneDrive",
    "errore importazione Dropbox",
    "importazione parziale",
    "risolvere problemi importazione",
    "risolvere problemi archiviazione cloud",
    "assistenza dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "e325398a238fc93f2916c83952976a3a4b4b8f583d551acba0678995763cb5da"
}
---
Le importazioni dal cloud hanno fasi distinte: esplorazione del fornitore, autorizzazione della destinazione, ricerca e trasferimento. Prova un elemento supportato per capire in quale fase si è verificato l’errore.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la conferma dell’account del fornitore, il controllo della destinazione, il monitoraggio dei conteggi del processo attivo e un nuovo tentativo con una selezione di origine limitata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa un’importazione controllata, i suoi conteggi durante l’attività e la notifica finale per individuare errori di account, destinazione, quota o trasferimento. <a class="workflow-map-full" href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Apri l’importazione da Google Drive, OneDrive o Dropbox e conferma l’email collegata. Usa **Collega un account** per **Nessun account collegato.** oppure **Ricollega** solo quando il selettore indica che l’account va ricollegato.
2. In **Home**, scegli un normale file supportato. Le righe contrassegnate **Impossibile importare.** sono disabilitate; un documento nativo del fornitore può invece riportare **will import as `.ext`**. Se il fornitore limita le richieste durante l’esplorazione, il selettore mostra il conto alla rovescia e riprova automaticamente.
3. Prima di **Importa**, leggi il piè di pagina `<count> selected - importing into <destination>`. La destinazione si sceglie fuori dal browser del fornitore e richiede l’appartenenza allo spazio di lavoro e `upload_files`.
4. Avvia la prova. Rispetta **Select at least one file or folder** e il limite di 500 radici selezionate. Se non viene creato un processo, conserva **Impossibile avviare l’importazione.** e il messaggio esatto dell’API.
5. Segui la scheda attiva, aggiornata ogni cinque secondi, da **Preparing import** a **Importing X of Y files**. Quando raggiunge uno stato finale, la scheda scompare: **Importazione completata** riporta i conteggi degli elementi completati, saltati e con errori; **Impossibile completare l’importazione.** mostra l’errore del processo; **Importazione annullata** indica il fornitore o l’account di origine. Se il fornitore non comunica un intervallo valido, il conto alla rovescia per la limitazione delle richieste nel selettore usa 30 secondi.
6. Verifica i file completati su dosya prima di rimuovere gli originali presso il fornitore. Se la notifica di completamento riporta elementi con errori o saltati, crea una nuova selezione limitata usando il tuo elenco di origine. L’interfaccia web non mostra i loro nomi dalla risposta dei dettagli del processo.

<figure class="help-screenshot"><a href="/screenshots/import-google-picker-selected-2026-10-11.webp"><img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="Selettore Google Drive con una selezione controllata e la destinazione dosya indicata nel piè di pagina." width="1429" height="799" loading="lazy" decoding="async" /></a><figcaption>Il piè di pagina conferma sia il numero di elementi selezionati sia la destinazione prima della creazione del processo di importazione. <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il file di prova raggiunge la destinazione indicata oppure il processo mostra un risultato specifico relativo a riconnessione, tipo non supportato, appartenenza, **No upload permission**, **Destination folder not found**, quota o trasferimento.

Le importazioni trasferiscono blocchi da 10 MiB, limitano ogni flusso bufferizzato a 32 MiB e consentono tre tentativi per voce. Il limite di richieste del fornitore non consuma un tentativo. Anche i processi completati possono indicare elementi con errori o saltati.

L’annullamento salta il lavoro in attesa o in elaborazione e interrompe lo stato multipart attivo, ma i file già completati rimangono. Un processo in stato finale rifiuta l’annullamento con **Job is already `<status>`**. L’annullamento non elimina i file importati.

## Guide correlate

- [Collegare un account cloud](/integrations/connect-cloud-account)
- [Scegliere una destinazione per l’importazione](/integrations/import-destination)
- [Monitorare e verificare un’importazione](/integrations/import-progress)
- [Capire l’uso dello spazio di archiviazione](/uploading/storage-usage)
