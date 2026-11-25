---
{
  "articleId": "hc-browse-folder-tree",
  "locale": "it",
  "revision": 1,
  "title": "Esplorare una struttura di cartelle con più livelli",
  "summary": "Naviga in File e nell’albero del selettore di destinazione: espansione su richiesta, ricerca dopo 250 ms, limite di 50 risultati, accesso in base al ruolo e conferma.",
  "category": "files",
  "articleSlug": "browse-folder-tree",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/components/folder-tree.tsx e apps/web/src/lib/folders.ts. La navigazione in produzione non è stata verificata di nuovo. Correzione circoscritta dello stato vuoto controllata il 2026-10-22 rispetto a apps/web/src/components/folder-tree.tsx: un elenco radice vuoto mostra un indicatore di caricamento mentre rootsLoading è true; No folders yet è l’etichetta vuota dopo tale controllo. Data della revisione completa e acquisizioni mantengono l’ambito originale. Nessuna navigazione in produzione.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "esplorare albero delle cartelle",
    "gestione cartelle",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "a5f49b5fc682cc963a8326f317280332b9b1e8c5b68fdeec22108df23e4af87a"
}
---
In dosya la vista principale **File** apre una posizione alla volta con il percorso di navigazione; le finestre di spostamento e salvataggio mostrano invece un albero di destinazione caricato su richiesta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" alt="Navigazione cartelle: segui il percorso Files, espandi le cartelle su richiesta, cerca dopo 250 ms, scegli la destinazione esatta e conferma una volta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Navigazione cartelle: segui il percorso in File, espandi le cartelle del selettore su richiesta, cerca dopo 250 ms, scegli la destinazione esatta e conferma una volta. <a class="workflow-map-full" href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Prima di iniziare

- Verifica lo spazio di lavoro attivo. **Radice** indica il livello più alto accessibile al tuo ruolo attuale; i membri limitati a una cartella non possono uscire dalla radice assegnata.
- I rami bloccati, nascosti o comunque inaccessibili potrebbero non comparire oppure essere rifiutati.
- Aprire e scegliere cartelle è un’operazione di sola lettura finché non confermi un’azione come **Sposta qui** o **Salva qui**.

## Passaggi

1. In **File**, apri la riga di una cartella. Il pannello dei contenuti passa a quella cartella e il percorso di navigazione ne aggiunge il nome.
2. Prosegui da una cartella all’altra. Usa il percorso di navigazione per tornare a una cartella superiore che conosci e verifica che il pannello visibile corrisponda al percorso previsto.
3. Quando uno spostamento o un salvataggio apre un selettore, espandi **Radice** o una cartella visibile. Le sottocartelle vengono caricate un livello alla volta su richiesta, senza scaricare l’intero albero dello spazio di lavoro.
4. Per una struttura con molti livelli, digita in **Cerca cartelle…**. La ricerca attende 250 ms dopo l’inserimento e restituisce al massimo 50 risultati del server, mostrando anche le cartelle superiori.
5. Scegli la riga della destinazione esatta. Se puoi creare una cartella, usa **Crea una cartella in “nome”** o **Crea una cartella alla radice**; la conferma mostra **Cartella creata** e **“nome” è pronta all’uso.**
6. Premi il pulsante di conferma dell’operazione solo dopo aver controllato la cartella evidenziata e il percorso di navigazione. Se chiudi la finestra prima di confermare, i file restano invariati.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Finestra Move to folder con Search folders, Root, Projects selezionata, due cartelle allo stesso livello, New folder in Projects, Cancel e Move." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Il selettore mostrato evidenzia **Projects** sotto **Root**; nulla viene spostato finché non viene premuto il pulsante visibile **Move**. <a href="/screenshots/move-file-picker-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Stati vuoti ed errori

Dopo il caricamento, un elenco vuoto alla radice mostra **Ancora nessuna cartella**. La ricerca può mostrare **Nessuna cartella corrisponde a “ricerca”**. Se la creazione non riesce, compare **Impossibile creare la cartella.** Se il ruolo o il blocco sono cambiati con il selettore aperto, aggiorna lo spazio di lavoro e ricrea il percorso senza presumere di poter scrivere nella cartella.

La scelta nel selettore non cambia la posizione principale in File. Navigare nel pannello principale non conferma uno spostamento o un salvataggio di archivio in sospeso.

## Risultato previsto

Il percorso di navigazione in File indica la posizione dei contenuti aperti, mentre il selettore evidenzia la destinazione accessibile scelta. Nessun elemento cambia posizione finché non confermi l’operazione e questa va a buon fine.

## Guide correlate

- [Organizzare i file](/files/organize-files)
- [Spostare e rinominare file o cartelle](/files/move-and-rename)
