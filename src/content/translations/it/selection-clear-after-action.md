---
{
  "articleId": "hc-selection-clear-after-action",
  "locale": "it",
  "revision": 1,
  "title": "Deselezionare dopo un’azione collettiva",
  "summary": "Deseleziona file e cartelle sul web, scopri quali azioni collettive completate lo fanno automaticamente ed evita che gli ID selezionati restino attivi passando da una vista all’altra.",
  "category": "files",
  "articleSlug": "selection-clear-after-action",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice esaminato localmente il 2026-10-14 rispetto a apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx, apps/web/src/lib/bulk-run.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "deselezionare dopo un’azione",
    "operazioni su più file selezionati",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "1844f133d4710147599fe69077290f8e7c8befc278670c54433b7b756d0b6f61"
}
---
Nella pagina File sul web, i file e le cartelle selezionati sono memorizzati separatamente, mentre la barra delle azioni collettive ne mostra il conteggio combinato. Usa **Pulisci** quando vuoi uscire dalla modalità di selezione senza avviare un’altra azione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" alt="Procedura per cancellare la selezione: controlla il conteggio combinato, premi Clear, lascia il contesto precedente e verifica che la successiva selezione innocua parta da uno." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Per cancellare la selezione, controlla il conteggio combinato, premi <strong>Pulisci</strong>, lascia il contesto precedente e verifica che la successiva selezione innocua parta da uno. <a class="workflow-map-full" href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

Spostamento, eliminazione reversibile, eliminazione definitiva, ripristino e altre operazioni collettive riuscite cancellano la selezione dopo il completamento. La pagina la cancella anche quando cambiano cartella o vista, tipo di libreria, ricerca o spazio di lavoro attivo. Se annulli una finestra di conferma, le righe originali possono restare selezionate per permetterti di cambiare scelta.

## Passaggi

1. Leggi il conteggio `_N_ selected` e controlla ogni file e cartella evidenziati prima di procedere.
2. Completa o annulla la finestra di conferma mentre la modalità di selezione è ancora visibile; non presumere che Annulla abbia cambiato gli ID selezionati.
3. Premi **Pulisci** sul lato destro della barra delle azioni collettive per svuotare sia la selezione dei file sia quella delle cartelle.
4. Verifica che la barra si chiuda e che ogni casella di riga o evidenziazione del riquadro torni allo stato non selezionato.
5. Se vuoi un contesto di selezione chiaramente nuovo, naviga o cerca solo dopo aver cancellato la selezione.
6. Scegli una riga innocua e verifica che il nuovo conteggio parta da 1 prima della successiva operazione collettiva.

Un’operazione collettiva in corso può non essere annullabile anche se in seguito la selezione viene cancellata; cancellare la selezione nell’interfaccia non annulla le richieste già inviate. L’eliminazione richiede conferma e può aver già modificato gli elementi quando appare lo stato finale. Usa **Ripristina** da **Eliminati** per l’eliminazione reversibile; quella definitiva resta irreversibile.

## Risultato previsto

Nessun file o cartella precedentemente selezionato resta evidenziato, la barra delle azioni collettive è chiusa e la riga selezionata successivamente avvia un nuovo conteggio indipendente dall’azione completata o annullata.

## Guide correlate

- [Selezionare più file](/files/select-multiple-files)
- [Deselezionare i file](/files/clear-file-selection)
