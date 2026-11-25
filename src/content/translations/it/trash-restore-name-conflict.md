---
{
  "articleId": "hc-trash-restore-name-conflict",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere un conflitto di nomi durante il ripristino",
  "summary": "Risolvi i conflitti di nomi durante il ripristino dei file, scopri come vengono numerate le cartelle radice e verifica la destinazione senza sovrascrivere altri elementi.",
  "category": "files",
  "articleSlug": "trash-restore-name-conflict",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts e apps/api/src/lib/files/purge.ts il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione. Controllo mirato del codice il 2026-10-23: verificati il controllo preliminare dei file e la gestione alternativa del vincolo di unicità in apps/api/src/pages/api/files/[id]/index.ts, il rifiuto transazionale del sottoalbero e l'assegnazione del nome alla cartella radice in apps/api/src/pages/api/folders/[id]/index.ts, e i test sui conflitti di nomi nel ripristino; corretta l'affermazione obsoleta sulla coesistenza di nomi uguali. Conservata la data originale di revisione dell'intero articolo; nessuna azione in produzione. Controllo mirato del codice il 2026-10-23: verificata l'assegnazione di un nome disponibile alla radice in apps/api/src/lib/folder-trash.ts, apps/api/src/lib/workspace-do/repo/folders.ts e folder-trash.unit.test.ts, relativo al cestino: la ricerca del suffisso inizia da (2), non da (1); corretti entrambi gli esempi. Conservata la data originale di revisione dell'intero articolo; nessuna azione in produzione.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "conflitto nomi ripristino cestino",
    "Conservazione e pulizia degli elementi eliminati",
    "Guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "820fce3cfdc591cfccf171eea6a55fe5a5bff19d9d8e32016ed0f5a355a27190"
}
---
Il ripristino varia in base al tipo di elemento. Il ripristino di un file viene rifiutato con `409 name_conflict` se nella destinazione esiste un file attivo con lo stesso nome; nessuno dei due file viene sostituito o rinominato automaticamente. Alla cartella radice viene assegnato un nome disponibile, come `Photos (2)`, ma un file in conflitto nel sottoalbero da ripristinare può comunque bloccare l'intero ripristino.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi adattato al tema: identificare un file o una cartella eliminati, controllare la destinazione, ripristinarli e leggere il nome risultante." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema distingue la ridenominazione automatica delle cartelle dal percorso di ripristino dei file. <a class="workflow-map-full" href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. In **Eliminato**, verifica se l'elemento è un file o una cartella. Confronta date e dettagli prima di intervenire su un nome ripetuto.
2. Controlla la destinazione originale, se la conosci. Se esiste già una cartella con il nome desiderato, quella ripristinata riceverà il primo nome numerato disponibile.
3. Scegli **Ripristina** sulla singola riga. Ti serve il permesso applicabile per eliminare i propri elementi o quelli di chiunque, perché l'indirizzo del servizio di ripristino usa gli stessi controlli sui ruoli.
4. Per una cartella, leggi il nome restituito nella notifica. dosya usa il nome finale scelto dal server invece del nome non aggiornato nella riga del cestino.
5. Se il ripristino di un file segnala che il nome esiste già, lascia il file eliminato nel cestino ed esamina l'elemento attivo nella destinazione. Rinomina o sposta il file attivo in conflitto solo dopo averne verificato l'identità, quindi riprova a ripristinare. Anche il ripristino di una cartella può segnalare un conflitto di nomi di file nel suo sottoalbero; in tal caso l'intero sottoalbero rimane nel cestino.
6. Rinomina o sposta un elemento ripristinato solo dopo aver verificato di quale elemento si tratta. I nomi dei file possono contenere fino a 255 caratteri; quelli delle cartelle fino a 100 e devono rimanere un unico segmento del percorso.

**Altri ostacoli al ripristino.** Il ripristino di un file la cui cartella è ancora nel cestino non riesce e restituisce `This file's folder is in the trash - restore the folder first`. Una cartella eliminata come parte di un'altra deve essere ripristinata tramite la cartella radice eliminata che la contiene.

## Risultato previsto

Una cartella radice può essere ripristinata con un nome disponibile, come `Name (2)`. Un conflitto con un file attivo dallo stesso nome viene segnalato, senza creare nomi duplicati o sovrascrivere i dati; risolvi il conflitto sull'elemento attivo corretto prima di riprovare e verifica la destinazione finale del ripristino.

## Guide correlate

- [Esaminare gli elementi eliminati prima del ripristino](/files/review-deleted-items)
- [Ripristinare file e cartelle eliminati](/files/restore-deleted)
