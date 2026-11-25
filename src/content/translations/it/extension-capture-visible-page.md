---
{
  "articleId": "hc-extension-capture-visible-page",
  "locale": "it",
  "revision": 1,
  "title": "Acquisire la pagina visibile con l’estensione",
  "summary": "Acquisisci l’area visibile del browser, riconosci il rifiuto che richiede un caricamento riprendibile oltre 50 MiB e verifica il PNG completato da Recent saves.",
  "category": "extension",
  "articleSlug": "extension-capture-visible-page",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-14 rispetto a apps/extension/src/entrypoints/popup/components/Actions.tsx, apps/extension/src/lib/background/handlers.ts, apps/extension/src/lib/capture/screenshot.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts, apps/extension/src/entrypoints/background.ts e apps/api/src/pages/api/upload/file.ts. Il comportamento in produzione per l’acquisizione della pagina visibile con l’estensione non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "estensione acquisire pagina visibile",
    "dettagli acquisizione estensione browser",
    "aiuto dosya",
    "caricamento file browser"
  ],
  "sourceRevision": 5,
  "sourceHash": "2dfa8bd9f4f17e039104da1de783b5621a53f1e6c4ed1f13785ff39552dcd2c6"
}
---
L’acquisizione della pagina visibile registra esattamente l’area del browser visibile quando scegli **Salva screenshot visibile**. L’estensione mette subito in coda il PNG, quindi prepara la pagina prima di avviare il salvataggio.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la preparazione dell’area visibile, la verifica di Saving to, la scelta di Save visible screenshot e il rifiuto oltre 50 MiB che richiede il caricamento riprendibile." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prepara l’area visibile e la destinazione, acquisisci una volta e distingui il rifiuto per dimensioni eccessive del caricamento singolo da un PNG completato. <a class="workflow-map-full" href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Chiudi menu, avvisi sui cookie, dettagli dell’account o sovrapposizioni private che non devono apparire nell’immagine, poi scorri fino all’area esatta da conservare.
2. Apri **Salva su dosya** e leggi l’email dell’account e lo spazio di lavoro e la cartella in **Saving to**. Usa **Choose a folder** prima dell’acquisizione se la destinazione è errata.
3. Scegli **Salva screenshot visibile**. Il popup mostra **Cmd Shift S** su macOS e **Ctrl Shift S** altrove, ma la scorciatoia salva prima il testo selezionato; usa il pulsante quando c’è una selezione nella pagina.
4. Lascia terminare la riga in coda invece di acquisire di nuovo la stessa area. Il percorso di caricamento singolo rifiuta un PNG oltre 50 MiB con **Files over 50 MB use /api/upload/init and the resumable upload**; una pagina browser limitata mostra **This page cannot be captured**.
5. Trova il PNG generato in **Recent saves**. Il nome segue `<page title> YYYY-MM-DD HH.MM.png`; i caratteri non sicuri diventano trattini e un titolo inutilizzabile diventa `untitled`.
6. Apri la riga completata e confronta il PNG salvato con l’area preparata. Le notifiche del browser possono anche indicare **Salvato in dosya**, ma su Safari la verifica avviene nel popup.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya con destinazione Saving to e azione per acquisire la schermata visibile." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Il popup accoda direttamente l’area visibile corrente; non mostra un’anteprima separata dello screenshot. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Apri il PNG completato da **Recent saves** nella destinazione scelta prima dell’acquisizione. Contiene solo l’area visibile, usa il nome generato con data e ora e ha una conferma in coda.

Se la riga indica **Waiting for network**, lascia l’acquisizione in coda. Dopo un errore definitivo usa **Retry now** sulla riga invece di creare un’altra acquisizione.

## Guide correlate

- [Salvare da un browser](/extension/save-from-browser)
- [Scegliere una cartella di salvataggio](/extension/extension-save-folder)
