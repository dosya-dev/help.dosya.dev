---
{
  "articleId": "hc-search-folder-and-type",
  "locale": "it",
  "revision": 1,
  "title": "Combinare una cartella con un filtro per tipo di file",
  "summary": "Combina il percorso di una cartella attiva con la vista per tipo della barra laterale File e la ricerca locale, capendo quando Immagini, Video e Documenti diventano globali.",
  "category": "files",
  "articleSlug": "search-folder-and-type",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice esaminato localmente il 2026-10-14 rispetto a apps/web/src/pages/files.tsx, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/files-params.ts, apps/web/src/lib/files-request.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione. Correzione circoscritta dell’etichetta del campo di ricerca verificata il 2026-10-22 rispetto a apps/web/src/pages/files.tsx e apps/web/src/components/library/library-view.tsx: le viste delle librerie usano un suggerimento di ricerca specifico per tipo, mentre la normale vista cartella usa Search files. Il passaggio 4 ora indica il campo della vista corrente senza attribuire lo stesso suggerimento a tutte le viste. Data di revisione dell’articolo completo e immagini conservano il loro ambito originale. Nessuna ricerca in produzione è stata eseguita.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "ricerca cartella e tipo",
    "dettagli ricerca avanzata file",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "802316ca2bedc13689deaad0244d740d048e51e554049f0860c6b7a619a81759"
}
---
La selezione per cartella e tipo si trova nella pagina web **File**, non nella pagina globale dei risultati di ricerca. L’URL di File contiene cartella, filtro, query e pagina come stato esplicito della vista.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" alt="Procedura cartella e tipo: apri il percorso desiderato, considera le librerie multimediali dell’intero spazio di lavoro, controlla il percorso o l’etichetta di tutte le cartelle e apri solo il risultato nell’ambito corretto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Per combinare cartella e tipo, apri il percorso desiderato, considera le librerie multimediali dell’intero spazio di lavoro, controlla il percorso visibile o l’etichetta di tutte le cartelle e apri solo il risultato nell’ambito corretto. <a class="workflow-map-full" href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

Un normale filtro lato server resta attivo mentre navighi nelle cartelle. **Immagini**, **Video** e **Documenti** sono viste di libreria che coprono intenzionalmente tutte le cartelle; la loro intestazione indica **Tutte le cartelle** e il vecchio parametro della cartella resta solo per tornarci quando esci dalla libreria.

## Passaggi

1. Apri **File** e usa il percorso di navigazione per raggiungere la cartella da cercare.
2. Scegli la riga del tipo nella barra laterale e leggi l’intestazione principale prima di presumere che la cartella la limiti ancora.
3. Per **Immagini**, **Video** o **Documenti**, accetta l’ambito esplicito **Tutte le cartelle** oppure torna a **Tutto** per un vero elenco della cartella.
4. Inserisci il nome base del file nel campo di ricerca della vista corrente e attendi l’aggiornamento dell’URL dopo 300 ms.
5. Controlla il percorso di navigazione o l’etichetta **Tutte le cartelle** della libreria insieme alla riga attiva nella barra laterale.
6. Apri il risultato solo quando l’ambito visibile e il tipo di file corrispondono all’operazione desiderata.

Entrare in **Eliminato** o uscirne cancella la cartella attiva perché le cartelle nel cestino hanno un significato diverso. Aprire un gruppo cancella cartella e filtro perché i gruppi sono raccolte piatte. I numeri di pagina si azzerano quando cambia la query o lo stato di navigazione.

## Risultato previsto

L’elenco dei risultati riflette l’ambito indicato nella pagina File. Un normale elenco resta nel percorso della cartella, mentre una vista di libreria indica correttamente che la ricerca copre tutte le cartelle.

## Guide correlate

- [Cercare file](/files/search-files)
- [Filtrare la ricerca per tipo di file](/files/search-file-type)
