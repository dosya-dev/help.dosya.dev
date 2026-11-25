---
{
  "articleId": "hc-preview-refresh-new-version",
  "locale": "it",
  "revision": 3,
  "title": "Aggiornare l'anteprima dopo aver sostituito un file",
  "summary": "Aggiorna l'anteprima dopo aver caricato un file con lo stesso nome, scegli la riga contrassegnata Ultima e distingui una versione precedente selezionata intenzionalmente da contenuti non aggiornati.",
  "category": "files",
  "articleSlug": "preview-refresh-new-version",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente esaminato localmente il 2026-10-14 rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/versions.ts. Il comportamento in produzione non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "aggiornare anteprima nuova versione",
    "risoluzione problemi anteprima file",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc2917eb1629e4751827672f0c52111e4788e905f323396f1c1d6b872c31c086"
}
---
Caricare un altro file con lo stesso nome crea una nuova versione del file esistente. Il visualizzatore mostra prima le versioni più recenti e contrassegna la prima riga con **Ultima**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" alt="Anteprima della nuova versione: aggiorna l'elenco File, riapri il file dalla sua riga, scegli la versione Ultima e verifica il contenuto modificato e il numero di versione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Per vedere l'anteprima della nuova versione, aggiorna l'elenco File, riapri il file dalla sua riga, scegli la versione Ultima e verifica il contenuto modificato e il numero di versione. <a class="workflow-map-full" href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Gli URL delle anteprime grezze e PDF includono la versione scelta. Se selezioni una versione precedente nella scheda **Versioni**, dopo aver aggiornato l'elenco puoi tornare all'ultima versione chiudendo e riaprendo il visualizzatore.

## Passaggi

1. Completa la sostituzione del file e attendi che il caricamento si concluda correttamente. Aggiorna l'anteprima solo quando la nuova versione è stata creata.
2. Chiudi il visualizzatore, per evitare di confondere la versione selezionata con l'elenco aggiornato.
3. Aggiorna l'elenco File dal menu **Aggiorna** dell'area vuota o ricarica la pagina, poi riapri la stessa riga del file.
4. Apri **Versioni** e scegli la prima riga con l'indicatore **Ultima**.
5. Verifica il numero di versione, l'ora del caricamento, la dimensione e una modifica riconoscibile del contenuto nell'anteprima.
6. Se vedi ancora il vecchio contenuto, verifica che il caricamento abbia creato una versione di questo file e non un file separato rinominato per un conflitto, poi aggiorna ancora una volta.

Se scegli **Ripristina** su una riga precedente, il contenuto di quella versione diventa quello attuale: è un'operazione di scrittura, non un semplice aggiornamento. Selezionare una versione precedente, invece, è un'operazione di sola lettura. Le anteprime in cache sono identificate per file e versione, quindi, se il numero di versione aumenta correttamente, il nuovo URL di origine è diverso.

## Risultato previsto

Quando riapri il visualizzatore, vedi la riga contrassegnata Ultima e il contenuto aggiornato del file. Puoi ancora selezionare le versioni precedenti e non devi ripristinare o caricare altro solo per aggiornare l'anteprima.

## Guide correlate

- [Anteprima dei file](/files/preview-files)
- [Gestire anteprime non supportate](/files/preview-unsupported-download)
