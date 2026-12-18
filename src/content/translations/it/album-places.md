---
{
  "articleId": "hc-album-places",
  "locale": "it",
  "revision": 1,
  "title": "Vedere le foto per luogo e viaggio",
  "summary": "Usa la scheda Luoghi per vedere le foto con una posizione raggruppate in viaggi, apri un viaggio sulla mappa del percorso e capisci perché manca una foto.",
  "category": "files",
  "articleSlug": "album-places",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* e apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. Il raggruppamento in viaggi è stato confrontato con il codice di raggruppamento, non con una grande libreria di foto reale.",
  "related": [
    "hc-album-get-started",
    "hc-album-search",
    "hc-map-missing-photo",
    "hc-album-create"
  ],
  "keywords": [
    "Luoghi dosya",
    "viaggi nelle foto",
    "foto sulla mappa",
    "foto con GPS",
    "album di viaggio",
    "foto per luogo",
    "posizione mancante"
  ],
  "sourceRevision": 1,
  "sourceHash": "942386f5fdbc7d3910c2707ad79a276c28824c514da3f6a9388135d6ab787024"
}
---
Luoghi raggruppa foto e video in viaggi usando la posizione che la fotocamera o il telefono ha salvato in ogni file. La scheda di un viaggio mostra alcune copertine, una piccola mappa del percorso, le date e il numero di elementi.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-places-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-places-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-places-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano l’apertura di Luoghi, la scelta della scheda di un viaggio, la mappa del percorso e il controllo di una foto senza luogo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>In Luoghi compaiono solo foto e video che contengono una posizione reale. <a class="workflow-map-full" href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-places-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Come nascono i viaggi

- Contano solo gli elementi con dati GPS reali nei dettagli EXIF. Le foto senza posizione non compaiono mai qui.
- Gli elementi entrano nello stesso viaggio finché tra l’uno e l’altro non passano più di due giorni, e un viaggio dura al massimo circa un mese.
- Ogni viaggio prende il nome dalle località più vicine, per esempio “Kaş · Kalkan +2”.
- Le foto archiviate sono escluse. Consulta [Archiviare le foto per riordinare la timeline](/files/album-archive).
- Se più di 20.000 tuoi elementi hanno un luogo, vengono raggruppati solo i 20.000 più recenti, e la pagina lo segnala.

## Passaggi

1. In Album, apri la scheda **Luoghi**.
2. Scorri le schede dei viaggi. L’intestazione indica quanti viaggi abbiamo trovato.
3. Seleziona un viaggio per aprire la mappa del percorso, con una sezione numerata per ogni luogo.
4. Apri una foto, oppure fai clic con il tasto destro per **Metti in album** o **Archivia**.
5. Per conservare un viaggio, seleziona le sue foto nella timeline e aggiungile a un album di tipo **Viaggio**, che mostra lo stesso tipo di mappa del percorso.
6. Controlla la foto che ti aspettavi. Se manca, apri i suoi dettagli in File e cerca una posizione.

## Quando una foto non è in Luoghi

- **Il file non contiene una posizione.** Molte app eliminano la posizione quando condividi o esporti una foto. Carica invece l’originale.
- **È archiviata.** Ripristinala dalla scheda **Archivio**.
- **Non puoi aprirla.** Luoghi segue le stesse regole di accesso di File.

Se un viaggio che hai aperto dice **Questo viaggio non c’è più.**, le sue foto sono state spostate, archiviate o eliminate dopo che l’elenco è stato creato. Torna in **Luoghi** per vedere i viaggi attuali.

## Risultato previsto

Ogni foto con una posizione che puoi aprire appartiene a un viaggio, e i viaggi sono elencati dal più recente.

## Guide correlate

- [Cercare le foto per persona, luogo o data](/files/album-search)
- [Creare e gestire gli album](/files/album-create)
