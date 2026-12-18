---
{
  "articleId": "hc-album-create",
  "locale": "it",
  "revision": 1,
  "title": "Creare e gestire gli album",
  "summary": "Crea un album di tipo galleria, viaggio, storia o bacheca, aggiungi o carica foto, rimuovi foto senza rischi ed elimina un album senza perdere file.",
  "category": "files",
  "articleSlug": "album-create",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* e apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. Il comportamento della cartella di un album privato vista da altri membri in File è stato confermato solo nel codice, non su uno spazio di lavoro reale.",
  "related": [
    "hc-album-get-started",
    "hc-album-share",
    "hc-album-places",
    "hc-restore-deleted"
  ],
  "keywords": [
    "creare un album",
    "nuovo album",
    "album fotografico",
    "eliminare un album",
    "togliere una foto da un album",
    "tipo di album",
    "album di viaggio",
    "album storia",
    "album bacheca"
  ],
  "sourceRevision": 1,
  "sourceHash": "fffb39a32e12dd3db7d46fb52afb69abb8f76dedbfb4314e125e0e23be200497"
}
---
Un album raccoglie foto e video da qualsiasi punto dello spazio di lavoro senza spostarli. Puoi crearne uno per un viaggio, un evento o un progetto, cambiarne l’aspetto in seguito e condividerlo quando sei pronto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-create-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-create-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-create-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano la scelta del tipo di album, l’assegnazione del nome, l’aggiunta di foto dalla libreria e il controllo dell’album finito." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Aggiungere foto crea solo un collegamento. Caricarle in un album salva il file nella cartella dell’album. <a class="workflow-map-full" href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-create-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Scegli un tipo

Quando selezioni **Nuovo album**, la finestra ti chiede che aspetto deve avere l’album. Puoi cambiarlo quando vuoi con **Cambia tipo**, e le tue foto restano le stesse.

- **Galleria:** tutte le foto in una griglia, per data.
- **Viaggio:** una mappa del percorso con le foto raggruppate per luogo. Le foto senza posizione stanno alla fine, sotto “Senza posizione”.
- **Storia:** foto grandi e didascalie, giorno per giorno. Proprietari ed editor possono aggiungere a ogni foto una didascalia di massimo 280 caratteri.
- **Bacheca:** un mosaico di idee senza date, con l’ultimo caricamento in cima.

Per creare un album serve il permesso di creare cartelle, perché ogni album ha una propria cartella (vedi sotto).

## Passaggi

1. In Album, apri la scheda **Album** e seleziona **Nuovo album**.
2. Scegli Galleria, Viaggio, Storia o Bacheca.
3. Inserisci un **Nome** (massimo 120 caratteri) e, se vuoi, una descrizione.
4. Seleziona il pulsante di creazione, per esempio **Crea galleria**, e l’album si apre.
5. Seleziona **Aggiungi foto** per sceglierle dalla libreria, oppure **Carica** per inviare nuove foto da questo computer.
6. Controlla il numero di foto nell’intestazione e apri una foto per verificare che sia quella giusta.

I nuovi album sono privati. La finestra lo dice: **Solo tu vedi questo album finché non lo condividi**. Per condividerlo, consulta [Condividere un album con il team o con un link](/files/album-share).

## La cartella dell’album

Ogni album ha una cartella in File, sotto **Album**. Finché l’album è privato, la cartella si chiama semplicemente “Album”, così il titolo resta nascosto. Quando condividi l’album per la prima volta, la cartella prende il nome dell’album.

- **Aggiungi foto** non sposta e non copia mai un file. L’album punta alla foto nel posto in cui si trova già.
- **Carica** salva le nuove foto nella cartella dell’album.
- La cartella è una cartella normale. I membri che possono aprire la cartella Album in File vedono le foto che ci carichi, anche quando l’album è privato. Tieni le foto private in una cartella con restrizioni e aggiungile all’album da lì.

## Rimuovi foto

Seleziona le foto nell’album e scegli **Rimuovi dall’album**. I file restano in File. Le foto che si trovano nella cartella dell’album non si possono semplicemente rimuovere. Una finestra intitolata **Nella cartella di questo album** propone **Sposta fuori da questo album**, che le sposta in una cartella a tua scelta, oppure **Elimina**, che le sposta negli elementi eliminati.

## Elimina un album

Solo il proprietario dell’album può eliminarlo. Seleziona l’icona del cestino, poi **Elimina album**. L’opzione **Mantieni la cartella dell’album e i suoi file** è selezionata in modo predefinito, quindi nessuna foto viene eliminata. Deselezionala per spostare anche la cartella negli elementi eliminati. Gli eventuali link di condivisione dell’album smettono di funzionare.

## Quando un membro se ne va

Un proprietario o un amministratore vede **Album di chi è andato via** nella scheda Album. Seleziona **Prendi in carico** per diventare il proprietario dell’album, così qualcuno potrà di nuovo rinominarlo, condividerlo o eliminarlo.

## Risultato previsto

L’album elenca le foto che hai scelto, ogni foto si apre ancora dalla sua cartella originale e la scheda nella sezione Album mostra **Solo tu vedi questo album** finché non lo condividi.

## Guide correlate

- [Sfogliare foto e video in Album](/files/album-photos)
- [Vedere le foto per luogo e viaggio](/files/album-places)
- [Ripristinare file e cartelle eliminati](/files/restore-deleted)
