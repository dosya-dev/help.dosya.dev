---
{
  "articleId": "hc-extension-confirm-workspace",
  "locale": "it",
  "revision": 1,
  "title": "Verificare account e spazio di lavoro dell’estensione",
  "summary": "Controlla l’email dell’account connesso e la destinazione Saving to prima dell’acquisizione, poi verifica lo spazio di lavoro e la cartella usati dall’elemento in coda.",
  "category": "extension",
  "articleSlug": "extension-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-14 rispetto a apps/extension/src/entrypoints/popup/components/Header.tsx, apps/extension/src/entrypoints/popup/components/DestinationRow.tsx, apps/extension/src/entrypoints/popup/components/FolderPicker.tsx, apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/lib/store/prefs.ts, apps/extension/src/lib/background/handlers.ts e apps/extension/src/lib/api/routes.ts. Il comportamento in produzione per la verifica di account e spazio di lavoro dell’estensione non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "verificare spazio di lavoro estensione",
    "dettagli acquisizione estensione browser",
    "aiuto dosya",
    "caricamento file browser"
  ],
  "sourceRevision": 5,
  "sourceHash": "6e3de61f49598016215fec4a7ffc7b1f33ad5be4b9405b0ff7bd8fa558def376"
}
---
L’estensione mostra identità e destinazione in due punti: il pulsante dell’account nell’intestazione contiene l’email dell’account connesso, mentre **Saving to** identifica spazio di lavoro e cartella usati dalla prossima acquisizione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la lettura dell’email Account, il controllo di Saving to, la scelta della destinazione e la verifica della riga di prova completata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confronta il profilo del browser con l’email Account e verifica che l’acquisizione in coda abbia usato spazio di lavoro e cartella controllati. <a class="workflow-map-full" href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Apri **Salva su dosya** nel profilo del browser da usare per l’acquisizione e leggi l’email mostrata dal pulsante **Account**.
2. Leggi il valore sotto **Saving to**. Appare come `<workspace> / <folder>`; se non è salvata alcuna destinazione, il pulsante indica **Choose a folder**.
3. Scegli la riga della destinazione. In **Choose a folder**, cambia spazio di lavoro se appare il selettore, cerca nell’elenco delle cartelle e scegli quella desiderata.
4. Se l’account non ha una scelta salvata, controlla attentamente la radice scelta automaticamente. L’estensione sceglie il primo spazio di lavoro idoneo non cifrato; gli spazi Vault non vengono offerti.
5. Acquisisci un elemento di prova non sensibile. Cambiare **Saving to** in seguito influisce sulle acquisizioni successive e non sposta la prova già in coda.
6. Apri la riga completata in **Recent saves** e verifica che l’etichetta della cartella corrisponda allo spazio di lavoro e alla cartella scelti al passaggio 3.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya con area dell’account connesso, riga Saving to e azioni di acquisizione." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>L’email identifica l’account dosya; l’etichetta combinata Saving to identifica la destinazione. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il popup mostra l’email desiderata e `<workspace> / <folder>` e la prova completata si apre in quella destinazione. La scelta rimane dopo la chiusura e la riapertura del popup.

Vengono conservate solo cinque destinazioni recenti. Quando c’è un solo spazio di lavoro idoneo, il selettore delle cartelle potrebbe non mostrare un selettore degli spazi di lavoro.

## Guide correlate

- [Salvare da un browser](/extension/save-from-browser)
- [Scegliere una cartella di salvataggio](/extension/extension-save-folder)
