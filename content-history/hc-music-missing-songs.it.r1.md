---
{
  "articleId": "hc-music-missing-songs",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere i brani mancanti o raggruppati male in Musica",
  "summary": "Scopri perché un brano non è in Musica, compare come Artista sconosciuto o finisce nell’album sbagliato, e correggilo con l’elenco Tag mancanti e i tag del file.",
  "category": "files",
  "articleSlug": "music-missing-songs",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts e apps/api/src/pages/api/upload/[sessionId]/complete.ts. Non è stato confermato se i tag di una versione sostituita di un brano vengono letti di nuovo.",
  "related": [
    "hc-music-get-started",
    "hc-music-albums",
    "hc-audio-troubleshoot-missing-metadata",
    "hc-restore-deleted"
  ],
  "keywords": [
    "brano mancante in Musica",
    "Artista sconosciuto",
    "Album sconosciuto",
    "tag mancanti",
    "album sbagliato",
    "la musica non compare",
    "i brani non compaiono"
  ],
  "sourceRevision": 1,
  "sourceHash": "1ddb7a7eea39e3cd85eb6e7e4e8fc28de0dffe653f6942cca5749b1166c95ea0"
}
---
Musica costruisce la libreria a partire dai file in File e dai tag al loro interno. Quando un brano manca o è nel posto sbagliato, la causa è quasi sempre uno dei controlli qui sotto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano il controllo del formato del file, l’apertura di Tag mancanti, la correzione dei tag con un nuovo caricamento e la ricerca in Brani." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quasi sempre un brano mancante o un album diviso dipendono dai tag all’interno dei file. <a class="workflow-map-full" href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Un brano non compare affatto in Musica

- **Il formato non è supportato.** Musica riproduce MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF, WMA e MKA. Gli altri file audio restano in File.
- **È negli elementi eliminati.** Ripristinalo e tornerà, anche nelle playlist. Consulta [Ripristinare file e cartelle eliminati](/files/restore-deleted).
- **Non puoi aprirlo.** Musica segue i tuoi accessi in File. Una cartella con restrizioni, una cartella bloccata o un file nascosto tengono un brano fuori dalla tua libreria.
- **È appena arrivato.** I caricamenti da dosya compaiono in pochi secondi. I file aggiunti tramite sincronizzazione, SFTP, WebDAV, S3 o un’importazione vengono rilevati entro pochi minuti.
- **La libreria è molto grande.** Ogni spazio di lavoro usa fino a 10.000 brani, partendo dai più recenti.

## Passaggi

1. Apri il brano in File e controlla che la sua estensione sia nell’elenco qui sopra.
2. In Musica, apri **Brani** e scrivi parte del titolo o del nome del file in **Cerca tra i tuoi brani**.
3. Seleziona il filtro **Tag mancanti** per vedere i brani di cui non abbiamo trovato o letto i tag.
4. Correggi i tag con un editor di tag sul tuo computer, per esempio quello della tua app musicale.
5. Carica di nuovo il file corretto, così Musica legge i nuovi tag.
6. Cerca di nuovo in **Brani** e verifica che titolo, artista e album siano corretti.

Musica non modifica mai i tag dei tuoi file, e nemmeno **Modifica album** lo fa.

## Artista sconosciuto o Album sconosciuto

Un brano senza tag dell’artista compare in **Brani** ma non in **Artisti**. Le schede e le pagine che hanno bisogno di un nome mostrano **Artista sconosciuto** o **Album sconosciuto**. Per risolvere, aggiungi il tag mancante al file.

## Un album diviso in più album

I brani finiscono nello stesso album solo quando nome dell’album e artista dell’album coincidono. Un artista ospite in una traccia, o un nome dell’album leggermente diverso, crea un secondo album. Dai a ogni traccia lo stesso tag **artista dell’album**, per esempio il nome del gruppo principale, e lo stesso nome dell’album. Maiuscole e spazi in più non contano.

## Nessuna copertina o nessun testo

Copertine e testi vengono dall’interno del file. Incorpora la copertina o il testo con il tuo editor di tag e carica di nuovo il file. Consulta [Risolvere i problemi dei metadati audio mancanti](/files/audio-troubleshoot-missing-metadata).

## Risultato previsto

Il brano compare in **Brani**, si trova nell’album e nell’artista giusti e non compare più in **Tag mancanti**.

## Guide correlate

- [Ascoltare la tua musica in dosya](/files/music-listen)
- [Creare un album in Musica o usare gli album ricavati dai tag](/files/music-albums)
