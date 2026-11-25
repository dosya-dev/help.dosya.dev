---
{
  "articleId": "hc-search-distinguish-same-name",
  "locale": "it",
  "revision": 1,
  "title": "Distinguere file con lo stesso nome",
  "summary": "Distingui i risultati omonimi tramite spazio di lavoro, cartella di destinazione, dimensione, autore del caricamento, data e versione prima di modificare il file desiderato.",
  "category": "files",
  "articleSlug": "search-distinguish-same-name",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice esaminato localmente il 2026-10-14 rispetto a apps/web/src/pages/search.tsx, apps/web/src/components/layout/global-search.tsx, apps/web/src/components/file-viewer.tsx, apps/api/src/lib/listing/file-search-core.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "ricerca distinguere stesso nome",
    "dettagli ricerca avanzata file",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "938d65b99bcd8075d529f6fa759e9fc5095f7ed37002ebd1e172acd6dfd21c57"
}
---
dosya consente lo stesso nome di file in cartelle diverse. I risultati di ricerca non mostrano il percorso completo: confronta prima i metadati dei risultati, poi apri la cartella di destinazione o i dettagli del visualizzatore.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" alt="Ricerca di file omonimi: cerca il nome completo nello spazio di lavoro desiderato, esamina ogni cartella candidata, confronta cartella e versione e agisci solo sul file verificato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Per distinguere i file omonimi, cerca il nome completo nello spazio di lavoro desiderato, esamina ogni cartella candidata, confronta cartella e versione e agisci solo sul file verificato. <a class="workflow-map-full" href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

La pagina completa dei risultati mostra dimensione, autore del caricamento e ora di creazione del file. Scegliendo un risultato si apre la cartella che lo contiene. La ricerca compatta nell’intestazione mostra dimensione e autore del caricamento e può restituire al massimo cinque righe di file nel menu: usa la pagina completa se ci sono più candidati.

## Passaggi

1. Prima della ricerca, verifica lo spazio di lavoro attivo e inserisci il nome completo del file, inclusa l’estensione.
2. Nella pagina dei risultati confronta dimensione, autore del caricamento e ora di creazione di ogni riga con lo stesso nome.
3. Apri un risultato candidato per andare alla cartella che lo contiene, poi leggi il **percorso di navigazione** della cartella.
4. Apri il visualizzatore del file e controlla, dove disponibili, versione corrente, dimensione, regione di archiviazione, autore del caricamento e date e orari.
5. Ripeti con gli altri candidati finché i dati di cartella e versione non corrispondono al file che vuoi usare.
6. Usa **Rinomina**, **Sposta**, **Condividi**, **Ripristina** o **Elimina** solo dopo che visualizzatore e percorso di navigazione hanno identificato il file corretto.

La ricerca trova sottostringhe, quindi righe apparentemente esatte possono includere risultati simili. Non ogni schermata mostra un’etichetta stabile del proprietario o il percorso completo nella riga; gli ID dei file di solito non appaiono nell’elenco. Per identificare il file, usa la cartella di destinazione e i dettagli del visualizzatore.

## Risultato previsto

Il file scelto è identificato da spazio di lavoro, cartella che lo contiene, metadati e versione, oltre che dal nome condiviso. Gli altri file omonimi restano invariati.

## Guide correlate

- [Cercare file](/files/search-files)
- [Filtrare la ricerca per tipo di file](/files/search-file-type)
