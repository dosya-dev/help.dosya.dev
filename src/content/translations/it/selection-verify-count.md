---
{
  "articleId": "hc-selection-verify-count",
  "locale": "it",
  "revision": 1,
  "title": "Verificare il numero di file selezionati",
  "summary": "Confronta il contrassegno di selezione in File con righe evidenziate, limiti della pagina, elementi bloccati e video associati alle Live Photo prima di un'azione collettiva.",
  "category": "files",
  "articleSlug": "selection-verify-count",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/web/src/pages/files.tsx, apps/web/src/lib/live-photos.ts e apps/web/src/lib/files-request.ts il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione. Correzione mirata sui clic di selezione verificata il 2026-10-22 rispetto a apps/web/src/pages/files.tsx e apps/web/src/components/library/library-view.tsx: un clic senza modificatori apre le normali righe delle cartelle, mentre nelle librerie alterna la selezione delle righe sbloccate se la modalità di selezione è già attiva. Il caricamento di pagine aggiuntive della libreria è descritto senza sostituire con un'etichetta generica il pulsante dal conteggio dinamico. La data di revisione completa e le immagini esistenti mantengono l'ambito originale. Nessuna azione collettiva in produzione.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "selezione verificare conteggio",
    "operazioni selezione di più file",
    "guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "5ca2a8e2eeff682a622349eb7bc4e972e89c66c8fa99d6d942ce31ef264bc920"
}
---
Il contrassegno **N selected** conta le righe di file e cartelle selezionate nella vista corrente. Non significa che siano state selezionate tutte le corrispondenze di tutte le pagine dei risultati.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi adattato al tema: scegliere righe, confrontare evidenziazioni e contrassegno, controllare la pagina corrente e annullare errori." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il controllo del conteggio riguarda ciò che la pagina File corrente invierà a un'azione collettiva. <a class="workflow-map-full" href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Ambito della selezione.** Gli elenchi standard di cartelle e ricerche sono suddivisi in pagine. Passare a **Precedente** o **Avanti**, cambiare cartella, ricerca, filtro, spazio di lavoro o identità della vista cancella la selezione. In una vista Libreria, **Seleziona tutto** riguarda solo gli elementi già caricati, non quelli disponibili caricando un'altra pagina.

## Passaggi

1. Apri la cartella, il filtro o la sezione della libreria esatti in cui eseguire l'azione collettiva. Annota **Page X of Y** se è presente la paginazione.
2. Scegli le righe con le caselle o con Ctrl/Command-clic. In una normale vista cartella, un clic semplice apre o naviga invece di estendere la selezione. In una libreria con modalità di selezione già attiva, un clic semplice alterna la selezione di una riga sbloccata.
3. Confronta ogni riga evidenziata con il contrassegno **N selected**. Il totale combina file e cartelle; non conta il contenuto di una cartella selezionata.
4. Se usi **Seleziona tutto**, esamina la pagina corrente prima di proseguire. I file completamente bloccati sono omessi se non sono già sbloccati, mentre le cartelle della pagina sono incluse.
5. Per una Live Photo, il contrassegno conta la riga selezionata. Eliminazione o spostamento possono includere anche il video associato e indicarlo separatamente nel testo di conferma.
6. Scegli **Pulisci** e ricrea la selezione se contrassegno o evidenziazioni non corrispondono agli elementi voluti. Fallo prima di **Sposta**, **Elimina**, **Ripristina** o **Elimina definitivamente**.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Elenco Files con release-notes.txt e annual-report.pdf selezionati e contrassegno 2 selected nella barra degli strumenti." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Due righe di file evidenziate corrispondono al contrassegno 2 selected visibile in questo esempio della pagina File. <a href="/screenshots/download-multi-select-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Uso della tastiera.** Ctrl+A o Command+A seleziona file e cartelle caricati in questa vista quando il focus è fuori da un campo o editor. L'editor di testo impedisce ai tasti di raggiungere questa scorciatoia della pagina: selezionare testo al suo interno non seleziona righe di file.

## Risultato previsto

Il contrassegno equivale al numero di righe selezionate volute nella pagina attiva. Conosci gli eventuali effetti sui media associati prima della conferma e sai indicare ogni riga interessata dal prossimo comando collettivo.

## Guide correlate

- [Creare una selezione di più file](/files/select-multiple-files)
- [Rimuovere la selezione di tutte le righe](/files/clear-file-selection)
