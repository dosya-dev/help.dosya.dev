---
{
  "articleId": "hc-desktop-map-clusters",
  "locale": "it",
  "revision": 1,
  "title": "Espandere un gruppo di foto su desktop",
  "summary": "Apri gruppi densi sulla mappa desktop, scopri il limite di raggruppamento allo zoom 16 e i conteggi, e gestisci file con coordinate identiche.",
  "category": "desktop",
  "articleSlug": "desktop-map-clusters",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-cluster.ts, apps/desktop/src/renderer/lib/map/map-pins.ts e apps/desktop/tests/e2e/map.spec.ts. Verificati raggio di 60 pixel, zoom massimo 16 per i gruppi, espansione, alternativa per punti coincidenti, sei campioni rappresentativi, conteggi compatti e indicatori solo nell’area visibile. Il comportamento in produzione non è stato riprovato.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "gruppi mappa desktop",
    "mappa duplicati e contenuti multimediali desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "0c2661b46c2555955bba403bacd92d5ba237361fe1d69994e05b6f431aedbf1c"
}
---
La mappa desktop raggruppa indicatori vicini per mantenere utilizzabili le aree dense. Il raggruppamento usa un **raggio di 60 pixel** fino al livello di zoom **16** e viene ricalcolato per l’area visibile quando sposti la mappa o modifichi lo zoom.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" alt="Gruppo nella mappa desktop espanso verso singoli indicatori, con alternativa per coordinate identiche." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scegliendo un gruppo, lo zoom aumenta finché gli indicatori si separano o un’alternativa per coordinate identiche apre un file. <a class="workflow-map-full" href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Apri **Mappa** con almeno due elementi vicini con posizione visibili. I gruppi possono includere posizioni EXIF esatte e posizioni approssimative dall’IP di caricamento quando l’opzione **Mostra posizioni approssimative** è attiva.

## Procedura

1. Trova un gruppo numerato. I conteggi fino a 999 sono mostrati per intero; quelli maggiori sono abbreviati in migliaia, quindi 1.000 appare come **1k**.
2. Scegli il gruppo. La mappa passa gradualmente allo zoom di espansione di Supercluster quando i membri possono separarsi.
3. Ripeti fino alla comparsa dei singoli indicatori, poi scegli quello di un file per aprire il visualizzatore o quello di una cartella per aprirla.
4. Sposta la mappa e osserva che vengono mostrati solo gli indicatori nell’area attualmente visibile. Un gruppo può quindi cambiare con l’area visibile o lo zoom.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Interfaccia dello spazio di lavoro desktop dosya intorno a Map, dove si esplorano indicatori raggruppati." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Scegliendo un singolo indicatore si lascia la mappa per il visualizzatore del file o l’elenco della cartella corrispondente. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Un gruppo può usare internamente fino a sei elementi rappresentativi e preferisce una foto raster come copertina se disponibile. Questi campioni non limitano il numero indicato sul badge.

## Risultato previsto

Un gruppo normale si espande verso indicatori separati senza modificare coordinate o metadati dei file. La navigazione sulla mappa resta di sola lettura.

## Risoluzione dei problemi

Gli elementi con coordinate identiche non possono essere separati nello spazio, nemmeno al limite di raggruppamento. Se un gruppo simile contiene un file, sceglierlo alla massima espansione apre il primo file di esempio come alternativa pratica.

Se un gruppo scompare dopo aver cambiato lo zoom o spostato la mappa, torna all’area precedente o cancella i filtri attivi di cartella o data. Disattivare le posizioni approssimative può rimuovere anche tutti i membri di un gruppo basato sull’IP di caricamento.

## Guide correlate

- [Esplorare la mappa](/files/file-map)
- [Esaminare i duplicati](/files/review-duplicates)
