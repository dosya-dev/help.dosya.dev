---
{
  "articleId": "hc-trash-verify-storage-release",
  "locale": "it",
  "revision": 1,
  "title": "Verificare lo spazio dopo l’eliminazione definitiva",
  "summary": "Verifica che il cestino occupi spazio, elimina definitivamente un elemento noto, attendi l’invalidazione della cache della quota di 60 secondi e controlla i byte liberati.",
  "category": "files",
  "articleSlug": "trash-verify-storage-release",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts e apps/api/src/lib/files/purge.ts il 2026-10-14. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "verificare spazio liberato cestino",
    "Conservazione e pulizia degli elementi eliminati",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9902e4d11586814e0eae042456f9c9bc58e83534eec3de3c25b428293cdbcbc1"
}
---
Spostare i contenuti in Eliminati non riduce `storage_used_bytes`. Solo una rimozione definitiva completata elimina i byte dei file conservati e li sottrae dal conteggio dello spazio di lavoro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi adattato al tema: registra lo spazio, elimina definitivamente un elemento noto, attendi il completamento e verifica la quota liberata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La verifica dello spazio inizia prima dell’operazione irreversibile e tiene conto dei dati sulla quota memorizzati nella cache. <a class="workflow-map-full" href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Annota lo spazio di archiviazione dello spazio di lavoro e la dimensione in byte di un file eliminato di cui non hai bisogno. La dimensione mostrata per una cartella può comprendere molti elementi al suo interno, quindi un singolo file rende più chiara la verifica.
2. Verifica che l’elemento sia già in **Eliminati**. Il banner indica: `Items in the trash still count against your storage. Delete them permanently to free up space.`
3. Scegli **Elimina definitivamente**, leggi l’avviso che indica che non è possibile annullare l’operazione e conferma. Non usare questo test sull’unica copia di contenuti necessari.
4. Attendi la notifica di successo o di risultato parziale. Per una cartella grande, l’operazione può essere accettata ma ancora incompleta e deve terminare tutti i passaggi prima che tutti i byte siano rimossi.
5. Aggiorna la visualizzazione dello spazio dopo il completamento della rimozione definitiva. Il server invalida la quota dello spazio di lavoro nella cache; altrimenti i valori della quota nella cache restano validi per 60 secondi.
6. Confronta il nuovo valore tenendo conto di altri caricamenti, ripristini, modifiche alle versioni o rimozioni definitive simultanee avvenuti durante il test. Usa i byte esatti dell’elemento se il numero arrotondato nell’interfaccia non cambia visibilmente.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Pagina degli elementi eliminati con un avviso che spiega che il cestino occupa spazio e deve essere svuotato definitivamente per liberarlo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Il banner del prodotto indica la regola sulla quota che questa verifica controlla. <a href="/screenshots/deleted-items-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

**Lo spazio occupato dalle versioni conta.** La rimozione definitiva di un file elimina la sua riga e tutti gli oggetti delle versioni memorizzate per quel file. Lo spazio liberato può quindi superare la dimensione della versione corrente mostrata nell’elenco. Una rimozione definitiva di una cartella non riuscita o annullata può aver già liberato alcuni byte e lasciato il resto nel cestino.

## Risultato previsto

Dopo il completamento dell’eliminazione definitiva e l’aggiornamento dei dati, lo spazio conteggiato non include più il file rimosso e le sue versioni. La sola eliminazione temporanea non produce alcuna riduzione e gli esiti parziali per le cartelle liberano solo ciò che è stato effettivamente rimosso.

## Guide correlate

- [Controllare cosa rimane negli elementi eliminati](/files/review-deleted-items)
- [Ripristinare i contenuti invece di liberare lo spazio occupato](/files/restore-deleted)
