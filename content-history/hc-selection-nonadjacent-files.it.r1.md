---
{
  "articleId": "hc-selection-nonadjacent-files",
  "locale": "it",
  "revision": 1,
  "title": "Scegli file non adiacenti",
  "summary": "Scegli file non adiacenti sul web con le caselle o con Command/Ctrl-clic, scopri i limiti dei file bloccati e dei tipi misti e verifica il conteggio esatto.",
  "category": "files",
  "articleSlug": "selection-nonadjacent-files",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx, apps/web/src/components/library/library-view.tsx. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "selezione file non adiacenti",
    "operazioni su più file selezionati",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "87a5109ca59e0d835133cf17d2d4a8b31b9d3e27fabda34e64cda281c668ecd2"
}
---
Nella pagina web Files la selezione non adiacente è incrementale. Usa la casella di ogni riga oppure fai Command-clic su macOS o Ctrl-clic su Windows o Linux per selezionare o deselezionare elementi separati senza aprirli.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" alt="Flusso per selezionare elementi non adiacenti: parti da un file, controlla gli elementi evidenziati e il conteggio totale, scegli un’azione collettiva compatibile o usa Clear senza modificare i file." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso per selezionare elementi non adiacenti: parti da un file, controlla gli elementi evidenziati e il conteggio totale, scegli un’azione collettiva compatibile o usa Clear senza modificare i file. <a class="workflow-map-full" href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

In un normale elenco di cartelle, un clic su una riga senza tasti modificatori apre i dettagli invece di aggiungere la riga alla selezione. In una libreria Images, Videos o Documents, un clic seleziona o deseleziona la riga dopo l’avvio della modalità di selezione. Un file con blocco completo non può essere selezionato finché non viene sbloccato.

## Passaggi

1. Inizia la selezione non adiacente con la casella del primo file o con Command/Ctrl-clic, a seconda della piattaforma.
2. Aggiungi o rimuovi i singoli file, lasciando deselezionate le righe intermedie.
3. Leggi il conteggio complessivo `_N_ selected` e controlla ogni nome evidenziato.
4. Correggi la selezione facendo clic sulla casella selezionata o ripetendo Command/Ctrl-clic su un elemento scelto per errore.
5. Verifica che l’azione disponibile supporti la selezione: Share consente di condividere un insieme di file, ma non file e cartelle insieme.
6. Esegui l’azione dopo aver controllato la selezione oppure premi **Pulisci** per annullarla senza modificare i file.

La selezione riguarda la vista corrente e si cancella quando cambi cartella, vista della libreria, ricerca o spazio di lavoro. Command/Ctrl+A richiama **Seleziona tutto** per la vista caricata; non aggiunge una sola riga. L’eliminazione richiede comunque una conferma separata.

## Risultato previsto

Sono evidenziati solo i file scelti singolarmente, il conteggio corrisponde e le righe intermedie restano deselezionate. Annullare la selezione non modifica i contenuti nel cloud.

## Guide correlate

- [Scegli più file](/files/select-multiple-files)
- [Cancella una selezione di file](/files/clear-file-selection)
