---
{
  "articleId": "hc-lightroom-set-gallery-cover",
  "locale": "it",
  "revision": 1,
  "title": "Impostare la copertina di una galleria Lightroom",
  "summary": "Scegli una foto già pubblicata, usa il comando per impostarla come copertina, verifica la finestra di conferma e controlla la copertina nella galleria pubblica.",
  "category": "integrations",
  "articleSlug": "lightroom-set-gallery-cover",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/Info.lua, apps/api/src/pages/api/galleries/[id].ts e apps/api/src/lib/galleries/store.ts. Il comportamento in produzione per “Set a Lightroom gallery cover” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "lightroom impostare copertina galleria",
    "ciclo di vita galleria Lightroom",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "aa99c762c3b3bba43ca17177af073e68e450f46ae8e35cb96f5c99a5787c4480"
}
---
Il comando per la copertina accetta la foto attualmente selezionata in Lightroom solo se è già pubblicata nella raccolta dosya scelta. Non può usare una foto non pubblicata o pubblicata in un’altra galleria.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: scegli una raccolta pubblicata e una foto, imposta la copertina della galleria e distingui il successo dall’errore per foto non pubblicata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: scegli una raccolta pubblicata e una foto, imposta la copertina della galleria e distingui il successo dall’errore per foto non pubblicata. <a class="workflow-map-full" href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Nel modulo **Library**, scegli la raccolta pubblicata dosya desiderata nel pannello **Publish Services**.
2. Pubblica la raccolta almeno una volta. Senza un ID remoto della galleria, il plugin mostra **Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.**
3. Imposta come foto di destinazione una foto già pubblicata. Evidenziare soltanto un’immagine locale non pubblicata non basta.
4. Scegli **Library → Plug-in Extras → Set as gallery cover**.
5. Attendi **Gallery cover updated**. **This photo is not published in this gallery yet. Publish first.** indica che il record della foto pubblicata non è stato trovato in quella raccolta.
6. Apri il link della galleria in un browser senza accesso e verifica che l’immagine desiderata sia usata come copertina senza modificare l’ordine degli elementi.

L’API accetta `cover_file_id` solo se il file è registrato nella stessa galleria. Cambiare copertina aggiorna i metadati della galleria; non copia, rielabora, crea versioni né elimina la foto.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Riferimento per impostare una copertina Lightroom: scheda dell’integrazione Lightroom Classic con illustrazione di un diaframma fotografico." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per impostare una copertina Lightroom: scheda dell’integrazione Lightroom Classic con illustrazione di un diaframma fotografico. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Appare la finestra di conferma e la galleria pubblica usa come copertina la foto pubblicata scelta. Il file resta nella stessa cartella dosya e non viene creato alcun elemento aggiuntivo nella galleria.

Un avviso di connessione indica che il plugin non ha credenziali utilizzabili. Un rifiuto API può anche indicare che la galleria è fuori dallo spazio di lavoro della chiave, appartiene a un altro membro senza `view_all_shares` o non contiene più la foto.

## Guide correlate

- [Pubblicare una galleria](/integrations/lightroom-publish-gallery)
- [Modificare le opzioni della galleria](/integrations/lightroom-edit-gallery-options)
