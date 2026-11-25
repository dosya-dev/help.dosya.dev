---
{
  "articleId": "hc-batch-move-files",
  "locale": "it",
  "revision": 1,
  "title": "Spostare più file insieme",
  "summary": "Sposta una selezione di file e cartelle in dosya, interpreta i risultati parziali e le coppie Live Photo e risolvi i conflitti di permesso o destinazione.",
  "category": "files",
  "articleSlug": "batch-move-files",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente rispetto a apps/web/src/pages/files.tsx, apps/web/src/lib/bulk-run.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/files/[id]/move.ts e apps/api/src/pages/api/folders/[id]/move.ts. Il comportamento in produzione non è stato testato durante questo aggiornamento.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "spostare più file",
    "azioni collettive sui file",
    "assistenza dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "de32d9ef2c222d99500b7b60d9c1a54c05261c46a87afa24413b19adbbede757"
}
---
Quando sposti una selezione, cambi la cartella superiore di ogni elemento all’interno dello stesso spazio di lavoro. dosya non copia i byte dei file, ma elabora file e cartelle uno alla volta: se un elemento viene rifiutato, quelli già spostati restano nella nuova posizione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" alt="Spostamento collettivo in dosya: dalla selezione di file e cartelle alla destinazione e al conteggio degli elementi spostati e saltati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Per ogni riga selezionata viene eseguito uno spostamento. Al termine delle richieste, il risultato indica quanti elementi sono stati spostati o saltati. <a class="workflow-map-full" href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Apri **File** nello spazio di lavoro desiderato. Il selettore di destinazione resta al suo interno; questa procedura non sposta elementi tra spazi di lavoro diversi.
- Per spostare file, il tuo ruolo deve avere il permesso `upload_files`; per le cartelle serve `rename_folders`. Il pulsante **Sposta** compare se hai almeno uno dei due permessi, quindi una selezione mista può includere elementi che non puoi spostare.
- Quando necessario, sblocca il file selezionato, le cartelle superiori e la destinazione. Se una copia di sicurezza WordPress è bloccata, non puoi spostare elementi al suo interno, verso l’esterno o da una posizione all’altra al suo interno.
- Controlla se nella destinazione esistono file o cartelle con lo stesso nome. dosya non unisce né sovrascrive durante lo spostamento.

## Passaggi

1. Scegli le caselle accanto a file e cartelle. Usa **Seleziona tutto** solo dopo aver controllato cartella, filtri e pagina correnti.
2. Controlla il numero di elementi selezionati nella barra delle azioni collettive, poi scegli **Sposta**.
3. In **Sposta nella cartella**, apri la destinazione desiderata o lascia il selettore alla radice dello spazio di lavoro. Se sposti una sola cartella, questa non compare nel selettore, ma puoi ancora navigare in una sua sottocartella; il server rifiuta lo spostamento che ne deriverebbe.
4. Scegli **Sposta**. Il client web esegue fino a sei richieste di spostamento contemporaneamente. Se selezioni la foto fissa di una Live Photo, viene spostato anche il video abbinato, che però non viene aggiunto al conteggio mostrato.
5. Leggi la notifica di completamento. Sul web compare **Spostato** se ogni elemento selezionato viene spostato; se solo una parte viene spostata, compare **Spostamento completato** con il numero di elementi spostati e saltati. I conteggi non includono la richiesta aggiuntiva per il video della Live Photo, quindi **Spostato** può comparire anche se il video abbinato non è stato spostato.
6. Apri origine e destinazione. Verifica che ogni elemento previsto compaia una volta, che ogni foto fissa selezionata di una Live Photo e il video abbinato siano arrivati insieme e che gli elementi saltati restino all’origine.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Panoramica di Files in dosya per confrontare origine e destinazione di uno spostamento collettivo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Verifica la posizione finale dall’elenco file aggiornato: gli elementi già spostati restano nella nuova posizione se un altro viene saltato. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Ogni file spostato mantiene ID, byte, versioni e spazio di archiviazione usato; cambia solo il riferimento alla cartella. Una cartella spostata porta con sé tutto il suo contenuto nella nuova cartella superiore. I link esistenti puntano agli stessi ID e gli elenchi di sincronizzazione o WebDAV si aggiornano per la vecchia e la nuova posizione.

## Risoluzione dei problemi

- **“File is already in this folder” oppure “Folder is already here.”** Scegli un’altra destinazione. L’elemento resta dov’era.
- **Un elemento con lo stesso nome blocca lo spostamento.** Per i file viene restituito **A file with this name already exists in the target folder**; per le cartelle **A folder with this name already exists in the target folder**. Rinomina un elemento prima di riprovare.
- **Una cartella viene saltata.** Non scegliere la cartella stessa né una sua sottocartella. Gli errori esatti sono **Cannot move a folder into itself** e **Cannot move a folder into its own subfolder**.
- **È stata spostata solo una parte della selezione.** Permessi, restrizioni di accesso, stato nascosto, blocchi e conflitti di destinazione vengono valutati per ogni elemento. Risolvi il problema per gli elementi saltati, seleziona quelli rimasti all’origine ed esegui un secondo spostamento.
- **Una Live Photo è divisa tra due cartelle nonostante “Spostato”.** Il risultato sul web non tiene conto della richiesta aggiuntiva per il video abbinato. Trova foto e video, sposta la parte rimasta nella destinazione prevista e verifica che siano insieme.
- **Il desktop segnala elementi spostati dopo notifiche di errore individuali.** Attualmente il desktop gestisce i singoli errori e continua l’operazione collettiva. Fai riferimento agli elenchi aggiornati di origine e destinazione.

## Guide correlate

- [Organizzare i file](/files/organize-files)
- [Spostare e rinominare i file](/files/move-and-rename)
