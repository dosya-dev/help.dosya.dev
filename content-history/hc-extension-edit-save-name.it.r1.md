---
{
  "articleId": "hc-extension-edit-save-name",
  "locale": "it",
  "revision": 1,
  "title": "Rinominare un elemento salvato dal browser",
  "summary": "Salva con il nome generato dall’estensione, apri l’elemento completato in dosya e rinominalo dopo il caricamento mantenendo l’estensione del file.",
  "category": "extension",
  "articleSlug": "extension-edit-save-name",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-14 rispetto a apps/extension/src/lib/capture/filename.ts, apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/web/src/pages/files.tsx e apps/api/src/pages/api/files/[id]/rename.ts. Il comportamento in produzione per la rinomina di un elemento salvato dal browser non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "estensione modifica nome salvataggio",
    "dettagli acquisizione estensione browser",
    "aiuto dosya",
    "caricamento file browser"
  ],
  "sourceRevision": 5,
  "sourceHash": "0903815c4e959d07599e1862bb3d3a46e2be8187d5b0f449cf8fcb10dac13038"
}
---
L’estensione non offre un campo per il nome del file prima del caricamento. Salva l’elemento con il nome generato, apri la voce completata in dosya e rinominalo lì.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano l’accettazione del nome generato, l’apertura dell’ID del file completato, la scelta di Rename in dosya e il controllo del file rinominato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>L’estensione genera il nome originale; rinomina il file completato in dosya e verifica estensione, contenuto e destinazione. <a class="workflow-map-full" href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Scegli la destinazione dell’estensione e salva una volta lo screenshot, la selezione o l’immagine della pagina; non cercare un campo per il titolo prima del salvataggio, perché non esiste.
2. Annota il nome generato in **Recent saves**. Gli screenshot includono titolo della pagina e data e ora locali, le selezioni usano il titolo con `.txt` e le immagini preferiscono il nome del file sorgente.
3. Attendi il segno di completamento sulla riga, poi fai clic sul corpo della riga per aprire in dosya il file esatto tramite il suo ID.
4. Apri il menu delle azioni del file e scegli **Rinomina**. L’azione richiede il permesso dello spazio di lavoro `rename_files`.
5. Inserisci il nuovo nome desiderato mantenendo l’estensione desiderata, poi conferma la finestra **Rinomina**. L’app web mostra **Rinominato** o **Rinomina non riuscita.**.
6. Riapri il file e verifica nuovo nome, estensione, anteprima e destinazione senza creare un’altra acquisizione dal browser.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya senza campo per il nome del file, con destinazione e azioni di acquisizione." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Il popup genera i nomi automaticamente, quindi la rinomina avviene in dosya dopo il caricamento. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il caricamento originale dell’estensione rimane un solo file e dosya mostra il nome inserito dopo un’operazione **Rinomina** riuscita. Contenuto e destinazione non cambiano.

Se **Rinomina** è assente o l’API restituisce un errore di permesso, chiedi a un amministratore dello spazio di lavoro un ruolo con `rename_files` oppure mantieni il nome generato.

## Guide correlate

- [Salvare da un browser](/extension/save-from-browser)
- [Scegliere una cartella di salvataggio](/extension/extension-save-folder)
