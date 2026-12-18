---
{
  "articleId": "hc-music-playlists",
  "locale": "it",
  "revision": 1,
  "title": "Creare, condividere e ordinare le playlist",
  "summary": "Crea una playlist in Musica, aggiungi brani da File, riordinali o rimuovili, condividila con i membri dello spazio di lavoro ed eliminala senza perdere i brani.",
  "category": "files",
  "articleSlug": "music-playlists",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts e apps/api/src/pages/api/upload/[sessionId]/complete.ts. Che un brano ripristinato dal cestino torni nella sua playlist è stato dedotto dalle query, non provato.",
  "related": [
    "hc-music-get-started",
    "hc-music-albums",
    "hc-music-player",
    "hc-mobile-offline-files"
  ],
  "keywords": [
    "playlist",
    "creare una playlist",
    "condividere una playlist",
    "riordinare una playlist",
    "eliminare una playlist",
    "aggiungere brani a una playlist",
    "playlist condivisa"
  ],
  "sourceRevision": 1,
  "sourceHash": "ce51ff5a5ba80608db2e18a73d348ead50ccdd21b9c7b7d0f42810a3e4088d3d"
}
---
Una playlist è un tuo elenco di brani presi da qualsiasi punto dello spazio di lavoro. I brani restano dove sono in File. L’elenco rimanda soltanto ai file, quindi spostarli o rinominarli non la rovina.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-playlists-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano la creazione di una playlist, l’aggiunta di brani da File, la condivisione con un ruolo e il controllo dell’ordine dei brani." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Una playlist rimanda soltanto ai brani; i file restano dove sono in File. <a class="workflow-map-full" href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. In Musica, seleziona **Nuova playlist** in Ascolta ora o nella scheda Playlist.
2. Inserisci un nome (fino a 120 caratteri) e, se vuoi, una descrizione, poi seleziona **Crea**. La nuova playlist si apre.
3. Seleziona **Aggiungi brani**. Cerca nell’elenco **Audio in File**, spunta i brani o usa **Seleziona tutto**, poi seleziona il pulsante per aggiungerli.
4. Trascina le righe per cambiare l’ordine, oppure usa **Sposta su** e **Sposta giù** nel menu di una riga.
5. Per togliere un brano, apri il menu della sua riga e scegli **Rimuovi dalla playlist**.
6. Seleziona **Riproduci** o **Casuale**, poi controlla che il primo brano sia quello che ti aspettavi.

I brani già presenti nella playlist sono contrassegnati da “Nella playlist” e non si possono aggiungere due volte. Una playlist contiene fino a 5.000 brani; quando è piena vedi **Questa playlist è piena**.

## Condividere una playlist

Le nuove playlist sono private. La finestra indica **Solo tu vedi questa playlist finché non la condividi.** Nemmeno i proprietari e gli amministratori dello spazio di lavoro vedono le tue playlist private.

1. Apri la playlist e seleziona **Condividi**. Solo il proprietario della playlist può condividerla.
2. Aggiungi persone per nome o email, oppure attiva **Tutti in questo spazio di lavoro**.
3. Assegna a ciascuno **Può ascoltare**, **Può aggiungere brani** o **Può modificare**.

Una playlist si può condividere con al massimo 100 persone. Per le playlist non esistono link pubblici. Chi non può aprire un brano in File non lo vede, e la playlist gli indica quanti brani sono nascosti.

Se due persone modificano la stessa playlist nello stesso momento, potresti vedere **Questa playlist è cambiata. L’abbiamo ricaricata, quindi riprova.** Ripeti la modifica sulla versione aggiornata.

## Rinominare o eliminare

Apri **Altre azioni** sulla playlist. **Rinomina** è disponibile per il proprietario e per chi può modificarla. **Elimina playlist** è riservata al proprietario e chiede prima **Confermi?**. Eliminare una playlist non elimina mai i file dei brani.

## Sul telefono e sul computer

- **App per telefono:** riordina con Sposta su e Sposta giù, e usa **Salva offline** per tenere una playlist sul telefono.
- **App desktop:** attiva **Tieni su questo Mac** su una playlist per ascoltarla senza connessione. I brani salvati sono elencati in **Su questo Mac**.

## Risultato previsto

La playlist mostra i brani nel tuo ordine, le persone con cui l’hai condivisa vedono i comandi giusti e i file dei brani restano intatti.

## Guide correlate

- [Ascoltare la tua musica in dosya](/files/music-listen)
- [Creare un album in Musica o usare gli album ricavati dai tag](/files/music-albums)
