---
{
  "articleId": "hc-cloud-import-confirm-destination",
  "locale": "it",
  "revision": 1,
  "title": "Scegli la destinazione dell’importazione dal cloud",
  "summary": "Conferma spazio di lavoro attivo e destinazione nella sua radice prima di importare, poi verifica in sicurezza ogni radice selezionata in File di dosya.",
  "category": "integrations",
  "articleSlug": "cloud-import-confirm-destination",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx e apps/api/src/pages/api/cloud/imports/index.ts. Le destinazioni in produzione non sono state modificate.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "destinazione importazione dal cloud",
    "importare nella radice dello spazio di lavoro",
    "cartella di migrazione archiviazione cloud",
    "spazio di lavoro attivo dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "7f3093c51253549a8ded6260ef4db74443e0882e3685c1156d540cb0553956d9"
}
---
Le pagine di integrazione pubblicate per Google Drive, OneDrive e Dropbox importano nella **radice dello spazio di lavoro dosya attivo**. Il selettore del fornitore non consente attualmente di scegliere una cartella di destinazione dosya. Il percorso di navigazione serve a esplorare l’account del fornitore, non a scegliere una cartella dosya.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp" alt="Controllo destinazione: spazio di lavoro dosya attivo, selezioni del fornitore e piè di pagina che conferma l’importazione nella radice." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Scegli la destinazione cambiando lo spazio di lavoro attivo prima di aprire il selettore del fornitore, poi leggi nel piè di pagina che la destinazione è la radice. <a href="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Devi essere membro della destinazione e il tuo ruolo deve consentire il caricamento di file. La richiesta di avvio restituisce **Not a member of this workspace** se non sei membro e **No upload permission** se il ruolo non può aggiungere file.

Sistema o rinomina le cartelle attive nella destinazione che si unirebbero involontariamente alle cartelle radice selezionate nel fornitore. L’importazione riutilizza una cartella con lo stesso nome nella stessa cartella superiore. Non crea uno snapshot di migrazione isolato per ogni processo.

## Procedura

1. Usa il selettore degli spazi di lavoro dosya per scegliere la destinazione prima di aprire l’integrazione.
2. Apri **Integrazioni**, scegli Google Drive, OneDrive o Dropbox e scegli **Importa** per l’account collegato desiderato.
3. Esplora la gerarchia del fornitore cloud. Se sono collegati più account, verifica l’email nel selettore account prima di spuntare elementi.
4. Scegli i file e le cartelle radice necessari. Una cartella spuntata include l’intero sottoalbero, anche se non è espansa nella finestra.
5. Leggi il piè di pagina prima dell’invio. Deve indicare il numero N di elementi selezionati e l’importazione nella radice dello spazio di lavoro. `N` è il numero di radici spuntate, non il numero finale di file.
6. Scegli **Importa**. Il pulsante diventa **Avvio…** durante l’invio della richiesta, poi dosya mostra **Importazione avviata** con **Da account@example.com** quando l’account è noto.
7. Dopo **Importazione completata**, torna a **File** ed esamina la radice dello spazio di lavoro. I file selezionati direttamente sono lì; ogni cartella spuntata corrisponde a una radice con nome, anche se può essere riusata una cartella attiva esistente con lo stesso nome.

<figure class="help-screenshot"><a href="/screenshots/import-google-picker-selected-2026-10-11.webp"><img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="Selettore Google Drive con elementi di origine spuntati e piè di pagina che indica la radice dello spazio di lavoro dosya come destinazione." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il percorso del fornitore identifica l’origine; il piè di pagina del selettore indica la destinazione dosya corrente. <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Se ti serve una sottocartella come destinazione

Non dedurre un percorso dosya dal percorso di navigazione del fornitore. La pagina di integrazione fornisce `workspace root` come destinazione e in questa procedura non è disponibile un selettore di sottocartelle. Importa un insieme controllato nello spazio di lavoro corretto, verifica il completamento, poi sposta i file e le cartelle radice importati in **File** usando i normali permessi di spostamento.

All’avvio, il processo registra lo spazio di lavoro e la destinazione. Cambiare poi lo spazio visibile non modifica la destinazione dell’importazione in corso. Torna allo spazio scelto inizialmente per monitorarla e verificarla.

## Risoluzione dei problemi

- Se **Impossibile avviare l’importazione.** è seguito da **No upload permission**, occorre cambiare ruolo; ricollegare il fornitore non cambia i permessi dosya.
- **Destination folder not found** si applica a chi invia un ID cartella tramite l’API di importazione. Le pagine di integrazione attuali non inviano un ID cartella e usano la radice.
- **Ricollega questo account per poter importare.** indica che l’autorizzazione del fornitore non è più valida. Scegli **Ricollega**, completa la procedura del fornitore e riapri il selettore.
- Un avviso di limitazione indica un nuovo tentativo automatico tra N secondi. Attendi il conto alla rovescia invece di creare processi duplicati.

Spostare i contenuti dopo l’importazione comporta una modifica separata nel cloud. Verifica l’albero spostato prima di eliminare materiale duplicato all’origine o a destinazione; l’importazione legge il fornitore e non ne rimuove i dati.

## Risultato previsto

L’account del fornitore scelto importa nella radice dello spazio di lavoro attivo al momento dell’invio. File di dosya mostra i file selezionati direttamente nella radice e ogni cartella scelta nella propria cartella radice, riutilizzando quando possibile una cartella radice esistente con lo stesso nome.

## Guide correlate

- [Collegare un account cloud](/integrations/connect-cloud-account)
- [Esplorare i file del fornitore](/integrations/cloud-import-browse-provider)
