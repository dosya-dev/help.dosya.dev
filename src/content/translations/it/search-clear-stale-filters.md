---
{
  "articleId": "hc-search-clear-stale-filters",
  "locale": "it",
  "revision": 2,
  "title": "Cancella i filtri di ricerca non aggiornati",
  "summary": "Rimuovi i vincoli della ricerca nell’app web: ripristina la scheda dei risultati, rimuovi i token ext, cancella la query e distingui la ricerca globale dai filtri di File.",
  "category": "files",
  "articleSlug": "search-clear-stale-filters",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/web/src/pages/search.tsx, apps/web/src/components/layout/global-search.tsx, apps/api/src/lib/listing/file-search-core.ts, apps/web/src/pages/files.tsx. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "cancella filtri ricerca non aggiornati",
    "dettagli ricerca avanzata file",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "a0f603586eb9e825de0bae4c140bde1db0fd485cfb0dc6b6988f3fa36e852d83"
}
---
dosya ha due aree di ricerca. La ricerca nell’intestazione e `/search` interrogano lo spazio di lavoro attivo; la ricerca nella barra di **File** può avvenire all’interno di una cartella, di un filtro laterale o di una vista di gruppo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" alt="Flusso di ripristino della ricerca: riporta i risultati su Tutto, cancella e sostituisci la query, ripristina la vista della barra laterale File e ripeti la ricerca nello spazio di lavoro desiderato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso di ripristino della ricerca: riporta i risultati su Tutto, cancella e sostituisci la query, ripristina la vista della barra laterale File e ripeti la ricerca nello spazio di lavoro desiderato. <a class="workflow-map-full" href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

La pagina dei risultati ha solo le schede **Tutto**, **File**, **Cartelle**, **Condivisi** e **Richieste di file**. Il tipo di file può essere indicato nella query come `ext:pdf`; nella pagina non ci sono filtri a etichetta per data o cartella. In File, il percorso di navigazione, la selezione nella barra laterale, il gruppo e la casella di ricerca sono vincoli separati.

## Passaggi

1. Nella pagina dei risultati scegli **Tutto**, così una scheda di categoria non nasconde un tipo di risultato valido.
2. Rimuovi un token `ext:_type_` iniziale o finale quando non vuoi più limitare l’estensione.
3. Cancella completamente il campo della query, poi inserisci il nuovo nome senza virgolette o vecchi suffissi.
4. Se usi invece **File**, svuota la casella **Cerca file…** e controlla il percorso di navigazione, il gruppo e la voce attiva nella barra laterale.
5. Scegli **Tutti** nella barra laterale File o usa **Mostra tutti i file** se resta attiva un’altra vista di contenuto o stato.
6. Esegui la ricerca con i nuovi criteri nello spazio di lavoro desiderato e verifica i conteggi prima di aprire un elemento.

Un token `ext:` non distingue tra maiuscole e minuscole, accetta un punto facoltativo e deve contenere da 1 a 16 lettere o cifre. Solo i token iniziali e finali vengono interpretati come filtri. Cambiare scheda dei risultati modifica ciò che viene mostrato localmente; non avvia una query più ampia nello spazio di lavoro.

## Risultato previsto

La ricerca successiva riflette solo la nuova query e lo spazio di lavoro attivo. Le eventuali restrizioni ancora attive per cartella o tipo sono visibili nel percorso di navigazione o nella barra laterale File; non rimangono filtri nascosti attivi nella pagina dei risultati.

## Guide correlate

- [Cerca file](/files/search-files)
- [Filtra la ricerca per tipo di file](/files/search-file-type)
