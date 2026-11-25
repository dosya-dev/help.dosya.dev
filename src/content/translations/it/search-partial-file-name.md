---
{
  "articleId": "hc-search-partial-file-name",
  "locale": "it",
  "revision": 1,
  "title": "Trova un file con una parte del nome",
  "summary": "Cerca una parte stabile del nome, scopri come funziona la ricerca per sottostringa senza distinzione tra maiuscole e minuscole e la soglia di due caratteri, poi verifica i metadati.",
  "category": "files",
  "articleSlug": "search-partial-file-name",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14: apps/web/src/components/layout/global-search.tsx, apps/web/src/pages/search.tsx, apps/api/src/lib/listing/file-search-core.ts, apps/web/src/lib/search/match.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "cerca nome file parziale",
    "dettagli ricerca avanzata file",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "879ba0b01efd49067ef18fe606d8c24b294eb591f87c46ba847fab083dc9411e"
}
---
Usa la parte del nome che cambia meno spesso: un codice di progetto, una parola insolita o parte di una data. dosya trova quel testo ovunque nel nome senza richiedere caratteri jolly.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" alt="Ricerca per nome parziale: scegli un frammento distintivo, inserisci almeno due caratteri, limita la ricerca a Files, confronta i metadati dei risultati e verifica la cartella che li contiene." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ricerca per nome parziale: scegli un frammento distintivo, inserisci almeno due caratteri, limita la ricerca a Files, confronta i metadati dei risultati e verifica la cartella che li contiene. <a class="workflow-map-full" href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

La ricerca dei file nell’intestazione richiede almeno due caratteri, esclusi gli spazi iniziali e finali, e attende 250 ms prima di richiedere i risultati. Cerca la sottostringa tramite SQL senza distinguere tra maiuscole e minuscole. Il segno di percentuale e il trattino basso sono trattati come testo, non come caratteri jolly.

## Passaggi

1. Prima di cercare un nome parziale, verifica lo spazio di lavoro attivo e scegli un frammento distintivo di almeno due caratteri.
2. Inserisci il frammento del nome escludendo eventuali suffissi temporanei dovuti a conflitti sui quali hai dubbi.
3. Scegli il gruppo di risultati **File** o apri la pagina completa se il menu compatto mostra troppi pochi risultati.
4. Aggiungi un token `ext:_type_` all’inizio o alla fine solo quando conosci l’estensione.
5. Confronta il nome, la dimensione, la persona che ha caricato il file e l’ora di creazione tra i risultati della ricerca parziale.
6. Apri la cartella che contiene il file e controlla i dettagli nel visualizzatore prima di modificarlo o condividerlo.

Una ricerca di un solo carattere nell’intestazione non richiama l’endpoint dei file, anche se possono comparire suggerimenti statici di navigazione. Il menu compatto mostra al massimo cinque file e tre cartelle. Usa la pagina completa dei risultati se questi limiti nascondono possibili corrispondenze.

## Risultato previsto

La ricerca parziale restituisce un piccolo insieme di risultati pertinenti. Verifica il file desiderato tramite la cartella e i metadati, senza basarti solo sul frammento del nome.

## Guide correlate

- [Cerca file](/files/search-files)
- [Filtra la ricerca per tipo di file](/files/search-file-type)
