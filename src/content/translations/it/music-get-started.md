---
{
  "articleId": "hc-music-get-started",
  "locale": "it",
  "revision": 1,
  "title": "Ascoltare la tua musica in dosya",
  "summary": "Apri Musica per ascoltare i brani che conservi in File, con album e artisti ricavati dai tag, e scopri quali formati e quali cartelle vengono considerati.",
  "category": "files",
  "articleSlug": "music-listen",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts e apps/api/src/pages/api/upload/[sessionId]/complete.ts. Non è stato misurato in produzione quanto tempo impiega una grande libreria già esistente a comparire dopo la prima apertura di Musica.",
  "related": [
    "hc-music-playlists",
    "hc-music-albums",
    "hc-music-player",
    "hc-music-missing-songs",
    "hc-carplay-browse-library"
  ],
  "keywords": [
    "Musica dosya",
    "libreria musicale",
    "ascoltare la mia musica",
    "ascoltare musica su dosya",
    "lettore musicale",
    "Ascolta ora",
    "formati audio supportati"
  ],
  "sourceRevision": 1,
  "sourceHash": "ae090654d5ebcf165d87b3b1ee2c9f5ba3886860c8de5d1f837b6dba7e044b1a"
}
---
Musica è un lettore musicale costruito sui tuoi file. Troviamo i brani che conservi in dosya e ricaviamo album e artisti dai loro tag, così non devi riordinare niente a mano. I brani restano dove sono in File.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-listen-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano l’apertura di Musica dalla barra laterale di File, la schermata introduttiva, la sezione Ascolta ora e la riproduzione di un brano." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Musica trova i brani che conservi già in File e li raggruppa in base ai tag. <a class="workflow-map-full" href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Musica è inclusa in ogni spazio di lavoro che non è crittografato da un capo all’altro. Se vedi **Musica non è disponibile in questo spazio di lavoro.**, in quello spazio di lavoro è disattivata. Contatta l’assistenza e la controlleremo.
- Il tuo ruolo deve avere il permesso **Accedi a Musica**. I ruoli predefiniti Proprietario, Amministratore, Membro e Lettore lo hanno.
- Musica funziona nell’app web, nell’app desktop e nell’app per telefono. Le tue playlist ti seguono da un’app all’altra e anche in auto con CarPlay.

## Quali brani compaiono

- **Formati:** MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF, WMA e MKA.
- **Cartelle:** ogni file audio dello spazio di lavoro che non è negli elementi eliminati, in qualsiasi cartella. Vedi solo i brani che puoi aprire in File.
- **Tag:** leggiamo titolo, artista, album, artista dell’album, numero di traccia e di disco, anno, genere e copertina incorporata. Un brano senza tag del titolo compare con il nome del file.
- **Dimensioni della libreria:** fino a 10.000 brani per spazio di lavoro. Oltre questo numero vengono usati i caricamenti più recenti.

## Passaggi

1. Nella barra laterale di File, seleziona **Musica**. Si trova subito sotto Album.
2. Nella schermata introduttiva, **Tutta la tua musica in un solo posto**, seleziona **Ascolta ora**. Se non hai ancora musica, seleziona prima **Aggiungi brani**.
3. Usa le schede **Ascolta ora**, **Playlist**, **Album**, **Artisti** e **Brani**.
4. Seleziona un brano, un album o una playlist per avviare la riproduzione.
5. Guarda la barra del lettore in basso. Mentre la musica suona, la voce Musica nella barra laterale mostra un piccolo equalizzatore.
6. Controlla **Riprendi l’ascolto** in Ascolta ora. Il brano che hai ascoltato dovrebbe essere il primo.

**Aggiungi brani** carica solo file audio e li mette in una cartella **Music** al livello principale, se hai il permesso di creare cartelle. Gli altri file vengono saltati con il messaggio **Abbiamo escluso i file che non sono brani.** I nuovi caricamenti vengono letti in pochi secondi. I brani che arrivano in altro modo, per esempio tramite sincronizzazione o SFTP, compaiono entro pochi minuti.

## Ascolta ora

- **Riprendi l’ascolto:** le ultime sei cose che hai ascoltato.
- **Creato per te:** **Preferiti**, **Aggiunti di recente** (ultimi 30 giorni), **Più ascoltati** (i tuoi ultimi 30 giorni) e **Tag mancanti**.
- **Playlist**, **I tuoi album** e **Dai tag dei tuoi brani**, ognuna con **Vedi tutto**.

Un ascolto viene contato dopo 30 secondi, oppure alla fine di un brano più breve.

## Risultato previsto

I tuoi brani compaiono in **Brani**, raggruppati in album e artisti in base ai tag, e si possono riprodurre da qualsiasi pagina di Musica.

## Guide correlate

- [Creare, condividere e ordinare le playlist](/files/music-playlists)
- [Usare il lettore di Musica e In riproduzione](/files/music-player)
- [Risolvere i brani mancanti o raggruppati male in Musica](/files/music-missing-songs)
- [Esplorare la libreria audio dosya in auto](/files/carplay-browse-library)
