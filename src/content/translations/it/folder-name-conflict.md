---
{
  "articleId": "hc-folder-name-conflict",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere un conflitto tra nomi di cartelle",
  "summary": "Risolvi i conflitti di nome durante creazione, rinomina, spostamento o ripristino scegliendo un nome univoco e verificando i suffissi automatici di ripristino di dosya.",
  "category": "files",
  "articleSlug": "folder-name-conflict",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/folders/[id]/rename.ts, apps/api/src/pages/api/folders/[id]/move.ts, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/migrations/0068_folders_unique_root.sql, apps/api/src/lib/repo/repo-d1/folders.ts, apps/api/src/lib/workspace-do/schema/002_tree.ts, apps/api/src/lib/workspace-do/repo/folders.ts, apps/api/src/lib/folder-trash.ts e ai relativi test sui conflitti. Il comportamento in produzione non è stato provato durante questo aggiornamento della documentazione.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "conflitto nomi cartelle",
    "gestione cartelle",
    "guida dosya",
    "spazio di archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "c45809f9d106ba61be942a9ad5bace1ae20c453e3c3f4e1a59c44ecd682cdfbb"
}
---
dosya consente una sola cartella attiva con un dato nome nella stessa cartella superiore. Creazione, rinomina, spostamento e ripristino risolvono i conflitti in modo diverso: la soluzione dipende dall’azione che ha prodotto il messaggio.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" alt="Schema dei conflitti tra cartelle in creazione, rinomina, spostamento e ripristino degli elementi eliminati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La creazione riusa un percorso esistente, rinomina e spostamento rifiutano un conflitto e il ripristino sceglie un nome numerato disponibile. <a class="workflow-map-full" href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Confronta l’intero percorso di navigazione. Sono consentiti nomi identici sotto cartelle superiori diverse.
- I nomi delle cartelle vengono privati degli spazi iniziali e finali, sono limitati a 100 caratteri e non possono essere `.`, `..`, contenere `/` o `\`, né includere caratteri di controllo.
- Un campo di creazione accetta un percorso fino a 500 caratteri. Barre e barre inverse separano il percorso in segmenti di cartella anziché far parte del nome.
- Sul server il confronto tra cartelle allo stesso livello usa `BINARY` di SQLite, che distingue maiuscole e minuscole. `Foo` e `foo` sono nomi distinti: controlla anche le maiuscole per capire quale cartella causa il conflitto.

## Passaggi

1. Individua l’azione e applica la sua regola:
   - **Creazione di una cartella:** inserire un percorso esistente restituisce l’ultima cartella esistente. `created_count` può essere zero; non viene creato un duplicato.
   - **Rinomina:** dosya rifiuta la modifica con **A folder with this name already exists in this folder**.
   - **Spostamento in una cartella:** dosya lascia l’origine invariata e restituisce **A folder with this name already exists in the target folder**.
   - **Ripristino:** dosya ripristina automaticamente con il nome originale, poi `name (2)`, `name (3)`, fino a `name (99)`; in caso di un numero eccezionale di conflitti usa un suffisso con data e ora.
2. Se rinomina o spostamento sono rifiutati, apri la cartella superiore di destinazione e decidi quale cartella deve mantenere il nome desiderato.
3. Rinomina una cartella con un nome univoco significativo. Evita testo temporaneo separato da barre: la rinomina accetta un solo segmento.
4. Riprova lo spostamento o la rinomina originali e aggiorna la cartella superiore.
5. Dopo il ripristino, leggi il nome effettivo nel messaggio **Ripristinato** e usalo per individuare la struttura recuperata.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Selettore dosya con nomi delle cartelle visibili prima di risolvere un conflitto nella cartella superiore di destinazione." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Controlla la destinazione stessa prima di cambiare nomi: una cartella con nome simile altrove non causa questo conflitto. <a href="/screenshots/move-file-picker-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La cartella superiore contiene una sola voce attiva per nome. Una rinomina o uno spostamento rifiutati non cambiano nulla. Riutilizzare un percorso conserva cartella e contenuto esistenti. Il ripristino mantiene intatta la struttura recuperata e assegna solo alla radice un nome libero allo stesso livello.

## Risoluzione dei problemi

- **La creazione segnala che una cartella esiste dopo una richiesta contemporanea.** Una rara situazione di concorrenza può restituire **A folder named “…” already exists here**. Aggiorna la pagina; se il percorso desiderato esiste, aprilo invece di crearlo di nuovo.
- **Il nome viene rifiutato prima della verifica del conflitto.** Attieniti a **Inserisci un nome.**, **Name too long (max 100)**, **Il nome contiene caratteri non validi** o i messaggi equivalenti per il percorso di creazione che indicano il segmento problematico.
- **Lo spostamento fallisce ancora dopo aver rinominato la destinazione.** Verifica che l’origine non venga spostata dentro se stessa o una sua sottocartella e che il selettore abbia aggiornato l’albero delle cartelle.
- **Il ripristino ha usato la radice dello spazio di lavoro.** La cartella superiore originale è ancora eliminata o non esiste più. Ripristinala o ricreala, poi sposta lì la cartella recuperata.

## Guide correlate

- [Organizzare i file](/files/organize-files)
- [Spostare e rinominare i file](/files/move-and-rename)
