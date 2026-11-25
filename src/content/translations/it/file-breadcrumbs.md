---
{
  "articleId": "hc-file-breadcrumbs",
  "locale": "it",
  "revision": 1,
  "title": "Usare il percorso di navigazione per verificare la posizione di un file",
  "summary": "Segui il percorso delle cartelle, torna alla radice mantenendo il filtro attivo e risolvi i problemi di percorsi mancanti o bloccati.",
  "category": "files",
  "articleSlug": "file-breadcrumbs",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/web/src/pages/files.tsx, apps/web/src/lib/files-params.ts e apps/web/src/pages/files.test.tsx il 2026-10-14. La navigazione in produzione non è stata provata.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "percorso di navigazione file",
    "dettagli e copia del file",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "52b7e066aa3bfe0d8fbdb48dc589d12d5188aac3c8940db50c3939966b7ef6ef"
}
---
Il percorso di navigazione mostra le cartelle superiori alla posizione corrente in **File**. Ogni segmento permette di navigare, mentre l’icona della casa riporta alla radice dello spazio di lavoro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi, in tema chiaro e scuro: aprire Files, seguire ogni livello del percorso, verificare il percorso completo delle cartelle superiori e aggiornare." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema, disponibile nei due temi, mostra come il percorso di navigazione identifica la gerarchia della cartella corrente. <a class="workflow-map-full" href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Dove compare il percorso.** La normale vista delle cartelle mostra l’icona della casa e le cartelle superiori indicate da `listing.breadcrumbs`. Le viste della libreria, come Foto, Video e Documenti, mostrano invece il titolo della libreria e includono tutte le cartelle, senza lo stesso percorso.

## Passaggi

1. Apri **File** nello spazio di lavoro desiderato e raggiungi la cartella più interna che ti serve.
2. Leggi il percorso di navigazione da sinistra a destra. Le etichette lunghe possono apparire troncate e i pulsanti non hanno suggerimenti a comparsa: se due livelli sembrano simili, apri un segmento e controlla il titolo del browser e il contenuto della cartella.
3. Scegli un segmento superiore per andare direttamente a quella cartella. dosya deseleziona le righe e aggiorna la cartella e la pagina nell’URL.
4. Scegli l’icona della casa per tornare alla radice. Il filtro corrente resta attivo durante la navigazione, quindi una cartella superiore apparentemente vuota potrebbe ancora essere filtrata.
5. Controlla il titolo del browser e il contenuto visibile della cartella per verificare che il segmento scelto sia diventato la posizione corrente.

**Accesso e blocchi.** Il server restituisce il percorso di navigazione solo se è visibile al membro che ha effettuato l’accesso. Il confinamento può rendere indisponibile una cartella superiore. Una cartella con blocco completo può richiedere la normale procedura di sblocco prima di mostrarne il contenuto. Una cartella nascosta o eliminata può anche rendere irraggiungibile un URL salvato.

**Se il percorso sembra errato.** Rimuovi il filtro attivo sui file, torna alla radice e segui di nuovo i nomi delle cartelle che conosci. Spostare un file cambia il riferimento alla sua cartella, quindi un vecchio percorso annotato può non essere più valido anche se il file esiste altrove. Il percorso di navigazione identifica la posizione, ma non registra la cronologia degli spostamenti.

**Cosa cambia con la navigazione.** Aprire un segmento del percorso cambia l’elenco corrente e deseleziona le righe. Non sposta, copia, rinomina o elimina elementi e non modifica lo spazio di archiviazione dello spazio di lavoro.

## Risultato previsto

La pagina **File** mostra la cartella superiore scelta o la radice, l’URL riflette quella cartella e il percorso di navigazione corrisponde alla gerarchia visibile. La navigazione non modifica i dati dei file.

## Guide correlate

- [Aprire un file seguendo il percorso delle cartelle](/files/preview-files)
- [Gestire le cartelle dalla posizione raggiunta](/files/organize-files)
