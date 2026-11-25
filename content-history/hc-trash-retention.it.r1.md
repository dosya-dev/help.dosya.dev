---
{
  "articleId": "hc-trash-retention",
  "locale": "it",
  "revision": 1,
  "title": "Capire la conservazione automatica nel cestino",
  "summary": "Scopri quando il cestino cloud gratuito o a pagamento diventa idoneo alla pulizia definitiva quotidiana, come i cambi di piano influiscono su tempi e spazio e quando termina il recupero.",
  "category": "files",
  "articleSlug": "trash-retention",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato il 2026-10-14 rispetto a apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.unit.test.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/files/purge.ts, apps/cron/src/index.ts, apps/cron/wrangler.jsonc, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts e apps/api/src/pages/api/folders/[id]/index.ts. Verificati intervalli di 7/30 giorni secondo il piano effettivo del proprietario, pulizia quotidiana in gruppi limitati, controllo del ripristino concorrente, rimozione delle cartelle vuote dalle foglie, comportamento della quota, pulizia manuale irreversibile e limiti del ripristino. Solo codice e test locali; l’esecuzione pianificata in produzione non è stata osservata.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "conservazione cestino",
    "cestino e ripristino",
    "guida dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "16a481ec0ee6894eda964c30d30bc98b50d622af3e8cdc8bac3526d10b8c726e"
}
---
dosya elimina definitivamente il contenuto vecchio nel cestino secondo il piano effettivo del proprietario dello spazio di lavoro: sette giorni per il piano gratuito e 30 per quelli a pagamento. L’età parte dall’ora `deleted_at` di ogni elemento. La pulizia impedisce il recupero; il cestino non è un livello di archiviazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-retention-workflow-map-2026-10-14.webp" alt="Cronologia di conservazione del cestino: idoneità dopo sette giorni nel piano Free, 30 nei piani a pagamento, pulizia quotidiana e fine del ripristino." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa il piano effettivo del proprietario e l’ora di eliminazione registrata per stimare l’idoneità, poi ripristina prima che la pulizia quotidiana applicabile possa rimuovere definitivamente l’elemento. <a class="workflow-map-full" href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **File → Eliminati** nello spazio di lavoro corretto. La voce nella barra laterale richiede **Elimina i tuoi file** o **Elimina qualsiasi file**.
2. Usa la vista elenco e trova la data **Eliminati**. In **Colonne**, attiva **Date esatte** se un valore relativo non è abbastanza preciso.
3. Individua il piano effettivo del proprietario dello spazio di lavoro, inclusi stato dell’abbonamento e periodo di tolleranza. Un piano a pagamento attualmente effettivo usa 30 giorni; un proprietario valutato come gratuito ne usa sette.
4. Conta dall’ora di eliminazione registrata. Il server seleziona righe più vecchie della soglia applicabile, quindi l’elemento diventa idoneo dopo l’intero intervallo di sette o 30 giorni, non all’inizio di quel giorno di calendario.
5. Ripristina ciò che serve prima dell’idoneità. Scegli **Ripristina** su un file o una cartella radice nel cestino. Il ripristino mantiene l’uso dello spazio perché il cestino non ha mai smesso di conteggiare quei byte.
6. Se devi recuperare subito spazio e i dati sono sacrificabili, scegli **Elimina definitivamente**, leggi la conferma e procedi solo se hai una copia indipendente. La pulizia manuale può terminare il recupero prima della finestra automatica.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vista Deleted di dosya per controllare l’ora di eliminazione prima della pulizia prevista dal piano." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La data e ora di eliminazione avviano il periodo di conservazione; modifica, caricamento e ultima visualizzazione del file non determinano la scadenza della pulizia. <a href="/screenshots/deleted-items-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Lo scheduler di produzione avvia ogni giorno la pulizia del cestino. L’idoneità non promette l’eliminazione a un minuto preciso: il processo lavora in gruppi limitati, riprova gli errori nelle esecuzioni successive e può lasciare arretrati. Considera la durata del piano l’ultima finestra sicura per il ripristino, non un periodo di tolleranza garantito oltre essa.

Il piano viene valutato durante la pulizia. Una disdetta ancora nel periodo di tolleranza riconosciuto resta effettivamente a pagamento. Quando il proprietario è effettivamente gratuito, il contenuto già nel cestino da oltre sette giorni può essere idoneo alla successiva esecuzione anche se eliminato durante un abbonamento a pagamento. Passare a un piano superiore può applicare la finestra di 30 giorni alle righe non ancora eliminate definitivamente, ma non recupera oggetti già rimossi.

I file vengono ricontrollati subito prima della pulizia definitiva. Se un ripristino prevale nella concorrenza e la riga non è più nel cestino, la pulizia la salta. L’eliminazione definitiva rimuove dati dei file, versioni conservate e metadati associati tramite il percorso condiviso, riduce lo spazio conteggiato e non può ricreare link di condivisione revocati dall’eliminazione iniziale.

Le cartelle sono rimosse solo dopo il contenuto. Il processo automatico elimina prima le foglie vuote idonee, quindi una struttura profonda nel cestino può scomparire in esecuzioni quotidiane successive. Una cartella usata come radice assegnata a un membro viene volutamente conservata invece di cambiare il suo ambito senza avviso. Le chiavi API limitate alla cartella vengono rimosse quando la cartella idonea è infine eliminata definitivamente.

Il banner dell’attuale pagina Eliminati indica che gli elementi nel cestino continuano a usare spazio di archiviazione. Se lo spazio di lavoro è pieno, aspettare la conservazione lascia occupata la quota finché la pulizia non riesce; l’eliminazione definitiva è il modo controllato dall’utente per liberarla prima.

## Risultato previsto

Il cestino di un proprietario gratuito diventa idoneo dopo sette giorni e quello a pagamento dopo 30; un processo quotidiano a gruppi limitati rimuove poi definitivamente il contenuto scaduto. Prima della pulizia, i membri autorizzati possono ripristinare senza un secondo addebito di quota.

## Guide correlate

- [Ripristinare elementi eliminati](/files/restore-deleted)
- [Eliminare definitivamente i file](/files/permanently-delete-files)
