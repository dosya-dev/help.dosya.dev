---
{
  "articleId": "hc-sort-files",
  "locale": "it",
  "revision": 1,
  "title": "Ordinare i file per nome, dimensione o data",
  "summary": "Ordina i file con sei opzioni della barra degli strumenti o una colonna visibile, scopri il verso del primo clic e verifica l’ordine senza modificare i file salvati.",
  "category": "files",
  "articleSlug": "sort-files",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/web/src/pages/files.tsx, apps/web/src/lib/list-sort.ts, apps/api/src/lib/list-sort.ts e apps/web/src/lib/file-columns.tsx il 2026-10-14. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "ordinare file",
    "ricerca ordinamento e viste",
    "Guida di dosya",
    "spazio di archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "6db34108fddde05cc1bcb23a4e7de339623d4055a9e0b2ce734d6c37a9aac95a"
}
---
L’ordinamento cambia l’ordine restituito per la vista standard attiva dei file; non rinomina, sposta o riscrive gli elementi salvati. Le viste standard di cartelle, elementi eliminati e gruppi offrono sei opzioni nella barra degli strumenti; la vista elenco può ordinare per qualsiasi colonna visibile supportata. La Libreria foto ha ordine e opzioni propri.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sort-files-workflow-map-2026-10-14.webp" alt="Schema chiaro e scuro: apri i file, scegli un campo e un verso di ordinamento, controlla la prima e l’ultima riga e conferma l’ordine." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema mostra i percorsi nella barra degli strumenti e nell’intestazione della tabella per ordinare una vista attiva dei file. <a class="workflow-map-full" href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

**Opzioni disponibili.** Fuori dalla Libreria foto, la barra degli strumenti offre **Recenti**, **Più vecchi**, **Nome A-Z**, **Nome Z-A**, **Più grandi** e **Più piccoli**. Il valore predefinito mette prima i creati più di recente.

## Passaggi

1. Apri **File** e accedi alla cartella standard, alla vista degli elementi eliminati o al gruppo da ordinare. Se vuoi ordinare solo i risultati corrispondenti, esegui prima la ricerca.
2. Apri il menu di ordinamento accanto alla ricerca e scegli una delle sei opzioni. La scelta vale solo nello stato della pagina corrente: aggiornandola o condividendone l’URL, la vista standard torna a **Recenti**.
3. Per un altro campo, passa alla vista elenco, scegli **Colonne** e attiva la colonna. Le intestazioni supportate includono tipo, estensione, versione, autore del caricamento, regione, origine, condivisioni e commenti.
4. Fai clic una volta sull’intestazione di una colonna. I campi di testo iniziano in ordine crescente; dimensioni, date, numeri di versione, condivisioni e conteggi dei commenti in ordine decrescente.
5. Fai di nuovo clic sulla stessa intestazione per invertire il verso. La freccia accanto all’intestazione attiva mostra il verso corrente e la barra degli strumenti mostra un’etichetta sintetica come **Caricato da ↑**.
6. Controlla la prima e l’ultima riga, confrontando cartelle e file nelle rispettive sezioni: le cartelle restano fissate sopra i file.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Risultati della ricerca di roadmap nei file, con il menu ordine per data più recente e la colonna di creazione sopra un risultato PDF." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Questa vista dei file mostra l’ordinamento nella barra degli strumenti e una colonna di creazione ordinabile per i risultati correnti. <a href="/screenshots/search-files-results-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

**Etichette speciali delle date.** Negli elementi eliminati, la normale colonna di modifica appare come **Eliminato** e usa l’ora di eliminazione. Le librerie foto usano la data di scatto, poi la data di creazione originale e infine quella di caricamento. La Libreria ha opzioni e stato di caricamento separati, quindi le sei opzioni standard sopra non la descrivono.

## Risultato previsto

La freccia attiva o l’etichetta di ordinamento indica campo e verso scelti; le righe in ogni sezione di cartelle o file seguono quell’ordine. Ordinare l’elenco non cambia metadati o byte dei file.

## Guide correlate

- [Restringere l’elenco dei file con la ricerca](/files/search-files)
- [Organizzare i file in una struttura duratura](/files/organize-files)
