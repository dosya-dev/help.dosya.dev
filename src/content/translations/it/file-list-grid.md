---
{
  "articleId": "hc-file-list-grid",
  "locale": "it",
  "revision": 1,
  "title": "Passare dalla griglia all’elenco e viceversa",
  "summary": "Passa dalla griglia all’elenco in File, scopri le differenze per Live Photo e colonne e verifica che cartella, filtri, selezione e dati non cambino.",
  "category": "files",
  "articleSlug": "file-list-grid",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/web/src/pages/files.tsx, apps/web/src/lib/file-columns.tsx e apps/web/src/pages/files.test.tsx il 2026-10-14. I dati del browser in produzione non sono stati modificati.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "file elenco griglia",
    "ricerca ordinamento e viste",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "482652cb325758104d7f60fc9d745f5483bbdb3e9c78ccb6d01330398ba050af"
}
---
La griglia e l’elenco cambiano la presentazione dei risultati correnti in **File**. La scelta viene salvata in questo browser con la chiave `dosya_files_view` e non modifica lo spazio di lavoro né la preferenza su un altro dispositivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi, in tema chiaro e scuro: aprire Files, cambiare vista, confrontare nomi e azioni e verificare che cambi solo la presentazione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema, disponibile nei due temi, mostra come cambiare vista e verificare che l’insieme dei file non sia cambiato. <a class="workflow-map-full" href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Differenze tra le viste.** La griglia separa **Cartelle** e **File** in schede e raggruppa la foto di una Live Photo con il video associato. L’elenco usa una tabella e può mostrare il video abbinato in una riga separata. Le colonne predefinite sono **Nome**, **Peso**, **Creato** e **Origine**; il selettore delle colonne può aggiungere altri metadati, mentre la colonna **Nome** rimane obbligatoria.

## Passaggi

1. Apri **File** nello spazio di lavoro e nella cartella desiderati, con i filtri che ti servono. Prendi nota di alcuni nomi di file e del numero di risultati.
2. Usa i due pulsanti con icone nella barra degli strumenti per scegliere la griglia o l’elenco. Nella normale vista delle cartelle questi pulsanti non hanno attualmente etichette né suggerimenti a comparsa: riconoscili dai simboli della griglia di schede e dell’elenco di righe.
3. Nella vista elenco, apri il selettore delle colonne se ti servono altri metadati. Ordinamento e paginazione continuano ad applicarsi alla stessa ricerca corrente.
4. Torna alla vista precedente e verifica che cartella, filtri, elementi selezionati, ordinamento e risultato API sottostante non siano cambiati. Una Live Photo può apparire come un solo elemento in griglia ma come più righe in elenco, per via della presentazione della coppia.
5. Ricarica la pagina. L’ultima vista scelta dovrebbe riapparire nello stesso profilo del browser.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Risultati di ricerca in Files in una tabella con casella di selezione, nome file, dimensione, data di creazione, origine, pulsanti delle viste e comando Columns." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot di riferimento mostra l’elenco più compatto e i comandi della barra degli strumenti per confrontare i metadati dei file. <a href="/screenshots/search-files-results-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Cosa può reimpostare la preferenza.** Cancellare i dati del sito, usare una finestra privata o cambiare browser o profilo elimina o isola l’impostazione locale. Lo spazio di lavoro non sincronizza questa preferenza tra persone diverse.

**Se i risultati sembrano diversi.** Cancella la ricerca e i filtri, confronta l’URL della cartella corrente e considera l’abbinamento delle Live Photo prima di segnalare dati mancanti. Cambiare vista non carica, copia, sposta, rinomina o elimina nulla. Un elemento davvero mancante dovrebbe essere assente anche dopo aver aggiornato la stessa cartella in entrambe le viste.

## Risultato previsto

La disposizione scelta rimane salvata localmente, mentre la ricerca nella cartella corrente e i file archiviati non cambiano. La griglia mette in risalto le schede visive. L’elenco mostra righe più compatte e metadati configurabili.

## Guide correlate

- [Cercare nella vista File attiva](/files/search-files)
- [Organizzare gli elementi dopo aver scelto una disposizione](/files/organize-files)
