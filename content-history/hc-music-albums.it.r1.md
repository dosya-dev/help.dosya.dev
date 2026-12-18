---
{
  "articleId": "hc-music-albums",
  "locale": "it",
  "revision": 1,
  "title": "Creare un album in Musica o usare gli album ricavati dai tag",
  "summary": "Scopri i due tipi di album di Musica, crea un tuo album con copertina e dettagli e sappi che modificarlo non cambia mai i file dei brani.",
  "category": "files",
  "articleSlug": "music-albums",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts e apps/api/src/pages/api/upload/[sessionId]/complete.ts. Le opzioni per eliminare un album sono state lette nel codice sorgente dell’app desktop e dell’app per telefono; le relative finestre non sono state aperte.",
  "related": [
    "hc-music-get-started",
    "hc-music-playlists",
    "hc-music-missing-songs",
    "hc-audio-metadata"
  ],
  "keywords": [
    "album musicale",
    "album dai tag",
    "creare un album",
    "modificare un album",
    "copertina dell’album",
    "EP",
    "singolo",
    "I tuoi album"
  ],
  "sourceRevision": 1,
  "sourceHash": "3348e9251e55f7e6996cdbc8ff037a600f075390de121dafdb5ff659d7ff0d44"
}
---
La scheda **Album** di Musica ha due sezioni. Si somigliano, ma funzionano in modo diverso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-albums-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano la scheda Album, la creazione di un album, l’aggiunta dei brani e il controllo dei dettagli dell’album." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Gli album ricavati dai tag li creiamo noi; I tuoi album sono quelli che crei e modifichi tu. <a class="workflow-map-full" href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

- **Dai tag dei tuoi brani** contiene album creati per te a partire dai tag album e artista dell’album dei tuoi file. Non puoi modificarli, condividerli o riordinarli. Per cambiarne uno, cambia i tag nei file stessi.
- **I tuoi album** contiene gli album creati da te o da un collega con **Nuovo album**. Scegli tu la copertina, i dettagli, i brani e chi può vederlo.

## Come vengono raggruppati gli album dai tag

I brani finiscono nello stesso album quando hanno lo stesso nome dell’album e lo stesso artista dell’album, oppure lo stesso artista se manca l’artista dell’album. Maiuscole e spazi in più non contano. Le tracce sono elencate in ordine di disco e di traccia. I brani senza tag dell’album non sono in nessun album ricavato dai tag, ma compaiono comunque in **Brani**. Consulta [Risolvere i brani mancanti o raggruppati male in Musica](/files/music-missing-songs).

## Passaggi

1. In Musica, apri **Ascolta ora** o **Album** e seleziona **Nuovo album**. Se il pulsante è disattivato, il tuo ruolo non può creare album perché non può creare cartelle.
2. Aggiungi una copertina, un titolo e un artista.
3. Scegli un tipo tra Album, EP, Singolo, Live, Mixtape e Compilation, e se vuoi aggiungi data di uscita, genere e descrizione.
4. Aggiungi i brani, poi scegli chi può vedere l’album: solo tu, le persone che scegli o tutti nello spazio di lavoro.
5. Salva, poi apri l’album da **I tuoi album**.
6. Controlla l’ordine delle tracce e seleziona **Riproduci** per verificare il primo brano.

## Cosa cambia quando modifichi un album

**Modifica album** cambia solo l’album in dosya. I tag all’interno dei file dei brani restano invariati, quindi i brani continuano a comparire anche nel loro album originale ricavato dai tag. Se rinomini un album, viene rinominata anche la sua cartella.

Ogni album che crei ha una propria cartella in File dentro **Music**, con il nome dell’album.

## Eliminare un album

- **App web:** se elimini un album, la sua cartella e i brani che contiene restano.
- **App desktop e app per telefono:** scegli tra **Elimina album, mantieni cartella** ed **Elimina album e cartella**. La seconda opzione sposta la cartella e i suoi brani negli elementi eliminati, da cui puoi ripristinarli.

## Risultato previsto

Il tuo album compare in **I tuoi album** con la copertina e l’ordine che hai scelto, e gli album ricavati dai tag continuano a rispecchiare i tag dei file.

## Guide correlate

- [Ascoltare la tua musica in dosya](/files/music-listen)
- [Creare, condividere e ordinare le playlist](/files/music-playlists)
- [Titolo e artista nei metadati audio](/files/audio-metadata)
