---
{
  "articleId": "hc-trash-delete-selected-permanently",
  "locale": "it",
  "revision": 1,
  "title": "Eliminare definitivamente gli elementi di prova scelti",
  "summary": "Elimina definitivamente gli elementi principali scelti nel cestino, segui l’avanzamento e l’annullamento delle cartelle, verifica gli esiti parziali e l’impossibilità di recupero.",
  "category": "files",
  "articleSlug": "trash-delete-selected-permanently",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts e apps/api/src/lib/files/purge.ts il 2026-10-14. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "eliminare definitivamente elementi scelti cestino",
    "Conservazione e pulizia degli elementi eliminati",
    "Guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "e0080d47ac0b0a8ea8ceb3c83e30dd897288a539b29e9d71d8095dc60d3f1cb0"
}
---
**Elimina definitivamente** rimuove gli elementi principali scelti nel cestino e i byte memorizzati. L’operazione è irreversibile e una cartella grande può essere svuotata attraverso più richieste limitate prima che la sua riga scompaia.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi adattato al tema: scegli gli elementi principali nel cestino, leggi l’avviso di eliminazione definitiva, segui l’avanzamento e controlla gli esiti completi o parziali." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema mette in evidenza la conferma irreversibile e la possibilità di un avanzamento parziale per le cartelle. <a class="workflow-map-full" href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri **File** e scegli **Eliminati**. Verifica che ogni riga scelta sia un elemento eliminato di primo livello; gli elementi inclusi in una cartella eliminata vengono gestiti tramite la cartella stessa.
2. Scegli i file e le cartelle di cui non hai bisogno. Confronta i conteggi separati di file e cartelle nella conferma e annota il numero di eventuali file associati alle Live Photo.
3. Scegli **Elimina definitivamente**. Leggi `This cannot be undone.` L’eliminazione definitiva di una cartella scelta rimuove anche tutto ciò che contiene ancora.
4. Conferma **Elimina definitivamente** una volta sola. Le rimozioni definitive dei singoli file vengono eseguite con una concorrenza limitata. Per le cartelle può apparire `N files removed so far…` mentre proseguono i passaggi ripetuti sul server.
5. Per interrompere una lunga operazione di eliminazione definitiva, usa l’azione di annullamento nella finestra di avanzamento. Le richieste già in corso possono comunque completarsi e una cartella parzialmente svuotata rimane negli elementi eliminati.
6. Leggi la notifica del risultato prima di scegliere altro. Distingue gli elementi completati, quelli non eliminati, le cartelle incomplete e i file già rimossi prima di un errore o dell’annullamento.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vista degli elementi eliminati con una cartella di una vecchia campagna, un archivio ZIP e un PNG di rendering sotto l’avviso sull’uso dello spazio." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Gli elementi eliminati restano visibili e occupano spazio fino al termine della rimozione definitiva. <a href="/screenshots/deleted-items-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

**Motivi comuni di rifiuto.** File bloccati, elementi contenuti bloccati, ambito nascosto, assenza del permesso di eliminazione, una cartella eliminata come parte di un’altra o un membro vincolato all’interno della cartella possono impedire la rimozione definitiva. In quest’ultimo caso, modifica l’accesso alla cartella del membro prima di ripetere.

## Risultato previsto

Le righe dei file eliminati definitivamente e le cartelle principali completamente svuotate scompaiono dagli elementi eliminati e non possono essere ripristinate. Ogni elemento principale annullato, incompleto o rifiutato resta visibile con il contenuto rimasto, per verificarne l’esito esatto.

## Guide correlate

- [Controllare gli elementi eliminati](/files/review-deleted-items)
- [Ripristinare invece un elemento eliminato](/files/restore-deleted)
