---
{
  "articleId": "hc-download-files",
  "locale": "it",
  "revision": 1,
  "title": "Scaricare uno o più file",
  "summary": "Scarica direttamente un file cloud oppure seleziona file e cartelle per ricevere uno o più archivi ZIP in streaming, nel rispetto dei limiti di dimensione e numero di elementi.",
  "category": "uploading",
  "articleSlug": "download-files",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente esaminato localmente il 2026-10-14 rispetto a apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/web/src/pages/files.download.test.tsx, apps/api/src/pages/api/files/[id]/download.ts, apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-stream.ts e apps/api/src/lib/download-guard.ts. Verificate le etichette esatte Download e Download ZIP, la visibilità download_files, il download diretto dei file e degli archivi in streaming, i blocchi da 300 ID, il limite client di 20 download e i limiti server di 10.000 elementi e 5 GiB per archivio. Screenshot esistenti esaminati rispetto ai controlli attuali; nessuna risorsa visiva modificata.",
  "related": [
    "hc-navigate-web-app",
    "hc-slow-transfer",
    "hc-storage-usage",
    "hc-large-upload"
  ],
  "keywords": [
    "scaricare file",
    "scaricare più file",
    "scaricare ZIP",
    "download cartella",
    "download browser",
    "download multiplo",
    "permesso download"
  ],
  "sourceRevision": 3,
  "sourceHash": "6cd3ea0d3affb5f1c89ffdc4c9cbb26941357bc6a0eded31c0829c73627046cc"
}
---
Apri **File** nello spazio di lavoro desiderato. Un singolo file viene scaricato direttamente con il nome attuale. Una cartella o una selezione multipla produce uno o più archivi ZIP in streaming; una selezione molto grande può essere suddivisa in più ZIP.

## Prima di iniziare

- Scegli lo spazio di lavoro che contiene i file. La ricerca in File, le cartelle e la selezione riguardano lo spazio attivo.
- Verifica che il ruolo includa la capacità `download_files`. dosya nasconde i comandi di download quando manca.
- Assicurati che il dispositivo abbia spazio libero sufficiente. La capacità di dosya regola i caricamenti; il browser e il dispositivo determinano dove salvare un download.
- Controlla i file e le versioni che vuoi conservare. Scaricare una versione precedente dalla cronologia è un’azione separata dal download del file attuale in File.
- Usa file di prova innocui per verificare le richieste del browser, specialmente su un dispositivo condiviso.

## Passaggi: scarica un file

1. Apri **File** e trova il file navigando o cercando.
2. Controlla lo spazio di lavoro e la cartella attivi nella barra laterale e nel percorso di navigazione.
3. Apri il menu a tre puntini del file o fai clic destro sulla riga per trovare **Scarica**.
4. Scegli **Scarica**. Il browser apre il file di dosya in una nuova scheda e gestisce il download quando riceve l'allegato.
5. Segui la richiesta di download del browser. In base alle impostazioni, potrebbe chiederti una destinazione o salvare direttamente nella cartella Download configurata.
6. Apri il file salvato e confronta il nome e la dimensione con quelli dell'elemento cloud. Per un download importante con **Scarica**, usa un checksum pubblicato o un metodo personale per verificarne l'integrità.

<figure class="help-screenshot">
  <a href="/screenshots/download-single-action-2026-10-12.webp"><img src="/screenshots/download-single-action-2026-10-12.webp" alt="Pagina File di dosya con menu contestuale del PDF annual-report aperto e azione Download visibile sotto View." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Fai clic destro su un file o usa il menu a tre puntini, poi scegli <strong>Download</strong>. Spazio di lavoro, nomi e contenuti mostrati sono dati locali di prova eliminabili. <a href="/screenshots/download-single-action-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Passaggi: scarica più file o cartelle

1. In File, spunta la casella accanto a ogni file o cartella da scaricare. La barra della selezione mostra il numero di elementi.
2. Controlla i nomi prima di continuare. Durante la preparazione dell'archivio, una cartella selezionata viene espansa negli elementi scaricabili che contiene.
3. Scegli **Scarica ZIP**.
4. Leggi la conferma. Per un archivio compare **Il browser sta preparando il tuo ZIP.** Una selezione suddivisa indica **Too many items for one file - arriving as _N_ ZIPs.**
5. Consenti download multipli se il browser lo chiede e hai scelto molti elementi. Non disattivare le protezioni del browser per una pagina sconosciuta.
6. Attendi ogni archivio annunciato, poi apri ogni archivio ottenuto con **Scarica ZIP** e confronta il contenuto con gli elementi selezionati.

