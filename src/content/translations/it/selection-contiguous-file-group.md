---
{
  "articleId": "hc-selection-contiguous-file-group",
  "locale": "it",
  "revision": 2,
  "title": "Scegli un gruppo contiguo di file",
  "summary": "Scegli un gruppo di file consecutivi nell’elenco senza usare Shift per selezionare un intervallo: usa le caselle oppure Seleziona tutto e deseleziona gli elementi esclusi, poi verifica ogni elemento incluso.",
  "category": "files",
  "articleSlug": "selection-contiguous-file-group",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx, apps/web/src/components/library/library-view.tsx. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "selezione gruppo contiguo file",
    "operazioni su più file selezionati",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "a9d3e82df7db05878580d0d0b742ab1cc46a38397a89b9323a3bbd6dda767032"
}
---
Nell’elenco File dell’app web di dosya non puoi selezionare un intervallo con Shift-clic. Per creare un gruppo contiguo, usa le caselle delle righe oppure **Seleziona tutto** e deseleziona le righe fuori dalla sequenza desiderata.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" alt="Procedura per una selezione contigua: ordina gli elementi desiderati, usa Select all se conviene, controlla il primo e l’ultimo elemento e avvia l’azione collettiva quando il conteggio corrisponde agli elementi evidenziati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procedura per una selezione contigua: ordina gli elementi desiderati, usa Select all se conviene, controlla il primo e l’ultimo elemento e avvia l’azione collettiva quando il conteggio corrisponde agli elementi evidenziati. <a class="workflow-map-full" href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Le caselle compaiono al passaggio del puntatore e restano visibili con una selezione. Ctrl-clic su Windows/Linux o Command-clic su macOS seleziona o deseleziona una riga, ma Shift-clic non seleziona un intervallo. I file con blocco completo sono esclusi finché non vengono sbloccati.

## Passaggi

1. Ordina i file in modo che quelli desiderati siano visibili uno accanto all’altro, poi annota il primo e l’ultimo nome.
2. Spunta la casella della prima riga e quella di ogni riga successiva, fino all’ultima.
3. Se vuoi selezionare quasi tutta la pagina, usa invece **Seleziona tutto** e deseleziona ogni file o cartella fuori dalla sequenza.
4. Confronta il conteggio `_N_ selected` con il numero di righe desiderate, incluse eventuali cartelle selezionate.
5. Controlla la prima e l’ultima riga e verifica che non ci siano elementi evidenziati oltre queste righe.
6. Scegli l’azione collettiva solo quando il conteggio corrisponde agli elementi evidenziati; usa **Pulisci** per ricominciare se non coincidono.

**Seleziona tutto** riguarda gli elementi attualmente caricati nella vista ed esclude i file bloccati che non sono stati sbloccati. Può includere anche le cartelle. La condivisione collettiva accetta una cartella o un insieme di file, ma non una selezione mista, anche se gli elementi sembrano contigui.

## Risultato previsto

Tutte le righe desiderate, dalla prima all’ultima, sono selezionate una sola volta, nessuna riga esterna è evidenziata e il conteggio corrisponde agli elementi verificati, senza usare il gesto Shift non supportato.

## Guide correlate

- [Scegli più file](/files/select-multiple-files)
- [Cancella una selezione di file](/files/clear-file-selection)
