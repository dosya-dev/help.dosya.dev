---
{
  "articleId": "hc-restore-folder-tree",
  "locale": "it",
  "revision": 1,
  "title": "Ripristinare una struttura di cartelle eliminata",
  "summary": "Ripristina una struttura nella cartella superiore originale o nella radice dello spazio di lavoro, comprendi la rinomina automatica e verifica gli elementi recuperati.",
  "category": "files",
  "articleSlug": "restore-folder-tree",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/files.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/lib/folder-trash.unit.test.ts e ai test di ripristino delle cartelle. Il comportamento in produzione non è stato testato durante questo aggiornamento.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "ripristinare struttura cartelle",
    "cestino e ripristino",
    "guida dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "24f0bcdb938c26e57c9a319f8756ca3a1b0089756635d12839200b08e2b1b5f8"
}
---
Ripristinare una cartella principale nel cestino recupera le righe delle cartelle e i file coinvolti in quella eliminazione. dosya mantiene le relazioni annidate e determina la cartella superiore attuale e il nome della radice.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" alt="Ripristino di una cartella dosya: scelta della radice nel cestino, risoluzione di posizione e nome e recupero della struttura." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il ripristino recupera insieme la struttura originale, usando se necessario la radice dello spazio di lavoro o un nome numerato per la cartella principale. <a class="workflow-map-full" href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Apri **Eliminati** nello spazio di lavoro da cui la cartella è stata rimossa. Il cestino è specifico dello spazio di lavoro.
- Il ripristino usa i permessi di eliminazione: chi l’ha creata deve avere `delete_own_files`; per ripristinare la cartella altrui serve `delete_any_file`.
- Scegli la cartella principale nel cestino, non un elemento eliminato insieme a essa. Una richiesta per un elemento interno restituisce **This folder was deleted as part of another folder - restore that one instead**.
- L’eliminazione definitiva non è recuperabile. Se la cartella principale non appare più in Eliminati dopo la rimozione completata, questa procedura non può ripristinarla.

## Passaggi

1. In **Eliminati**, trova la cartella principale e scegli **Ripristina** dal menu o dalla barra di selezione.
2. Attendi **Ripristinato**. Sul web il messaggio include il nome risultante e avvisa se è stata ripristinata nella radice dello spazio di lavoro.
3. Apri la cartella superiore originale. Se è ancora attiva, trova lì la cartella ripristinata.
4. Se quella superiore è eliminata o mancante, torna alla radice dello spazio di lavoro e trova la cartella ripristinata.
5. Se un’altra cartella attiva allo stesso livello usa già il nome originale, cerca `name (2)`, `name (3)` e i successivi suffissi disponibili.
6. Apri la cartella ripristinata, attraversa alcune sottocartelle rappresentative e apri file di esempio. Confronta i conteggi con quanto ti aspettavi dalla struttura eliminata.
7. Ricrea le condivisioni ancora necessarie. I link revocati all’eliminazione restano revocati dopo il ripristino.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vista Deleted di dosya con azione Restore su una cartella principale nel cestino." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Scegli la voce principale che rappresenta l’eliminazione; le righe interne non possono essere ripristinate indipendentemente da quella struttura. <a href="/screenshots/deleted-items-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La cartella e tutte le righe contrassegnate da quella radice del cestino tornano alla navigazione attiva con un’unica operazione. L’uso dello spazio di archiviazione non aumenta perché i byte nel cestino hanno continuato a contare. Impostazioni di visibilità e relazioni annidate rimangono; solo la cartella principale può ricevere un nuovo livello superiore o un nome diverso per evitare conflitti.

## Risoluzione dei problemi

- **“You don’t have permission to restore this folder.”** Usa un account il cui ruolo abbia il permesso di eliminazione proprio o altrui applicabile.
- **La cartella ripristinata è alla radice.** La cartella superiore originale non è attiva. La notifica web indica che è stata collocata alla radice dello spazio di lavoro; spostala dopo aver ripristinato o ricreato la cartella superiore.
- **Il nome ripristinato è cambiato.** Un’altra cartella allo stesso livello aveva il nome originale. dosya sceglie il primo suffisso numerico disponibile fino a `(99)`, poi se necessario un suffisso con data e ora.
- **Un blocco di copie di sicurezza WordPress rifiuta la destinazione.** La cartella superiore originale attiva è protetta. Risolvi quello stato prima di riprovare il ripristino.
- **Torna solo parte del contenuto atteso.** Il ripristino recupera esattamente file e cartelle eliminati con questa radice. Gli elementi eliminati prima separatamente hanno proprie voci in Eliminati e vanno ripristinati a parte.
- **Un secondo ripristino indica che la cartella non è nel cestino.** La prima richiesta è già riuscita e ha riattivato la cartella principale. Aggiorna File invece di inviare di nuovo.

## Guide correlate

- [Ripristinare elementi eliminati](/files/restore-deleted)
- [Eliminare definitivamente file](/files/permanently-delete-files)
