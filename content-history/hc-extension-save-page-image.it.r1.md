---
{
  "articleId": "hc-extension-save-page-image",
  "locale": "it",
  "revision": 1,
  "title": "Salvare su dosya un’immagine specifica di una pagina web",
  "summary": "Scegli prima la destinazione, usa Save image to dosya sulla pagina, gestisci il permesso per l’origine solo se richiesto e verifica l’immagine completata.",
  "category": "extension",
  "articleSlug": "extension-save-page-image",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-14 rispetto a apps/extension/src/lib/background/menus.ts, apps/extension/src/lib/capture/capture.ts, apps/extension/src/entrypoints/page.content.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts e apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx. Il comportamento in produzione per il salvataggio di una specifica immagine web non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "estensione salva immagine pagina",
    "dettagli acquisizione estensione browser",
    "aiuto dosya",
    "caricamento file browser"
  ],
  "sourceRevision": 5,
  "sourceHash": "058be25f21659fed0234c32be4ea70a47baafd291fb0bd0bdf0483bbc22ef655"
}
---
Un’immagine web si salva dal menu del tasto destro, usando la destinazione già memorizzata nel popup. Durante l’azione del menu l’estensione non mostra un’anteprima né un selettore della destinazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano l’impostazione di Saving to, la scelta di Save image to dosya, il controllo di ogni host nel banner e il confronto dell’immagine completata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scegli la destinazione prima dell’azione nel menu contestuale, controlla insieme tutti gli host bloccati mostrati e verifica l’immagine risultante. <a class="workflow-map-full" href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Apri **Salva su dosya** e imposta il valore desiderato in **Saving to** prima di tornare alla pagina web.
2. Fai clic destro sull’immagine esatta e scegli **Save image to dosya**. Il browser chiede subito al processo in background di recuperare e accodare l’immagine.
3. Se il recupero diretto è bloccato, riapri il popup e controlla ogni host separato da virgole in **A site blocked saving an image**. **Consenti** richiede insieme tutte le origini HTTP(S) attualmente indicate nel banner: chiudilo con **Non ora** se un host elencato è inatteso.
4. Lascia caricare la riga esistente. Un’immagine oltre il limite di coda di 50 MiB si ferma con **Larger than 50 MB**; **Non ora** lascia non riuscita una riga bloccata.
5. Leggi il nome generato. dosya preferisce un segmento finale utilizzabile dell’URL dell’immagine; altrimenti combina il titolo della pagina con un’estensione ricavata dal tipo di contenuto.
6. Apri la riga completata in **Recent saves** e confronta dimensioni e contenuto visibile con la fonte scelta.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya con la destinazione scelta prima del salvataggio dal menu contestuale di un’immagine web." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Il popup fornisce la destinazione salvata; il menu contestuale della pagina fornisce la fonte dell’immagine. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Dalla riga completata si apre un file immagine nella destinazione scelta prima. L’eventuale permesso copriva solo l’elenco di host controllato nel banner, non tutti i siti all’installazione.

Se l’elemento salvato differisce da quello visibile nella pagina, il sito potrebbe fornire una fonte adattiva o protetta. Controlla il file effettivamente salvato prima di eliminare o acquisire di nuovo qualsiasi elemento.

## Guide correlate

- [Salvare da un browser](/extension/save-from-browser)
- [Scegliere una cartella di salvataggio](/extension/extension-save-folder)
