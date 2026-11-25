---
{
  "articleId": "hc-workspace-storage-verify-cleanup",
  "locale": "it",
  "revision": 1,
  "title": "Verificare lo spazio di archiviazione dopo la pulizia",
  "summary": "Verifica che la rimozione definitiva liberi spazio di archiviazione nello spazio di lavoro, distingui cestino e rimozione definitiva e confronta i byte dopo versioni e attività contemporanee.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-verify-cleanup",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/api/src/lib/files/purge.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/files/prune-versions.ts, apps/web/src/pages/dashboard.tsx e apps/api/src/lib/upload/measured-quota.ts. Nessun file di produzione è stato eliminato.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "spazio di lavoro verificare pulizia archiviazione",
    "controlli spazio di archiviazione dello spazio di lavoro",
    "guida di dosya",
    "spazio di archiviazione cloud per team"
  ],
  "sourceRevision": 5,
  "sourceHash": "b517d8b947873c2755977a7a7b4c9e612a502cf18f0a749426800ac81a224986"
}
---
Spostare un file nel cestino non riduce `storage_used_bytes`. Lo spazio torna disponibile solo quando l'oggetto archiviato e le versioni conteggiate vengono eliminati definitivamente, un'operazione irreversibile.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: utilizzo iniziale, spazio invariato dopo il cestino, eliminazione definitiva irreversibile e confronto dei byte aggiornati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Annota il valore iniziale, elimina definitivamente solo gli elementi del cestino esaminati e confronta i totali aggiornati con i byte rimossi e le modifiche contemporanee. <a class="workflow-map-full" href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Scegli solo elementi eliminabili e annota le dimensioni di file e versioni prima di agire.
- Metti in pausa o considera caricamenti, copie, importazioni e creazione di versioni durante la misurazione.
- Dopo l'eliminazione definitiva non puoi ripristinare file, versioni, contesto di condivisione, commenti o cronologia correlata.

## Passaggi

1. Apri la vista dello spazio di archiviazione dello spazio di lavoro interessato e annota i byte usati prima della pulizia.
2. Sposta l'elemento scelto nel cestino e verifica che il valore usato non diminuisca in questa fase.
3. Controlla di nuovo la selezione nel cestino, incluse le cartelle e ogni file o versione salvata al loro interno.
4. Scegli l'eliminazione definitiva o lo svuotamento del cestino e conferma l'avviso di irreversibilità.
5. Attendi il completamento della rimozione definitiva e dell'aggiornamento del contatore, poi aggiorna le viste dello spazio di lavoro e dell'account.
6. Sottrai il nuovo valore da quello iniziale e confronta il risultato con i byte rimossi e le eventuali modifiche contemporanee allo spazio.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Riferimento per “Verificare lo spazio di archiviazione dopo la pulizia”: ripartizione dosya della capacità usata e disponibile nello spazio di lavoro." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Verificare lo spazio di archiviazione dopo la pulizia”: ripartizione dosya della capacità usata e disponibile nello spazio di lavoro. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa libera spazio

Il cestino conserva i contenuti per il recupero e continua quindi a essere conteggiato. La rimozione definitiva elimina oggetti archiviati, righe dei file e versioni pertinenti, poi riduce il contatore dello spazio di lavoro senza scendere sotto zero. Anche la pulizia delle versioni in base alla conservazione può liberare byte separatamente.

Un totale visualizzato può essere arrotondato e le indicazioni di quota preliminari nella cache possono ritardare fino a circa 60 secondi. Per un confronto preciso usa dimensioni esatte e un periodo senza attività.

## Risultato previsto

Il contatore usato resta invariato dopo lo spostamento nel cestino, diminuisce solo dopo l'eliminazione definitiva e la differenza misurata è spiegabile con le versioni eliminate e le eventuali scritture contemporanee.

## Risoluzione dei problemi

**L'utilizzo non è cambiato.** Verifica che l'elemento sia stato eliminato definitivamente e non lasciato nel cestino, poi aggiorna dopo l'intervallo della cache della quota.

**La riduzione è inferiore alla dimensione visibile del file.** Controlla se restano versioni o contenuti della cartella e se ci sono stati nuovi caricamenti.

**La riduzione è maggiore del previsto.** La pulizia delle versioni o quella di un altro amministratore può essere avvenuta contemporaneamente; usa orari delle attività e record esatti degli elementi.

## Guide correlate

- [Controllare l'allocazione dello spazio](/workspaces/storage-allocation)
- [Capire l'utilizzo dello spazio](/uploading/storage-usage)
