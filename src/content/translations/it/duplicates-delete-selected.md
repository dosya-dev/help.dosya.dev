---
{
  "articleId": "hc-duplicates-delete-selected",
  "locale": "it",
  "revision": 1,
  "title": "Eliminare le copie duplicate selezionate",
  "summary": "Scegli le copie esatte, conserva il file cloud giusto, interpreta il totale recuperabile e sposta nel cestino dello spazio di lavoro solo i duplicati consentiti, che potrai ripristinare.",
  "category": "files",
  "articleSlug": "duplicates-delete-selected",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato nel codice il 2026-10-14 rispetto a apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts, apps/api/src/pages/api/duplicates.ts, apps/api/src/lib/duplicates/group.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/repo/file-trash-many.ts e apps/web/src/pages/files.tsx. Verificati etichette esatte, ordinamento per data più recente, limite di 100 gruppi mostrati, blocchi di richieste da 500 file, rifiuti per permessi e blocchi, comportamento dei lotti parziali, eliminazione reversibile, revoca delle condivisioni e spazio ancora occupato. Solo evidenze del repository locale; nessun file di produzione è stato eliminato.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "eliminare duplicati selezionati",
    "pulizia file duplicati",
    "aiuto dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "34254838c77b9051f1f536d88c8fea1bbfc53c64ea2403daf4b75c76d6709181"
}
---
La pagina Duplicati raggruppa i file con contenuto identico, ma non decide quale copia sia importante. Controlla nomi, cartelle, informazioni su chi li ha caricati e date di creazione prima di spostare qualcosa. L’indicatore **più nuovo** descrive il valore `created_at` più recente, non il nome migliore, la cartella preferita o il documento modificato più di recente.

<figure class="help-screenshot"><a href="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp" alt="Schema di pulizia duplicati: verifica della copia da conservare, scelta delle copie, avviso per tutte le copie e arrivo dei file nel cestino dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Scegli una copia da conservare in ogni gruppo con contenuto identico, controlla l’avviso per i gruppi interamente selezionati e verifica che le copie previste lascino l’elenco dei file attivi. <a href="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Apri **Duplicati** nello spazio di lavoro corretto. Usa il pulsante cartella su ogni riga candidata per verificare dove si trova la copia; apre la cartella che la contiene o **File** per un elemento alla radice.
2. Scegli manualmente le copie quando posizione o nome determinano quale conservare. Per mantenere la più recente per data di creazione in un gruppo, scegli **Tutti tranne il più recente** del gruppo. Il controllo della pagina applica la stessa scelta a ogni gruppo mostrato.
3. Controlla di nuovo la selezione. **Pulisci** la rimuove. È consentito scegliere la riga contrassegnata **più nuovo**, quindi non considerare la scelta automatica una protezione contro l’eliminazione della copia sbagliata.
4. Scegli **Sposta nel cestino: _N_**. Il titolo di conferma ripete il numero di file selezionati e mostra il totale di byte recuperabili dei gruppi selezionati.
5. Fermati se il messaggio rosso dice **In _N_ gruppi hai selezionato TUTTE le copie: nessuna copia di questi file resterà fuori dal cestino.** Deseleziona almeno una riga in ogni gruppo interessato, a meno che tu non voglia rimuovere intenzionalmente tutte le copie attive.
6. Scegli **Sposta nel cestino**. Il browser invia fino a 500 ID file per richiesta e divide una selezione maggiore in richieste sequenziali. Attendi il risultato prima di cambiare pagina.
7. Riapri **Duplicati** e **File → Eliminato** per verificare cosa è stato spostato. Il messaggio di successo web è **Spostato nel Cestino** e riporta il numero selezionato.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Gruppo di duplicati esatti in dosya con caselle, indicatore del più recente, link alle cartelle e date e ore per scegliere la copia da conservare." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vista del gruppo fornisce gli elementi per conservare la copia corretta; i soli byte identici non identificano posizione o nome utili. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

L’azione è un’eliminazione reversibile. Le righe scelte lasciano le cartelle ordinarie, i link di condivisione diretti vengono revocati e i file restano recuperabili in **Eliminato** fino all’eliminazione definitiva manuale o programmata. Continuano a occupare spazio nel cestino. La frase di conferma **Recupererai _X_** descrive i byte duplicati recuperabili dopo l’eliminazione definitiva; spostarli nel cestino non riduce subito l’utilizzo dello spazio di lavoro.

Il server applica il ruolo a ogni file. **Elimina qualsiasi file** copre ogni copia visibile; **Elimina i tuoi file** copre solo i caricamenti del membro attuale. La schermata Duplicati può comunque permettere a un membro limitato ai propri file di scegliere la riga di un collega e la notifica di successo usa il numero richiesto invece di quello spostato dall’API. Verifica sempre l’elenco dopo una pulizia con proprietari diversi.

Un lotto viene rifiutato se un file attivo visibile ha un proprio blocco: `This file is locked and cannot be deleted`. Una cartella superiore protetta da password e non sbloccata rifiuta la richiesta con `This file is inside a locked folder. Unlock the folder to delete it.` Un membro limitato a una cartella non può inviare ID fuori dal sottoalbero assegnato. Gli elementi nascosti vengono esclusi senza avviso per chi non può vederli.

Se un blocco successivo da 500 file fallisce, i file dei blocchi precedenti possono essere già nel cestino. La pagina mostra **Impossibile eliminare** e aggiorna i dati; confronta **Eliminato** con i gruppi rimasti invece di ripetere l’intera selezione. Il ripristino restituisce le righe dei file ma non ricrea i link di condivisione revocati.

## Risultato previsto

Solo i file ammessi dai controlli di permesso e protezione vengono spostati in **Eliminato**. Almeno una copia verificata rimane in ogni gruppo previsto, la pagina Duplicati ricalcola i totali e lo spazio occupato diminuisce solo dopo l’eliminazione definitiva.

## Guide correlate

- [Esaminare i duplicati esatti](/files/review-duplicates)
- [Ripristinare i file eliminati](/files/restore-deleted)
