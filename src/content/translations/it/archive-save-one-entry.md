---
{
  "articleId": "hc-archive-save-one-entry",
  "locale": "it",
  "revision": 1,
  "title": "Salvare un solo elemento dell'archivio in dosya",
  "summary": "Salva un elemento idoneo dell'archivio come file indipendente in dosya, verificando destinazione, quota, limite di 4 GiB, permessi ed eventuali effetti parziali.",
  "category": "files",
  "articleSlug": "archive-save-one-entry",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/pages/api/files/[id]/archive/save.ts, apps/api/src/lib/container/refusals.ts, apps/web/src/components/folder-picker-dialog.tsx e apps/api/src/lib/ingest/register.ts. Il salvataggio in produzione non è stato verificato nuovamente.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "salvare un elemento dell'archivio",
    "ispezione ed estrazione di un archivio",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "290bd67fc61144cc4853e4366ea831c1f5b1f3da98a55992c6b50c11aa42e129"
}
---
**Salva su dosya** copia un elemento dell'archivio in un nuovo file indipendente nel cloud. Il contenitore originale rimane intatto e il nuovo file occupa spazio di archiviazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" alt="Salvataggio da archivio: scegli un elemento idoneo e una destinazione, conferma Save here e verifica il file indipendente e l'eventuale suffisso per nomi duplicati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Per salvare dall'archivio, scegli un elemento idoneo e una destinazione, conferma Save here e verifica il file indipendente e l'eventuale suffisso per nomi duplicati. <a class="workflow-map-full" href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Prima di iniziare

- Devi poter visualizzare l'archivio originale e avere il permesso di caricamento nella cartella di destinazione.
- L'elemento deve essere un file, non una directory; gli elementi ZIP cifrati e i metodi di compressione diversi da Store o Deflate vengono rifiutati.
- Un singolo elemento salvato non può superare 4 GiB. Lo spazio di lavoro deve anche avere quota sufficiente e accettare il nome e la dimensione del file secondo le proprie regole.

## Passaggi

1. Apri l'archivio in **File** e seleziona la riga dell'elemento idoneo in **Contenuto dell’archivio**.
2. Controlla il nome ripulito, il percorso completo della cartella e la dimensione non compressa. Se è disponibile un visualizzatore, apri prima l'anteprima.
3. Scegli **Salva su dosya**. In **Salva nella cartella**, raggiungi la destinazione accessibile desiderata.
4. Scegli la cartella e premi **Salva qui**. La sola scelta non avvia la copia.
5. Attendi la risposta di creazione, poi apri la destinazione in **File** e confronta il nome restituito, la dimensione in byte e l'anteprima con l'elemento originale. In caso di nome duplicato viene usato `name (2).ext`, poi `name (3).ext`, anziché creare una nuova versione del file esistente.


### Errori e risoluzione

**This entry is password-protected.** indica un errore 409. Una compressione non supportata restituisce 415 e un archivio malformato può restituire 422. Un elemento più grande di 4 GiB restituisce 413. Gli errori di destinazione possono dipendere anche da permessi di caricamento, un percorso bloccato o nascosto, regole sui nomi, limiti di dimensione dei file o quota insufficiente nello spazio di lavoro.

Se la richiesta fallisce prima della registrazione, non dovrebbe apparire un nuovo file. La registrazione mantiene la cartella di destinazione scelta, ma risolve un conflitto con un nome attivo aggiungendo un suffisso numerico prima dell'estensione; dopo 50 conflitti usa un breve identificatore del file. Se la risposta è incerta dopo un'interruzione della connessione, aggiorna la destinazione scelta e cerca il nome desiderato prima di riprovare; ripetere una richiesta completata può creare un altro file indipendente. L'eventuale eliminazione successiva di una copia salvata è un'operazione separata nel cestino.

A differenza di **Salva tutto su dosya**, un'operazione su un solo elemento non ha il limite di 500 file per cartella perché elabora un solo indice numerico. La copia salvata non dipende più dall'archivio per il normale accesso.

## Risultato previsto

La destinazione scelta contiene un file indipendente il cui contenuto e la cui dimensione corrispondono all'elemento; il nome può avere un suffisso per evitare duplicati. Lo ZIP, ISO o IMG originale rimane al suo posto e non viene ridotto, rinominato o contrassegnato come estratto.

## Guide correlate

- [Salvare file da un archivio](/files/archive-save-entry)
- [Ispezionare un archivio prima di estrarre i file](/files/archive-preview)
