---
{
  "articleId": "hc-move-folder",
  "locale": "it",
  "revision": 1,
  "title": "Spostare una cartella e il suo contenuto",
  "summary": "Sposta un’intera struttura di cartelle dosya senza copiare dati e gestisci i rifiuti dovuti a ruolo, blocco della copia di sicurezza, nomi duplicati, stessa posizione e cicli.",
  "category": "files",
  "articleSlug": "move-folder",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/files.tsx, apps/mobile/app/pick-destination.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/move.ts e apps/api/src/pages/api/folders/[id]/move.conflict.unit.test.ts. Il comportamento in produzione non è stato testato durante questo aggiornamento della documentazione.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "spostare cartella",
    "gestione cartelle",
    "guida dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "00e804a57807032ce94577f46b3a268331ef2aadc14399b318fe23130d811bfc"
}
---
Spostare una cartella assegna un nuovo livello superiore alla cartella e a tutta la sua struttura attiva nello stesso spazio di lavoro. Non carica, duplica o cifra di nuovo i file al suo interno.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/move-folder-workflow-map-2026-10-14.webp" alt="Spostamento di una cartella dosya con percorso di origine, scelta della destinazione, controllo dei cicli e percorso aggiornato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La destinazione diventa la nuova cartella superiore della cartella principale; tutti i file e le cartelle annidati restano al suo interno. <a class="workflow-map-full" href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Usa un ruolo con `rename_folders`; dosya usa questo permesso per gli spostamenti strutturali delle cartelle.
- Per un membro limitato a una cartella, l’API richiede che la cartella di origine sia nella struttura assegnata. Per la destinazione verifica solo che sia una cartella attiva e visibile nello stesso spazio di lavoro; un selettore dosya può limitare le opzioni mostrate, ma l’indirizzo del servizio di spostamento non applica alla destinazione il controllo di limitazione previsto per l’origine.
- Una copia di sicurezza WordPress bloccata non può essere spostata o rinominata e nessun’altra cartella può essere spostata nella sua struttura protetta.
- Controlla che nella destinazione non ci sia una cartella allo stesso livello con lo stesso nome. Lo spostamento non unisce mai due strutture di cartelle.

## Passaggi

1. In **File**, apri il menu della cartella di origine e scegli **Sposta in…** sul web o desktop; su mobile l’azione si chiama **Sposta in…**.
2. In **Sposta nella cartella** o **Sposta in…**, raggiungi la nuova cartella superiore. Lascia il selettore al primo livello per spostare la cartella nella radice dello spazio di lavoro.
3. Verifica che il percorso della destinazione non si trovi dentro la cartella di origine.
4. Scegli **Sposta** o **Sposta qui** e attendi **Spostato** o **Spostato**.
5. Aggiorna la cartella superiore di origine e verifica che la cartella non compaia più a quel livello.
6. Apri la destinazione, controlla il nuovo percorso della cartella e verifica alcuni file e sottocartelle al suo interno.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Selettore Sposta nella cartella di dosya per scegliere una cartella principale attiva per l’intera struttura." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Scegli la cartella superiore che conterrà la cartella principale spostata; non serve selezionare separatamente gli elementi al suo interno. <a href="/screenshots/move-file-picker-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La cartella mantiene ID e nome archiviato e restano intatte le relazioni con gli elementi contenuti. Lo spazio di archiviazione dello spazio di lavoro non cambia. I client basati sui percorsi vedono scomparire quello vecchio e apparire quello nuovo al prossimo aggiornamento dell’elenco o della sincronizzazione.

## Risoluzione dei problemi

- **“You don’t have permission to move folders.”** Chiedi a un amministratore `rename_folders` oppure fai eseguire lo spostamento a un membro autorizzato.
- **“Destination folder not found.”** La destinazione è stata eliminata, è nascosta al tuo ruolo, appartiene a un altro spazio di lavoro o non è aggiornata nel selettore. Aggiorna e scegli una destinazione visibile.
- **“Folder is already here.”** La cartella superiore scelta è già quella attuale; annulla senza riprovare.
- **“Cannot move a folder into itself” o “Cannot move a folder into its own subfolder.”** Spostala verso un livello superiore o scegli un altro ramo. Nessuna parte della struttura è stata modificata.
- **“A folder with this name already exists in the target folder.”** Rinomina prima una delle cartelle allo stesso livello. dosya mantiene separate le due strutture e non sovrascrive il contenuto.
- **Il vecchio percorso rimane in un client montato.** Aggiorna l’elenco delle cartelle del client. L’API invalida le cache dei percorsi web, sincronizzazione, WebDAV e S3, ma un client può mostrare ancora brevemente la propria vista memorizzata.

## Guide correlate

- [Organizzare i file](/files/organize-files)
- [Spostare e rinominare file](/files/move-and-rename)
