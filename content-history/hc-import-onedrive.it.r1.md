---
{
  "articleId": "hc-import-onedrive",
  "locale": "it",
  "revision": 1,
  "title": "Importare file e cartelle da OneDrive",
  "summary": "Collega un account Microsoft, scegli file o cartelle OneDrive e controlla le copie importate nello spazio di lavoro dosya selezionato.",
  "category": "integrations",
  "articleSlug": "onedrive",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificati in produzione il 2026-10-11 con un account Microsoft personale già collegato: navigazione della radice, Retry riuscito dopo un errore temporaneo di elenco, gestione di Personal Vault non supportato, invio di un file, trasferimento PPTX da 29 KB nella radice dello spazio scelto e riga completata in Files con origine Import. Verificati nel codice consenso alla connessione, annullamento e disconnessione. La schermata OAuth del fornitore e un account aziendale o scolastico non sono stati riprovati. Gli screenshot di produzione sostituiscono identificativi e nomi sorgente per privacy. Aspetto e testo ripetuto verificati rispetto alle istruzioni e al soggetto dello screenshot; migrazione: apps/help/scripts/rewrite-task-copy.mjs. Nessuna modifica al comportamento o alle immagini.",
  "related": [
    "hc-upload-files",
    "hc-api-key"
  ],
  "keywords": [
    "importare OneDrive",
    "account Microsoft",
    "importazione cloud",
    "migrazione cloud",
    "file Office",
    "blocco appunti OneNote",
    "account personale",
    "account aziendale",
    "account scolastico",
    "spazio di lavoro"
  ],
  "sourceRevision": 2,
  "sourceHash": "98385ace667d61eed11c7c0d3d64683ab22fe2d4fb61a4b82c8b6c603a353593"
}
---
Apri **Integrazioni → OneDrive** nell’app web, scegli **Collega OneDrive**, poi usa **Importa da OneDrive** per scegliere file o cartelle. Le importazioni da questa pagina arrivano al livello principale dello spazio di lavoro selezionato. Controlla le copie completate in **File** prima di considerare conclusa la migrazione.

## Prima di iniziare