<figure class="help-screenshot">
  <a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Pagina File di dosya con due file selezionati e azione Download ZIP visibile nella barra della selezione multipla." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>La barra della selezione indica <strong>2 selected</strong>. Scegli <strong>Download ZIP</strong> per trasferire i file scelti in streaming come archivio. <a href="/screenshots/download-multi-select-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Risultato previsto

Un file viene scaricato con il nome attuale oppure i file e le cartelle scelti arrivano in uno o più archivi ZIP. I file locali si aprono correttamente e corrispondono a nomi e dimensioni attesi.

La posizione di salvataggio del browser non è una cartella dosya. Spostare o eliminare la copia locale scaricata non modifica il file cloud e il download non rimuove l'originale da dosya.

Su un dispositivo condiviso, segui [la lista di controllo per la copia locale](/uploading/download-clean-up-local-copy) dopo aver verificato il download.

## Limiti e permessi

- Ogni archivio preparato dal server è limitato a 10.000 elementi e 5 GiB di dati originali. Una cartella selezionata può superare uno dei due limiti pur apparendo come una sola riga.
- L’app web inserisce al massimo 300 ID selezionati in ogni richiesta e avvia al massimo 20 download con un clic. Una cartella può espandersi dopo la richiesta, quindi anche le parti suddivise devono rispettare i limiti del server.
- dosya trasferisce i dati dell’archivio al browser in streaming senza accumulare lo ZIP completo nella pagina. Il browser sceglie il nome e la destinazione locali finali.
- Il browser può chiedere se consentire download multipli. Se li blocchi, sul dispositivo potrebbe arrivare solo una parte di una selezione composta da più ZIP.
- Un ruolo senza permesso di download non riceve l’azione Download. Un file impostato su **Solo lettura** può essere visualizzabile mentre il download viene rifiutato.
- Gli elementi nascosti, inaccessibili o bloccati sono soggetti alle rispettive regole di accesso. Verifica il contenuto degli archivi invece di presumere che ogni elemento visibile a un altro utente sia incluso.
- I file in **Eliminato** vengono gestiti con i comandi di ripristino o eliminazione permanente anziché con il normale menu Download dei file attivi.

## Risoluzione dei problemi

**Download non è disponibile.** Verifica che il file sia nella vista File attiva e che il ruolo abbia il permesso di download. Chiedi a un proprietario o amministratore di controllare il ruolo e le eventuali restrizioni della cartella. L’accesso in sola visualizzazione esclude il download, mantenendo l’anteprima dove supportata.

**Non appare nulla dopo Download.** Controlla l’indicatore dei download del browser, i permessi per popup o download automatici, la posizione di salvataggio configurata e lo spazio libero sul dispositivo. Cerca il nome esatto nella cartella Download prima di avviare un altro download.

**Sono arrivati meno ZIP di quelli annunciati.** Una parte successiva potrebbe aver superato un limite dell’archivio o non essere partita. Quando può rilevare l’errore, dosya indica quante parti sono iniziate. Scegli meno elementi e riprova solo con il gruppo mancante.

**L'archivio è troppo grande o ha troppi elementi.** Mantieni ogni archivio sotto 5 GiB e 10.000 elementi. Apri una cartella grande e scarica sottocartelle o selezioni di file più piccole.

**Il file locale non si apre.** Confronta la dimensione con quella del file su dosya e scaricalo di nuovo con una connessione stabile. Conserva entrambe le copie finché non sai se il problema dipende da un download incompleto o dal formato originale.

**Il browser salva senza chiedere.** Modifica l’impostazione della posizione dei download nel browser se vuoi che ti chieda dove salvare. dosya invia il file; il browser sceglie come salvarlo localmente.

## Domande frequenti

### Posso scaricare più file insieme?

Sì. Spunta le caselle e scegli **Scarica ZIP**. Una selezione molto grande può produrre più ZIP oppure richiedere una selezione più piccola.

### Posso scaricare un'intera cartella?

Sì. Apri il menu della cartella e scegli Download oppure includila in una selezione multipla. Il risultato è uno ZIP con i contenuti scaricabili della cartella.

### Perché il browser non salva il download?

Controlla l’indicatore dei download, i permessi per popup e download multipli, la posizione di salvataggio e lo spazio disponibile sul dispositivo. Se l’azione Download non è disponibile, controlla le regole di accesso di dosya; se l’hai premuta ma non trovi il file, controlla il browser.

## Guide correlate

- [Navigare nell’app web](/account/navigate-web-app)
- [Risolvere un caricamento o download lento](/troubleshooting/slow-transfer)
- [Capire l’uso dello spazio e i controlli della quota non riusciti](/uploading/storage-usage)
- [Caricare file grandi con lo spazio disponibile](/uploading/large-files)
