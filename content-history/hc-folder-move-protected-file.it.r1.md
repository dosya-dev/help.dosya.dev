---
{
  "articleId": "hc-folder-move-protected-file",
  "locale": "it",
  "revision": 1,
  "title": "Spostare un file protetto tra cartelle",
  "summary": "Sposta un file protetto solo dopo aver verificato il suo blocco, quelli superiori, la destinazione, la radice assegnata, i permessi e i conflitti di nome.",
  "category": "files",
  "articleSlug": "folder-move-protected-file",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/api/src/pages/api/files/[id]/move.ts, apps/web/src/pages/files.tsx e apps/api/src/lib/folder-lock-write-gate.unit.test.ts. Il comportamento in produzione non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "spostare file protetto tra cartelle",
    "protezione cartelle e dettagli di accesso",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "49dd1f0cfe1305c23eba2c7322df731052eb3716480767318abaa5cff0bed008"
}
---
Spostare un file cambia la cartella superiore senza copiare i byte o creare una nuova versione. La protezione viene valutata sia all’origine sia alla destinazione: prova il risultato come membro interessato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" alt="Schema in tema chiaro con verifiche di origine e destinazione, spostamento di un file, prova dell’accesso ereditato e conferma del risultato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La sequenza registra gli stati delle due cartelle, esegue uno spostamento, verifica l’accesso alla destinazione come membro e conferma che rimanga una sola copia. <a class="workflow-map-full" href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di spostare il file**

Il membro deve avere la capacità dello spazio di lavoro usata per spostare i file. Un membro confinato deve poter raggiungere sia la cartella corrente sia quella di destinazione. Il file non può avere un blocco proprio, le cartelle superiori di origine non possono restare completamente bloccate per quel visualizzatore e la destinazione non può essere completamente bloccata. Se rinomini durante lo spostamento, serve anche il permesso di rinomina.

## Passaggi

1. In **File**, annota nome del file, cartella corrente, stato del blocco e percorso di destinazione. Verifica che nella destinazione non esista già un file con lo stesso nome.
2. Se l’origine è bloccata con password, sblocca la cartella superiore interessata nella sessione corrente del browser. Lo sblocco del visualizzatore dura un’ora e non rimuove la protezione della cartella per gli altri.
3. Apri il menu delle azioni del file, scegli l’azione di spostamento, scegli una destinazione consentita e conferma. Se il client web mostra **Impossibile spostare.** e **Impossibile spostare il file.**, esamina la causa specifica dell’API elencata sotto.
4. Aggiorna entrambe le cartelle. Verifica che il file sia scomparso dall’origine e compaia una sola volta a destinazione, con le stesse dimensioni e la stessa versione.
5. Accedi come membro interessato e riprova a elencare, visualizzare in anteprima, scaricare e caricare secondo le regole ereditate dalla destinazione.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Esempio di blocco file dosya con Unlocked, View only e Password per Launch review.pdf." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La finestra del file nell’immagine mostra le stesse tre modalità usate per identificare la protezione delle cartelle di origine e destinazione prima di spostare un file. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Motivi esatti del rifiuto**

Il server può restituire **This file is locked and cannot be moved**, **This file is inside a locked folder. Unlock the folder to move it.**, **Target folder is locked**, **File is already in this folder** o **A file with this name already exists in the target folder**. I limiti di accesso possono invece produrre **This file is outside the folder you're confined to**, **You cannot move a file outside the folder you're confined to**, **You don't have permission to move files** o **Target folder not found**.

Non rimuovere un blocco della destinazione solo per far riuscire lo spostamento, a meno che tu non voglia ampliare l’accesso in scrittura. Uno spostamento riuscito aggiorna la relazione con la cartella superiore e il registro delle attività; non lascia una copia recuperabile nella vecchia cartella. Se il risultato è errato, riporta il file indietro.

## Risultato previsto

Il file esiste solo nella destinazione scelta, conserva byte e cronologia delle versioni e segue subito le regole ereditate dalla destinazione su blocco, elementi nascosti, ruolo e radice assegnata.

## Guide correlate

- [Bloccare una cartella](/files/lock-folder)
- [Capire le restrizioni ereditate delle cartelle](/files/folder-restriction-inheritance)
