---
{
  "articleId": "hc-mobile-document-scanner",
  "locale": "it",
  "revision": 1,
  "title": "Scansionare documenti in PDF dal telefono",
  "summary": "Scansiona una o più pagine cartacee in un PDF nell’app mobile, scegli la cartella di destinazione e controlla il caricamento o la disponibilità dello scanner.",
  "category": "uploading",
  "articleSlug": "mobile-document-scanner",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-11-08 con apps/mobile/src/orbit/OrbitSheet.tsx, apps/mobile/src/orbit/uploadTargetStore.ts, apps/mobile/src/upload/pickers.ts, apps/mobile/src/upload/startFromPicker.ts, apps/mobile/modules/dosya-document-scanner/index.ts, apps/mobile/modules/dosya-document-scanner/ios/DosyaDocumentScannerModule.swift, apps/mobile/modules/dosya-document-scanner/android/src/main/java/dev/dosya/docscanner/DosyaDocumentScannerModule.kt, apps/mobile/src/i18n/messages/en.json. Non è stata eseguita una prova su dispositivo fisico. Acquisizione con fotocamera, comandi delle pagine dello scanner e caricamento completo del PDF attendono ancora tale prova.",
  "related": [
    "hc-upload-files",
    "hc-mobile-offline-files"
  ],
  "keywords": [
    "scansionare documento",
    "scanner PDF mobile",
    "scansione più pagine",
    "cartella destinazione scansione"
  ],
  "sourceRevision": 1,
  "sourceHash": "34a445ae329493764e756d3622adf760e25718eb8a2420bacb2e87cebf5836f8"
}
---
**Scansiona documento** usa lo scanner del telefono per trasformare pagine cartacee in un unico PDF, poi lo carica nella cartella scelta dello spazio di lavoro. Per completare il caricamento servono il permesso di aggiungere file alla cartella e una connessione Internet.

## Passaggi: scansione e caricamento

1. In **File**, apri lo spazio di lavoro e la cartella in cui vuoi salvare il PDF. Resta nella radice dello spazio se vuoi salvarlo lì.
2. Tocca il pulsante rotondo delle azioni nella barra inferiore. Mostra **+** quando non è attivo alcun trasferimento o riproduzione.
3. Controlla l’intestazione **Aggiungi a**. Indica la cartella o lo spazio di destinazione. Se la destinazione è sbagliata, chiudi il pannello, raggiungi la cartella desiderata e riaprilo.
4. Scegli **Scansiona documento**.
5. Acquisisci la prima pagina con lo scanner del telefono. Controlla i bordi e ripeti la scansione se necessario. Usa i comandi dello scanner per aggiungere altre pagine prima di terminare. I comandi sono diversi su iPhone e Android.
6. Termina e salva la scansione nello scanner. dosya crea un unico PDF con tutte le pagine, con un nome come **Scan 2026-11-08 14.22.05.pdf**, e avvia il caricamento.
7. Tocca di nuovo il pulsante rotondo per controllare l’avanzamento. Al termine del caricamento, trova il PDF nella cartella di destinazione e aprilo per controllare le pagine.

La destinazione viene scelta prima che si apra lo scanner. Se annulli la scansione senza salvarla, non viene avviato alcun caricamento.

## Se lo scanner o il PDF non è disponibile

**Scansiona documento non è nel menu.** Verifica di poter aggiungere file nello spazio di lavoro corrente. L’opzione richiede anche un telefono supportato: Android richiede Google Play services; iPhone richiede il supporto per la fotocamera documenti di sistema. L’opzione è nascosta quando lo scanner non è disponibile.

**Lo scanner non si apre su Android.** Il primo utilizzo può richiedere una connessione Internet per scaricare i componenti dello scanner. Controlla la connessione e che Google Play services sia aggiornato, poi riprova. Se l’app mostra **Impossibile aprire il selettore.**, torna alla cartella e riprova.

**Il PDF non è apparso.** Controlla l’elenco dei trasferimenti e gli eventuali errori. Dopo aver risolto l’errore, tocca **Riprova** accanto al caricamento non riuscito. Le regole dello spazio possono impedire il caricamento di PDF o di file che superano la dimensione consentita; serve anche spazio sufficiente. Controlla la destinazione in **Aggiungi a** se eri in un’altra cartella prima della scansione.

Salvare la scansione avvia il caricamento, ma non conferma che il PDF abbia raggiunto l’account. Apri il PDF caricato dalla sua cartella prima di gettare l’originale cartaceo.

## Risultato previsto

Un PDF compare nella cartella indicata in **Aggiungi a**. Aprilo e verifica che tutte le pagine scansionate siano presenti, leggibili e nell’ordine desiderato.

## Guide correlate

- [Caricare file e cartelle](/uploading/files-and-folders)
- [Tenere file e cartelle offline sul telefono](/files/mobile-offline-files)
