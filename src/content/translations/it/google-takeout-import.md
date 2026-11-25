---
{
  "articleId": "hc-google-takeout-import",
  "locale": "it",
  "revision": 1,
  "title": "Importare foto e file da Google Takeout",
  "summary": "Importa file ZIP di Google Takeout in dosya, conserva album, date e luoghi, scegli una destinazione e continua un’importazione interrotta.",
  "category": "integrations",
  "articleSlug": "google-takeout-import",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verifica locale del codice il 2026-11-08 rispetto a apps/web/src/pages/integrations/google-takeout.tsx, apps/web/src/stores/takeout-import.ts, apps/web/src/lib/takeout/plan.ts, apps/web/src/lib/takeout/runner.ts, apps/web/src/lib/takeout/sidecar.ts e apps/web/src/i18n/messages/en.json. Non sono stati provati esportazione Google, caricamento reale, risultato dei metadati o riavvio del browser. I dati di ripresa vengono cancellati al termine, quindi le importazioni successive non sono documentate come deduplicate globalmente.",
  "related": [
    "hc-storage-usage",
    "hc-media-preview"
  ],
  "keywords": [
    "esportazione Google Takeout",
    "importazione Google Photos",
    "importazione ZIP",
    "album di foto",
    "date delle foto",
    "riprendere importazione"
  ],
  "sourceRevision": 1,
  "sourceHash": "700d90827e27a7658d5fec1c24aaf1d63e7ee0cb9309f8e85d0b95615593842d"
}
---
L’importatore Google Takeout legge i file ZIP dal computer e ne carica il contenuto su dosya. Gli album Google Photos diventano cartelle e le foto possono conservare date e luoghi forniti da Google.

## Prepara l’esportazione

1. Apri Google Takeout e scegli Google Photos, Google Drive o entrambi.
2. Scegli **.zip** come formato di esportazione. La pagina di importazione dosya consiglia parti da **50 GB** per ridurre il numero di file.
3. Scarica tutte le parti sul computer. Mantieni intatti i file ZIP, incluse le note che Google aggiunge accanto alle foto.
4. Verifica che lo spazio di lavoro di destinazione abbia [spazio disponibile](/uploading/storage-usage) sufficiente e che tu possa caricarvi file.

Scegli tutte le parti insieme. Una foto e le note su data o luogo possono trovarsi in parti diverse. L’avviso di parti mancanti rileva eventuali vuoti tra le parti numerate, ma non può sapere se manca l’ultima. Confronta i file scelti con l’esportazione completa scaricata.

## Passaggi: scegli i file e avvia

1. Scegli lo spazio di lavoro di destinazione, poi apri **Integrazioni → Google Takeout**.
2. Scegli **Scegli i file** oppure trascina tutti i file ZIP su **Trascina qui i file di Takeout**.
3. Attendi la lettura degli archivi. Controlla **Contenuto** e la stima di spazio **Richiede**. Usa **Aggiungi** per un archivio mancante o **Rimuovi file** accanto a uno errato.
4. Lascia attivo **Usa la data di scatto di ogni foto** per importare date e luoghi disponibili dalle note Google.
5. Lascia attivo **Foto degli album una sola volta** per escludere la copia corrispondente nella cartella dell’anno quando la foto è anche in un album. Disattivalo se vuoi entrambe le copie.
6. Scegli **In: Google Takeout** per indicare una cartella superiore, se necessario. L’importatore crea una cartella **Google Takeout** al suo interno.
7. Scegli **Avvia importazione** e lascia aperta la scheda durante l’importazione.

Le cartelle degli archivi vengono conservate sotto **Google Takeout**, incluse quelle di Drive e i nomi degli album. La deduplicazione riguarda le copie corrispondenti negli album e nelle cartelle annuali **Photos from**. Non garantisce la rimozione di tutti i duplicati nella libreria o tra album diversi.

## Date e luoghi

L’opzione delle date controlla anche l’importazione dei luoghi dalle note Google. Le foto senza note utilizzabili possono comunque essere caricate, ma una nota mancante o danneggiata può rendere indisponibile la data o il luogo originale. I file delle note Google Photos non vengono caricati separatamente.

Dopo l’importazione, [apri un’anteprima multimediale](/files/media-preview-controls) e controlla alcune foto di cui conosci date e luoghi. Il caricamento riuscito di un file da solo non conferma che tutti i metadati siano stati applicati.

## Metti in pausa o continua

Scegli **Pausa** per fermarti dopo che i trasferimenti già in corso sono terminati. Scegli **Riprendi** per riprendere.

Se la scheda si chiude o l’importazione si interrompe, torna nello stesso browser, scegli gli stessi file ZIP e lo stesso spazio di lavoro e cartella superiore. Avvia di nuovo l’importazione per saltare i file registrati come completati durante il tentativo interrotto. Cancellare i dati del browser, usarne un altro o cambiare destinazione può impedire il riutilizzo dell’avanzamento.

Il registro di ripresa viene cancellato al termine dell’importazione. Selezionare di nuovo un’esportazione completata avvia una nuova importazione: controlla la destinazione prima di ripeterla.

## Controlla il risultato

In **Importazione conclusa**, controlla numero di file importati, date applicate e duplicati saltati. Se alcuni file non sono stati importati, scegli **Vedi elenco** per leggerne nomi e motivi. Scegli **Apri cartella** per esaminare i file importati o **Importa altro** per scegliere un’altra esportazione.

Se un archivio risulta danneggiato o incompleto, scarica di nuovo quella parte. Se l’importazione si ferma per spazio, permessi o sessione persa, risolvi il problema indicato prima di scegliere **Riprendi**.

## Risultato previsto

La destinazione Google Takeout contiene i contenuti degli archivi scelti. La schermata finale riporta file importati, date applicate, duplicati saltati ed eventuali errori da esaminare.

## Guide correlate

- [Controllare utilizzo e quota di spazio](/uploading/storage-usage)
- [Usare i comandi di anteprima per immagini, audio e video](/files/media-preview-controls)
