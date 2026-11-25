---
{
  "articleId": "hc-extension-save-selection",
  "locale": "it",
  "revision": 1,
  "title": "Salvare il testo selezionato da una pagina web",
  "summary": "Salva il testo selezionato in un file generato con titolo e contesto della pagina, poi verifica in dosya il risultato limitato a un milione di caratteri.",
  "category": "extension",
  "articleSlug": "extension-save-selection",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-14 rispetto a apps/extension/src/entrypoints/popup/components/Actions.tsx, apps/extension/src/lib/background/menus.ts, apps/extension/src/lib/capture/selection.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts e apps/extension/src/lib/background/handlers.ts. Il comportamento in produzione per il salvataggio del testo selezionato non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-extension-connect",
    "hc-extension-save"
  ],
  "keywords": [
    "estensione salva selezione",
    "flussi estensione browser",
    "aiuto dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "a9ce9898daba4a2468f515579d5af46c88f6bb67dfbdf2122f99ebf1ecb3da54"
}
---
L’acquisizione della selezione salva il testo non formattato insieme al titolo della pagina e all’URL di origine. Non conserva HTML, immagini, colori o formattazione visiva della pagina.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" alt="Quattro riquadri mostrano la selezione del testo, la scelta di Save selection, l’attesa del file generato e la verifica di Title, Source e contenuto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Salva una selezione di testo non formattato entro il limite con il contesto della pagina, poi esamina il file di testo generato in dosya. <a class="workflow-map-full" href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Evidenzia il testo esatto non sensibile della pagina da conservare. Una selezione composta solo da caratteri di spaziatura non può essere salvata.
2. Apri **Salva su dosya**, controlla **Saving to** e scegli **Save selection**; il testo di aiuto indica **Select text on the page first**.
3. In alternativa fai clic destro sul testo evidenziato e scegli **Save selection to dosya**. Anche la scorciatoia globale salva la selezione quando non è vuota.
4. Se l’estensione risponde **Select some text first**, seleziona di nuovo testo visibile su una pagina supportata e riprova una volta.
5. Attendi il completamento della riga generata `<page title>.txt`. Il contenuto della selezione viene troncato a 1.000.000 di caratteri.
6. Apri il file e verifica il formato esatto: `Title: <document title>`, `Source: <page URL>`, una riga vuota e poi il testo acquisito.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya con Save selection e la destinazione scelta." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Save selection crea un file di testo con il contesto, senza una fase separata di formattazione o anteprima. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

dosya contiene un file `.txt` nella destinazione scelta con titolo della pagina, URL e testo selezionato. Il contenuto resta testo non formattato e rispetta il limite di un milione di caratteri.

Se la scorciatoia globale non trova una selezione, acquisisce invece uno screenshot visibile. Usa l’azione **Save selection** quando il risultato desiderato deve essere inequivocabile.

## Guide correlate

- [Collegare l’estensione](/extension/install-and-connect)
- [Salvare dal browser](/extension/save-from-browser)
