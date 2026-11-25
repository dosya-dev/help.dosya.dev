---
{
  "articleId": "hc-review-deleted-items",
  "locale": "it",
  "revision": 1,
  "title": "Controllare gli elementi eliminati prima della pulizia",
  "summary": "Esamina nomi, date di eliminazione, cartelle, permessi e spazio occupato in Eliminati prima di scegliere ripristino o pulizia definitiva.",
  "category": "files",
  "articleSlug": "review-deleted-items",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Fonti verificate il 2026-10-14 rispetto a apps/web/src/components/files-sidebar.tsx, apps/web/src/pages/files.tsx, apps/web/src/lib/file-columns.tsx, apps/api/src/pages/api/files/index.ts, apps/api/src/lib/listing/folder-listing-core.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts e apps/web/src/lib/folder-purge.ts. Verificati visibilità di Eliminati, paginazione solo dei file con 100 predefiniti e massimo 500, cartelle del cestino recuperate separatamente, colonna della data, navigazione delle cartelle principali nel cestino, controlli contestuali, permessi ed esiti di ripristino/rimozione, avviso sulla quota, conferme esatte e rimozione delle cartelle in passaggi limitati. Solo revisione locale di fonti e interfaccia; il cestino in produzione non è stato modificato.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "controllare elementi eliminati",
    "cestino e ripristino",
    "guida dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "ed5ceff04228481100f1fa2499247073d4d2feb05e24b416563bfe9869bcbe04"
}
---
Usa **Eliminati** per decidere prima di ripristinare o rimuovere definitivamente. I byte nel cestino occupano ancora spazio di archiviazione dello spazio di lavoro, ma la possibilità di recupero scompare dopo la rimozione definitiva.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-light-href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" alt="Mappa di revisione degli elementi eliminati: scelta dello spazio di lavoro, controllo delle date, navigazione nel cestino e scelta tra ripristino ed eliminazione definitiva." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Controlla lo spazio di lavoro e la cartella principale del cestino, mostra le date esatte quando servono e distingui il ripristino dalla rimozione irreversibile. <a class="workflow-map-full" href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-light-href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Scegli lo spazio di lavoro, apri **File**, poi **Eliminati** nella barra laterale. La voce appare solo a un ruolo con **Elimina i tuoi file** o **Elimina qualsiasi file**, perché gli stessi permessi regolano ripristino e rimozione definitiva.
2. Passa alla vista elenco se le date sono importanti. In Eliminati la normale colonna **Modificato** diventa la colonna obbligatoria **Eliminati** e mostra `deleted_at`. Apri **Colonne** e attiva **Date esatte** per mostrare data e ora locali complete invece di un valore relativo.
3. Usa **Cerca file…** e l’ordinamento **Recenti** o **Più vecchi** per restringere l’elenco attuale. Il valore predefinito di 100 e il massimo di 500 per pagina valgono solo per i file. Le cartelle nel cestino sono recuperate separatamente e non sono divise da quel limite: controlla le pagine successive per altri file prima di concludere che un elemento manchi.
4. Apri una cartella nel cestino per esaminarne il contenuto. Ogni riga cartella offre **Apri** e **Info**. Solo una cartella principale nel cestino su cui il ruolo può agire offre anche **Ripristina** e **Elimina definitivamente**; un elemento interno eliminato con essa va gestito tramite la cartella principale.
5. Fai clic destro su un file nel cestino e controlla il menu in base ai permessi. Un file che puoi ripristinare o rimuovere definitivamente mostra solo **Ripristina** e **Elimina definitivamente**. Uno su cui non puoi agire mostra solo **Info**. Le righe nel cestino non aprono il normale visualizzatore o pannello dettagli e non offrono rinomina, spostamento, condivisione, download, blocco o occultamento.
6. Per recuperare scegli **Ripristina**. Un file la cui cartella è ancora nel cestino restituisce `This file's folder is in the trash - restore the folder first`. Una cartella ripristinata torna nella precedente cartella superiore attiva quando disponibile; se anche quella manca, il messaggio web spiega che è tornata alla radice dello spazio di lavoro.
7. Per la pulizia seleziona solo righe verificate e scegli **Elimina definitivamente**. Leggi **Azione irreversibile.** Una cartella selezionata include ogni file e sottocartella al suo interno.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vista Deleted di dosya con file e cartelle nel cestino pronti per controllare le date, ripristinare o eliminare definitivamente." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La vista Deleted limita i controlli dei file a ispezione, ripristino o rimozione definitiva secondo i permessi, mentre le cartelle restano esplorabili. <a href="/screenshots/deleted-items-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Un ruolo con **Elimina i tuoi file** può agire solo sui file caricati e sulle cartelle create da quel membro; **Elimina qualsiasi file** copre gli elementi altrui. I contenuti nascosti restano soggetti alle relative regole di visibilità. Un membro limitato a una cartella non può aprire Eliminati e riceve `Trash is not available to a folder-confined member`. `You don't have permission to restore this file` o il messaggio equivalente per le cartelle indica un problema di ruolo o proprietà.

L’eliminazione definitiva di un file rimuove oggetti e metadati salvati e libera i byte conteggiati. Una cartella grande viene svuotata con richieste ripetute limitate; la finestra indica i file già rimossi e l’annullamento ferma l’avvio di nuove richieste dopo che quelle in corso terminano. Una cartella parzialmente svuotata resta nel cestino e può richiedere un altro passaggio. Un solo passaggio completato non dimostra che l’intera struttura sia stata rimossa.

Il banner indica: **Gli elementi nel cestino occupano ancora spazio di archiviazione. Eliminali definitivamente per liberare spazio.** Il ripristino non richiede quota aggiuntiva perché i byte sono stati conteggiati per tutto il tempo nel cestino. I file ripristinati mantengono stato nascosto e blocco; i link revocati con l’eliminazione iniziale non vengono ricreati.

Se non c’è nulla, lo stato vuoto esatto è **Il cestino è vuoto**. Se manca una riga attesa, controlla spazio di lavoro, permesso di proprietà, ambito delle cartelle, visibilità dei nascosti, testo di ricerca, pagina e possibile rimozione per scadenza della conservazione.

## Risultato previsto

Puoi identificare ogni candidato per nome, data di eliminazione, cartella nel cestino e azione consentita prima della pulizia. I record ripristinati tornano in una posizione attiva; quelli eliminati definitivamente e i loro byte vengono rimossi senza possibilità di recupero.

## Guide correlate

- [Ripristinare elementi eliminati](/files/restore-deleted)
- [Eliminare definitivamente file](/files/permanently-delete-files)