- Accedi all’[app dosya](https://app.dosya.dev) e scegli lo spazio di lavoro che riceverà l’importazione.
- Tieni a disposizione l’account Microsoft con gli elementi OneDrive. La connessione è prevista per account personali e aziendali o scolastici; le regole di accesso o sulle app dell’organizzazione possono influire sul completamento.
- Il tuo ruolo deve consentire il caricamento. Anche spazio disponibile e regole su tipo e dimensione dei file si applicano alle importazioni.
- Inizia con una piccola cartella o pochi file sacrificabili con nomi non ancora presenti nella destinazione.
- Questo flusso aggiunge normali file dello spazio di lavoro. Non li inserisce nel Vault e non richiede una chiave API dosya.

## Passaggi: collega OneDrive

1. **Apri la configurazione.** Scegli **Integrazioni** nella barra laterale, poi **OneDrive**, oppure apri la [configurazione OneDrive](https://app.dosya.dev/integrations/onedrive).
2. **Controlla lo spazio di lavoro.** Verifica quello selezionato prima di importare. La pagina non offre un selettore della cartella di destinazione.
3. **Scegli Collega OneDrive.** Prosegui nelle schermate Microsoft con l’account personale, aziendale o scolastico previsto. Esamina la richiesta del fornitore e completa il collegamento se corrisponde alla tua intenzione.
4. **Controlla Account collegati al ritorno.** Dovrebbero apparire email e data di collegamento. Il collegamento riuscito ti riporta qui, ma non avvia da solo un’importazione.
5. **Collega un altro account se necessario.** Ripeti **Collega OneDrive**. Ogni account Microsoft appare separatamente.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-setup-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-setup-2026-10-11.webp" alt="Pagina di configurazione OneDrive nell’app web dosya con Connect OneDrive, Connected accounts e Import from OneDrive." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Usa <strong>Connect OneDrive</strong> per collegare un account Microsoft, poi <strong>Import from OneDrive</strong> per scegliere cosa copiare. La schermata mostra la configurazione dosya. <a href="/screenshots/import-onedrive-setup-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Passaggi: scegli e importa

1. **Apri il selettore.** Scegli **Importa da OneDrive** oppure **Importa** accanto a un account collegato per partire da quello.
2. **Scegli l’account sorgente quando richiesto.** Se sono collegati più account Microsoft, il selettore ne mostra le email. Cambiare account cancella la selezione corrente.
3. **Naviga da Home.** Scegli il nome di una cartella per aprirla. Usa i pulsanti del percorso per tornare a una cartella superiore e **Carica altro** quando è disponibile un’altra pagina di elementi.
4. **Scegli file o cartelle con le caselle.** Selezionare una cartella sceglie tutto il sottoalbero, inclusa la cartella stessa. Le selezioni restano mentre navighi altrove. Gli elementi **Impossibile importare.** hanno caselle disattivate.
5. **Controlla la destinazione nel piè di pagina.** Mostra il numero selezionato e **importing into workspace root**: è il livello principale dello spazio scelto, non l’ultima cartella dosya aperta.
6. **Scegli Importa.** Il selettore si chiude dopo l’avvio e **Importazione avviata** identifica l’account sorgente. Usare **Annulla** prima dell’avvio abbandona la selezione senza creare un’operazione.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-picker-selected-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-picker-selected-2026-10-11.webp" alt="Selettore di importazione OneDrive con un file PowerPoint scelto e destinazione nella radice dello spazio di lavoro." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Scegli gli elementi da copiare, controlla la radice dello spazio di lavoro come destinazione, poi scegli <strong>Import</strong>. La riga disattivata mostra un elemento OneDrive non supportato. I nomi sorgente sono stati sostituiti in questa schermata di produzione. <a href="/screenshots/import-onedrive-picker-selected-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Passaggi: verifica il risultato

1. **Controlla l’avanzamento.** La pagina mostra le importazioni OneDrive attive; **File** mostra quelle cloud attive di tutti i fornitori. I conteggi possono crescere durante la preparazione dell’albero. L’avanzamento può mostrare numero di file, byte e, con abbastanza campioni, velocità e tempo restante stimato.
2. **Torna quando serve.** Un’importazione cloud avviata procede in background e può continuare dopo la chiusura della scheda. Riapri la configurazione OneDrive o File per controllarne lo stato.
3. **Controlla il messaggio finale.** **Importazione completata** può includere conteggi di errori o elementi saltati. Esaminali prima di presumere che tutti siano riusciti.
4. **Apri File nello spazio di destinazione.** Controlla livello principale, cartelle scelte e struttura interna. Apri alcune copie per verificare il risultato, incluso un file Office se selezionato.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-import-result-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-import-result-2026-10-11.webp" alt="Pagina Files di dosya con importazione di prova PowerPoint da OneDrive completata, dimensione e origine Import." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>La copia PowerPoint di prova completata appare in <strong>Files</strong> con dimensione e origine <strong>Import</strong>. Il nome sorgente è stato sostituito in questa schermata di produzione. <a href="/screenshots/import-onedrive-import-result-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Risultato previsto

I file scelti appaiono al livello principale dello spazio di lavoro. Le cartelle scelte appaiono lì con la loro struttura interna. Gli originali restano in OneDrive. Le copie importate non seguono automaticamente le modifiche successive in OneDrive.

I normali file Word, Excel e PowerPoint conservano il formato esistente. L’importazione non ricrea le impostazioni di condivisione, la cronologia delle versioni o il flusso collaborativo Microsoft. Conserva gli originali finché non hai verificato il risultato.

## Limitazioni

Il selettore attuale naviga nel OneDrive dell’account collegato. Non offre un selettore per siti SharePoint, librerie Teams o unità condivise. Non presumere che ogni elemento visibile altrove in Microsoft 365 appaia qui.

I blocchi appunti OneNote e altri elementi di tipo pacchetto non sono supportati. Anche quelli senza un tipo file o cartella scaricabile riconosciuto sono contrassegnati **Impossibile importare.**. Un elemento non supportato dentro una cartella scelta può essere saltato anche se la cartella era selezionabile. Per il materiale non importabile, se disponibile esporta o scarica un file adatto tramite Microsoft, poi [caricalo su dosya](/uploading/files-and-folders).

Le cartelle riutilizzano una cartella di destinazione attiva omonima già esistente. Due cartelle sorgente con lo stesso nome nella stessa destinazione possono quindi unirsi in una sola. Un file omonimo di uno già presente può non riuscire; l’importatore non offre sovrascrittura o rinomina automatica. Controlla le copie esistenti prima di inviare di nuovo la stessa selezione.

Puoi scegliere fino a **500 file o cartelle** in un invio. Una cartella scelta può contenere più elementi: il limite conta gli elementi iniziali, non ogni file interno. Spazio, regole dei file dello spazio di lavoro, restrizioni Microsoft e limitazioni temporanee possono impedire singoli trasferimenti.

## Annulla, riprova o scollega

Usa **Annulla** sulla scheda di avanzamento di un’importazione attiva per fermarla. I file completati e le cartelle create restano in dosya. L’annullamento non rimuove quelle copie.

Una limitazione temporanea attende e riprova automaticamente. Il selettore mostra un avviso di nuovo tentativo per un elenco limitato e **Riprova** per un normale errore di elenco. Gli elementi in trasferimento riprovano automaticamente errori temporanei ordinari fino a tre tentativi. Un’operazione non riuscita o annullata non ha pulsanti manuali **Riprendi** o **Riprova** qui. Correggi la causa, controlla i file completati e avvia una nuova selezione per quelli mancanti.

Usa **Scollega** accanto all’account su questa pagina o in **Profilo → Integrazioni** per rimuovere la connessione salvata. Annulla prima un’importazione attiva. La disconnessione rimuove quella connessione e la cronologia delle importazioni; i file completati restano. I permessi dell’app in Microsoft si gestiscono separatamente: questo pulsante non conferma la revoca del consenso Microsoft.

## Risoluzione dei problemi

**Il selettore indica Nessun account collegato.** Scegli **Collega un account**, completa il collegamento Microsoft e controlla Account collegati prima di riprovare.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-connect-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-connect-2026-10-11.webp" alt="Finestra Import from OneDrive con No account connected yet e pulsante Connect an account." width="384" height="258" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>No account connected yet</strong> indica che il selettore richiede una connessione OneDrive prima di offrire una scelta. Usa <strong>Connect an account</strong>. La schermata non mostra l’accesso Microsoft né un trasferimento completato. <a href="/screenshots/import-onedrive-connect-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

**Accesso o connessione Microsoft rifiutati.** Verifica di aver scelto l’account previsto. Un’organizzazione aziendale o scolastica può avere proprie regole sulle app; chiedi all’amministratore informazioni sull’errore Microsoft mostrato. Un tentativo scaduto richiede un nuovo **Collega OneDrive**. Per errori persistenti di configurazione, invia ora e messaggio all’[assistenza privata](https://app.dosya.dev/support).

**L’account va ricollegato.** Usa **Ricollega** quando il selettore lo offre. Un’operazione già fallita per connessione scaduta non riprende automaticamente dopo il ricollegamento. Controlla i file completati prima di iniziare un’altra selezione.

**Importa non è disponibile o non parte.** Scegli almeno un elemento supportato e uno spazio di lavoro. Controlla il permesso di caricamento e che l’account sia ancora collegato. Un errore di avvio lascia aperto il selettore con un messaggio, conservando la selezione.

**Manca un blocco appunti OneNote o una libreria condivisa.** Controlla i limiti sopra. Selezionare ripetutamente la cartella superiore non rende importabile un elemento non supportato. Per un file ordinario mancante, verifica account, cartella sorgente ed eventuali restrizioni Microsoft sul download.

**Il risultato è incompleto.** Controlla conteggi di errori ed elementi saltati, spazio e regole dello spazio di lavoro. Nomi già presenti ed elementi sorgente indisponibili possono impedire un trasferimento. Controlla i file già presenti prima di avviare un’altra operazione.

## Domande frequenti

### Posso usare un account Microsoft personale?

La connessione è prevista per account personali e aziendali o scolastici. Collegati con l’account contenente i file OneDrive e controllane l’email in Account collegati.

### I file Office richiedono conversione?

I normali file Word, Excel e PowerPoint vengono importati nel formato esistente. I blocchi appunti OneNote sono un tipo di pacchetto separato e non supportato.

### Posso uscire dalla scheda o riprendere un’operazione annullata?

Un’importazione avviata può continuare dopo la chiusura della scheda. L’annullamento è diverso: ferma l’operazione e non esiste un comando Riprendi. Controlla le copie completate e avvia una nuova selezione per gli elementi mancanti quando opportuno.

### Posso scegliere una cartella di destinazione o conservare la condivisione Microsoft?

Questa pagina importa nella radice dello spazio di lavoro scelto e non offre un selettore della cartella di destinazione. Crea copie dei file senza ricreare le impostazioni di condivisione Microsoft. Organizza o condividi separatamente le copie completate in dosya.

## Guide correlate

- [Caricare file e cartelle](/uploading/files-and-folders), per file scaricati o esportati separatamente.
- [Gestire le chiavi API](/developers/api-key), per integrazioni separate con protocolli o strumenti; l’importatore OneDrive integrato non ne richiede una.
