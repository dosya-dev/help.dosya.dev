---
{
  "articleId": "hc-map-filter-files",
  "locale": "it",
  "revision": 1,
  "title": "Filtrare i file sulla mappa",
  "summary": "Filtra la mappa web per cartella, intervallo di date UTC inclusivo o posizioni approssimative senza modificare i metadati dei file né l’elenco principale File.",
  "category": "files",
  "articleSlug": "map-filter-files",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/components/map-filter-panel.tsx, apps/web/src/pages/map.tsx, apps/api/src/pages/api/map/pins.ts e apps/api/src/lib/location/origin.ts. Il comportamento in produzione non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "filtrare file mappa",
    "flussi mappa foto",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "983869d7744a6da7e03d75bffc408b90b290186cbe95b6d35a8f77461bbffbc3"
}
---
La mappa nel browser può filtrare i segnaposto per cartella e data e includere o nascondere separatamente le posizioni approssimative. I filtri riguardano solo la risposta della mappa: non modificano file né la pagina **File**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi in tema chiaro: Map, filtro per data supportato, verifica dei segnaposto corrispondenti e aggiornamento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>L’immagine mostra come aprire Mappa, scegliere un filtro per data supportato, verificare i cambiamenti dei segnaposto e riaprire la vista. <a class="workflow-map-full" href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Come funzionano i filtri**

L’utente deve poter accedere alla pagina dei file; altrimenti l’API restituisce **You don't have access to the files page**. Un membro confinato a una cartella assegnata può filtrare solo nella struttura raggiungibile. Scegliendo una cartella si includono i suoi discendenti. **Da** e **A** delimitano giorni UTC inclusivi, i cui confini possono differire dalla mezzanotte locale.

## Passaggi

1. Apri **Mappa** nell’app web e annota i contatori correnti: **located**, **approximate** e **Scansione…**, se presente.
2. Scegli **Tutte le cartelle** per aprire **Filtra la mappa per cartella**. Scegli una cartella consentita, poi scegli **Applica cartella**. Il filtro include tutti gli elementi discendenti.
3. Imposta **Da** o **A** se necessario. Usali entrambi per delimitare un periodo e ricorda che il server valuta le date inclusive in UTC.
4. Disattiva **Mostra posizioni approssimative** se vuoi solo coordinate GPS incorporate. Le posizioni di origine del caricamento sono approssimative e possono indicare una VPN o un gateway anziché il punto di acquisizione.
5. Attendi la risposta aggiornata della mappa, senza memorizzazione in cache, poi confronta il numero di segnaposto con la cartella e l’intervallo di date desiderati.


**Reimpostare e diagnosticare**

**Pulisci** reimposta la cartella e i campi Da e A. Non reimposta **Mostra posizioni approssimative**, quindi controlla separatamente quell’interruttore. Se tutti gli elementi localizzati sono approssimativi e l’interruttore è spento, la mappa mostra **Nessun segnaposto** e **Tutte le posizioni sono approssimative. Attiva l’opzione sopra per visualizzarle.**

I segnaposto dei file eliminati, nascosti e bloccati sono esclusi. Quelli delle cartelle seguono regole di visibilità separate e non provano che ogni file al loro interno sia leggibile. Una scansione in attesa può mostrare temporaneamente **Nessun file o cartella con dati di posizione** con **Ricerca della posizione nei file in corso…**. I filtri sono reversibili e non modificano coordinate, date di acquisizione, appartenenza alle cartelle o byte archiviati.

## Risultato previsto

La mappa web mostra solo i segnaposto nella struttura raggiungibile scelta e nell’intervallo di date UTC inclusivo; l’interruttore separato include o esclude quelli approssimativi.

## Guide correlate

- [Esplorare i file sulla mappa](/files/file-map)
- [Visualizzare l’anteprima dei file](/files/preview-files)
