---
{
  "articleId": "hc-trash-folder",
  "locale": "it",
  "revision": 1,
  "title": "Spostare una cartella negli elementi eliminati",
  "summary": "Sposta una cartella e il suo sottoalbero negli elementi eliminati, comprendendo controlli di permessi e blocchi, link revocati, spazio occupato e limiti dell’eliminazione definitiva.",
  "category": "files",
  "articleSlug": "trash-folder",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Revisione locale rispetto a apps/web/src/pages/files.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/folder-trash.ts e ai test del cestino delle cartelle. Il comportamento in produzione non è stato provato durante questo aggiornamento. Controllo circoscritto del codice il 2026-10-23: verificata la pulizia dei file secondo il piano e delle cartelle partendo dalle foglie in apps/api/src/pages/api/internal/files/purge-trash.ts e nei relativi test unitari; corretta l’affermazione obsoleta sull’assenza di scadenza automatica. Data originale di revisione dell’intero articolo mantenuta; nessuna azione in produzione.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "cartella cestino",
    "cestino e ripristino",
    "guida dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 7,
  "sourceHash": "e6c324e9f5148344a870af213f64c5dec2af2b352ae74fddce967043dc348bb1"
}
---
Eliminare una cartella attiva sposta normalmente il sottoalbero autorizzato in **Eliminati**. Il recupero dura solo fino alla pulizia definitiva manuale o automatica. La pulizia quotidiana del cestino usa il piano effettivo del proprietario: il contenuto diventa idoneo dopo sette giorni nel piano gratuito o 30 nei piani a pagamento. La pulizia delle cartelle rimuove le foglie vuote idonee dopo il contenuto, quindi una struttura può scomparire in più esecuzioni.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-folder-workflow-map-2026-10-14.webp" alt="Procedura di eliminazione cartella dosya: controllo del sottoalbero, radice recuperabile in Deleted e successivo limite dell’eliminazione definitiva." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La prima eliminazione registra una radice nel cestino per l’intero sottoalbero autorizzato, mantenendo recuperabili i byte. <a class="workflow-map-full" href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Una cartella creata da te usa `delete_own_files`; una creata da un altro membro richiede `delete_any_file`. Anche ogni elemento attivo al suo interno deve superare le regole applicabili di proprietà e blocco.
- `view_only` o `full_lock` diretti, una cartella superiore non sbloccata, un file interno bloccato o una copia di sicurezza WordPress protetta possono impedire l’eliminazione.
- I membri limitati a una cartella possono eliminare solo nel sottoalbero assegnato.
- L’eliminazione revoca i link di condivisione attivi per la radice, le sottocartelle e i file interni. Il ripristino della struttura non riattiva quei link.

## Passaggi

1. Apri il menu della cartella e scegli **Elimina**.
2. Leggi **Eliminare la cartella?** e verifica il nome della radice mostrato. Per una selezione in blocco leggi **Vuoi eliminare gli elementi selezionati?** e l’avviso che tutto il contenuto delle cartelle selezionate è incluso.
3. Premi **Elimina** una volta. Evita di ripetere l’azione API fuori dall’interfaccia: un secondo DELETE semplice su una radice già nel cestino avvia la pulizia definitiva.
4. Attendi **Eliminato**, poi apri **Eliminati** dalla navigazione File.
5. Trova la cartella radice dal nome visualizzato originale. Gli elementi interni sono collegati a questa radice e potrebbero non apparire come voci indipendenti nella vista piatta Eliminati.
6. Scegli **Ripristina** prima della fine del periodo di conservazione applicabile se serve il sottoalbero. Altrimenti attendi la pulizia automatica secondo il piano o usa **Elimina definitivamente**, indicato separatamente, dopo aver confermato che non serve più.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vista Deleted di dosya con una cartella radice nel cestino e le azioni Restore e Delete permanently." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La voce Deleted rappresenta l’intera struttura raccolta; l’eliminazione definitiva agisce sui file interni e sulle righe delle cartelle. <a href="/screenshots/deleted-items-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La radice e gli elementi autorizzati al suo interno scompaiono dalla navigazione attiva e dalle istantanee di sincronizzazione. Relazioni con le cartelle superiori, byte e spazio conteggiato restano registrati per il ripristino. I link di condivisione esistenti risultano revocati invece di continuare a esporre il contenuto eliminato.

## Risoluzione dei problemi

- **“This folder is locked and cannot be deleted.”** Rimuovi o modifica il blocco diretto della cartella prima di riprovare.
- **“This folder is inside a locked folder. Unlock the folder to delete it.”** Sblocca la catena delle cartelle superiori con lo stesso account.
- **“This folder contains a locked file and cannot be deleted.”** Trova il file interno e risolvi il suo blocco; dosya non lo lascerà indietro senza avviso.
- **“This folder contains items you don’t have permission to delete.”** Un elemento interno appartiene a un altro membro e il tuo ruolo non ha `delete_any_file`. Chiedi a un membro autorizzato di eliminare la struttura.
- **La radice non compare in Eliminati.** Aggiorna lo spazio di lavoro attuale e verifica che la prima richiesta sia riuscita. Una radice nascosta o non autorizzata può essere saltata in un’operazione in blocco.
- **Lo spazio non è diminuito.** È previsto per il cestino recuperabile. Solo la pulizia definitiva completata libera i byte salvati.

## Guide correlate

- [Ripristinare elementi eliminati](/files/restore-deleted)
- [Eliminare definitivamente i file](/files/permanently-delete-files)
