---
{
  "articleId": "hc-trash-file",
  "locale": "it",
  "revision": 1,
  "title": "Spostare un file negli elementi eliminati",
  "summary": "Sposta un file negli elementi eliminati, includi o escludi il video associato alla Live Photo, comprendi l’effetto sullo spazio e verifica l’eliminazione reversibile.",
  "category": "files",
  "articleSlug": "trash-file",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts e apps/api/src/lib/files/purge.ts il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "spostare file nel cestino",
    "cestino e ripristino",
    "assistenza dosya",
    "spazio di archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "4301b5e2052ab8754fd82d0bda889f9dea8edbfdddd2cabbe0e8d71a5780e52c"
}
---
Eliminare un file attivo è un’eliminazione reversibile: la sua riga lascia la cartella normale ed entra in **Eliminato**, mentre i byte continuano a occupare spazio nello spazio di lavoro fino all’eliminazione definitiva.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-file-workflow-map-2026-10-14.webp" alt="Schema chiaro e scuro: scegli Delete per un file, verifica il nome e l’eventuale video associato alla Live Photo, conferma e apri Deleted." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema mostra la prima eliminazione reversibile, non la successiva cancellazione definitiva. <a class="workflow-map-full" href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. In **File**, trova il file attivo esatto e controllane nome, cartella e dettagli. Il ruolo richiede `delete_any_file`, oppure `delete_own_files` se ha caricato l’elemento.
2. Apri il menu della riga o del visualizzatore e scegli **Elimina**. Sono rifiutati i file bloccati, quelli in una cartella che richiede lo sblocco o il contenuto di una copia di sicurezza WordPress bloccata.
3. In **Eliminare il file?**, verifica il nome del file. dosya indica che l’elemento va nel cestino e continua a usare spazio fino all’eliminazione definitiva.
4. Per la foto di una Live Photo, decidi se lasciare selezionato **Elimina anche [nome video]**. Il video associato è un file cloud separato anche se la libreria presenta la coppia insieme.
5. Scegli **Elimina** una volta e attendi **Eliminato — [nome] è stato eliminato.** Il pulsante di conferma è disattivato durante la richiesta per evitare che un secondo clic elimini definitivamente l’elemento appena spostato nel cestino.
6. Apri **Eliminato** e trova la riga. La cartella originale non dovrebbe più elencarla; diventano disponibili le azioni **Ripristina** ed **Elimina definitivamente**.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vista Deleted di dosya con avviso che il cestino usa ancora spazio e tre elementi eliminati elencati." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La vista degli elementi eliminati è il luogo di recupero dopo una normale eliminazione di file. <a href="/screenshots/deleted-items-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

**Se l’eliminazione non riesce.** L’API può riportare `This file is locked and cannot be deleted`, `This file is inside a locked folder. Unlock the folder to delete it.` o `You don't have permission to delete this file`. Risolvi la condizione invece di confermare ripetutamente.

## Risultato previsto

Il file selezionato scompare dalla cartella attiva, appare negli elementi eliminati e resta recuperabile. L’utilizzo dello spazio non diminuisce ancora perché i byte eliminati in modo reversibile sono conservati.

## Guide correlate

- [Ripristinare un file dagli elementi eliminati](/files/restore-deleted)
- [Comprendere l’eliminazione definitiva irreversibile](/files/permanently-delete-files)
