---
{
  "articleId": "hc-clear-file-filters",
  "locale": "it",
  "revision": 1,
  "title": "Rimuovere i filtri che nascondono i file",
  "summary": "Cancella la ricerca, i filtri della barra laterale, le viste di gruppo e i filtri per data o cartella della mappa per visualizzare di nuovo i file desiderati in dosya sul web.",
  "category": "files",
  "articleSlug": "clear-file-filters",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato dalle fonti locali apps/web/src/pages/files.tsx, apps/web/src/lib/files-params.ts, apps/web/src/components/files-sidebar.tsx e apps/web/src/components/map-filter-panel.tsx il 2026-10-14; lo stato dei filtri in produzione non è stato modificato.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "rimuovere filtri file",
    "ricerca ordinamento e viste",
    "assistenza dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "8912fc2e24b1db55120b350e26b5a151cd11ff3e2b291a666a4c738a07d598d7"
}
---
La pagina File sul web gestisce separatamente la ricerca, la cartella, il filtro laterale e il gruppo. Non c’è un pulsante per cancellare tutto: rimuovi la selezione che nasconde l’elemento e mantieni quelle ancora necessarie.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" alt="Procedura per rimuovere i filtri: cancella la ricerca, scegli All nella barra laterale, naviga tra le cartelle, ripristina la paginazione e usa Clear sulla mappa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Rimuovi separatamente ogni impostazione che restringe i risultati, poi controlla la cartella corrente e l’URL prima di concludere che un file manca. <a class="workflow-map-full" href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Controlla prima il percorso di navigazione. Se è aperta la cartella sbagliata, scegli il livello desiderato nel percorso oppure **Home**. La navigazione tra le cartelle mantiene il testo di ricerca e il filtro per tipo, quindi continua con gli altri controlli.
2. Svuota il campo **Cerca file…**. La pagina attende 300 millisecondi prima di applicare la ricerca vuota e torna automaticamente alla pagina 1.
3. Nella barra laterale scegli **Tutto** per uscire da **Documenti**, **Video**, **Immagini**, **Condivisi**, **Eliminati** o **Nascosto** e da un’eventuale vista di gruppo attiva. **Tutto** mantiene la cartella corrente e il testo di ricerca. Entrando o uscendo da **Eliminati** torni invece alla radice di quella vista, perché gli ID delle cartelle nel cestino hanno un significato diverso.
4. Verifica che l’URL non contenga più valori indesiderati per q, filter o group. La cartella è rappresentata separatamente: mantienila o rimuovila in base all’ambito desiderato.
5. Non reimpostare il layout, la dimensione dei riquadri, le colonne o l’ordinamento se non vuoi cambiare la presentazione: sono preferenze di visualizzazione, non filtri.
6. Se l’elemento nascosto era su **Mappa**, usa il pulsante **Pulisci**. Nella mappa **Pulisci** rimuove la cartella selezionata, **Da** e **A**, ma lascia invariato **Mostra posizioni approssimative**.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Risultati di ricerca di Files in dosya, con il campo di ricerca, l’elenco corrente e i controlli per rimuovere i filtri." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Cancella la ricerca per nome file in quest’area dei risultati, poi usa **All** e il percorso di navigazione se sono ancora attivi un altro ambito della barra laterale o una cartella. <a href="/screenshots/search-files-results-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L’elenco File torna alla cartella scelta senza ricerca, gruppo o filtro laterale attivi. Se cambi la ricerca, il filtro o la cartella, la paginazione si reimposta e mostra la prima pagina dei risultati. Rimuovere i filtri è un’operazione di sola lettura: non ripristina i file eliminati, non sblocca i file protetti e non mostra elementi fuori dall’albero di cartelle assegnato al membro.

## Risoluzione dei problemi

- **I file non compaiono dopo aver scelto Tutto.** Svuota **Cerca file…**, controlla il percorso di navigazione e verifica se l’elemento è eliminato, nascosto o completamente bloccato.
- **Le cartelle restano visibili durante la ricerca.** È normale. La ricerca per nome filtra le righe dei file diretti; le righe delle cartelle vengono caricate separatamente.
- **Nessun file corrisponde alla ricerca.** Cancella o modifica la ricerca per nome file. Se invece è impossibile caricare la cartella, usa **Riprova** sotto **Impossibile caricare questa cartella**.
- **Un segnaposto sulla mappa resta nascosto dopo Pulisci.** Attiva **Mostra posizioni approssimative** se l’elemento dispone solo di una coordinata di origine del caricamento.

## Guide correlate

- [Cercare file](/files/search-files)
- [Organizzare file](/files/organize-files)
