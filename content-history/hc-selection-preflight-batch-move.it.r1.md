---
{
  "articleId": "hc-selection-preflight-batch-move",
  "locale": "it",
  "revision": 1,
  "title": "Controllare uno spostamento collettivo prima di eseguirlo",
  "summary": "Controlla la selezione nella pagina, destinazione, permessi, blocchi e conflitti di nomi prima di spostare file o cartelle, poi verifica ogni risultato.",
  "category": "files",
  "articleSlug": "selection-preflight-batch-move",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/api/src/pages/api/files/[id]/move.ts e apps/api/src/pages/api/folders/[id]/move.ts il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "controllo selezione spostamento collettivo",
    "operazioni selezione di più file",
    "guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "dadfc34b13cc9fadd0c87ca65b4201929c14f9494c35e5aa26f6629b279f161a"
}
---
Uno spostamento collettivo riguarda le righe selezionate nella vista File corrente. Controlla pagina e destinazione esatte: cambiare pagina, cartella, filtro, ricerca, tipo di libreria o spazio di lavoro cancella la selezione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi adattato al tema: controllare le righe selezionate, aprire Move, scegliere una destinazione ed esaminare gli elementi spostati o saltati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema distingue il controllo della selezione limitata alla pagina da quelli della destinazione e dei risultati. <a class="workflow-map-full" href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Permessi e ostacoli.** Spostare un file richiede `upload_files`; spostare una cartella richiede `rename_folders`. Un membro con accesso limitato non può spostare contenuti fuori dal sottoalbero assegnato. Blocchi completi dei file, cartelle superiori bloccate, destinazioni nascoste o bloccate e copie di sicurezza WordPress bloccate possono impedire l'operazione.

## Passaggi

1. In **File**, apri la cartella di origine e la pagina contenente gli elementi. Rimuovi ricerche o filtri che nascondono una riga da spostare.
2. Scegli ogni file o cartella tramite casella, Ctrl-clic o Command-clic. Leggi il contrassegno **N selected**; **Seleziona tutto** riguarda solo le righe caricate nella pagina e salta un file completamente bloccato, a meno che sia stato sbloccato.
3. Controlla prima la destinazione. Un file o una cartella con lo stesso nome causa un rifiuto `409`; spostare un elemento nella cartella in cui si trova già viene rifiutato.
4. Scegli **Sposta**, poi usa **Search folders…**, l'albero delle cartelle o **Cartella principale**. La ricerca attende 250 ms prima di richiedere corrispondenze. Il selettore non cambia mai spazio di lavoro.
5. Scegli la destinazione desiderata e poi **Sposta**. dosya sposta contemporaneamente gli elementi scelti; una foto statica Live Photo porta con sé anche il video associato, anche se la sua riga non era selezionata.
6. Leggi la notifica finale. **Spostato** riporta il numero di elementi selezionati spostati correttamente. **Spostamento completato** indica quanti sono stati spostati e quanti saltati; riapri origine e destinazione prima di riprovare una riga saltata.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Elenco Files con due righe selezionate, contrassegno 2 selected e comandi Download ZIP, Share, Move, Delete, Select all e Clear." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La barra di File mostra il numero e le azioni collettive esatte che useranno la selezione corrente. <a href="/screenshots/download-multi-select-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Risolvi un rifiuto prima di riprovare.** Le API possono restituire `This file is locked and cannot be moved`, `Target folder is locked`, `A file with this name already exists in the target folder`, `Folder is already here` o `Cannot move a folder into its own subfolder`. Rinomina o sposta l'elemento in conflitto, sblocca origine o destinazione interessata oppure scegli una posizione nel sottoalbero consentito.

## Risultato previsto

Ogni elemento spostato compare una sola volta nella cartella scelta e lascia quella di origine. Ogni elemento saltato resta dov'è, così puoi correggere la causa specifica di blocco, permesso, ciclo o conflitto di nomi senza spostare di nuovo quelli riusciti.

## Guide correlate

- [Selezionare più file per un'azione](/files/select-multiple-files)
- [Annullare una selezione senza modificare i file](/files/clear-file-selection)
