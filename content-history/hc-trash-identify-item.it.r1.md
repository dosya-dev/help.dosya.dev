---
{
  "articleId": "hc-trash-identify-item",
  "locale": "it",
  "revision": 1,
  "title": "Identificare l’elemento eliminato corretto",
  "summary": "Identifica la riga eliminata per tipo, dimensione, ora di eliminazione, autore del caricamento, origine e contesto della cartella prima di ripristinarla o eliminarla definitivamente.",
  "category": "files",
  "articleSlug": "trash-identify-item",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts e apps/api/src/lib/files/purge.ts il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "identificare elemento nel cestino",
    "conservazione e pulizia elementi eliminati",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "413ea96e5029635e00a06fb790efa1a55156682621dfda28dba46debe1cd69ea"
}
---
Gli elementi eliminati possono contenere nomi di file ripetuti. Prima di agire usa i metadati attuali della riga e il contesto della radice del cestino; l’elenco web attuale non mostra un campo dedicato al “percorso originale” di ogni file eliminato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi adattato al tema: aprire Deleted, filtrare per nome, confrontare i metadati visibili e scegliere una riga verificata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La procedura di identificazione usa i campi effettivamente mostrati dalla tabella degli elementi eliminati. <a class="workflow-map-full" href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Scegli **Eliminato** sotto File. L’elenco ordina i risultati del cestino secondo l’ordinamento attivo e la colonna obbligatoria **Eliminato** mostra `deleted_at` invece della normale ora di modifica.
2. Cerca il nome del file e passa alla vista elenco. Usa **Colonne** per mostrare, se necessario, dimensione, tipo, estensione, autore del caricamento, regione, origine, versione, condivisioni o commenti.
3. Confronta prima ora **Eliminato** e dimensione. Per una cartella confronta il numero di file; i suoi discendenti sono rappresentati tramite quella radice eliminata.
4. Usa autore del caricamento e origine solo come indizi aggiuntivi. L’origine descrive il client di acquisizione, non la cartella precedente né una cronologia completa di custodia.
5. Se la riga è la foto di una Live Photo, controlla se è presente anche un video associato. Ripristinare o eliminare definitivamente una riga può avere conseguenze diverse sulla coppia rispetto ad agire su entrambe.
6. Scegli solo dopo che i metadati corrispondono all’elemento atteso. Rileggi l’indicatore **N selezionati** prima di **Ripristina** o **Elimina definitivamente**.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Tabella Deleted con colonne Name, Size, Created, Deleted e Origin per una cartella, un file ZIP e un file PNG." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’ora di eliminazione visibile, l’icona del tipo, la dimensione e l’origine aiutano a distinguere elementi simili nel cestino. <a href="/screenshots/deleted-items-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

**Quando i metadati non bastano.** Se è sicuro, ripristina il file incerto, esaminalo nella cartella attiva ed eliminalo di nuovo se necessario. Non eliminare definitivamente basandoti solo su un nome ripetuto: l’operazione non può essere annullata.

## Risultato previsto

Hai una riga verificata nel cestino con tipo, dimensione, ora di eliminazione e metadati aggiuntivi corrispondenti all’elemento desiderato, senza presumere che la tabella mostri il percorso originale.

## Guide correlate

- [Esaminare l’area degli elementi eliminati](/files/review-deleted-items)
- [Ripristinare in sicurezza il contenuto verificato](/files/restore-deleted)
