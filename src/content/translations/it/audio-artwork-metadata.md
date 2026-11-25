---
{
  "articleId": "hc-audio-artwork-metadata",
  "locale": "it",
  "revision": 1,
  "title": "Controllare copertina e metadati audio",
  "summary": "Controlla titolo, artista, album, copertina, bitrate e frequenza di campionamento nel browser e scopri il limite di lettura dei tag di 256 KiB e le alternative per formato.",
  "category": "files",
  "articleSlug": "audio-artwork-metadata",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/audio/use-audio-tags.ts, apps/web/src/components/audio/audio-player.tsx, packages/audio-player/src/tags/parse.ts, packages/audio-player/src/tags/id3.ts e packages/audio-player/src/tags/mp4.ts. Nessun contenuto multimediale testato in produzione.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "copertina metadati audio",
    "riproduzione audio avanzata",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "736e287fa587d9c4e7797e096acf69af7af479598d8cca20b4df172de4eb2c7a"
}
---
Il lettore web legge un intervallo di 256 KiB dall’inizio del file audio e interpreta localmente nel browser i tag incorporati riconosciuti. Non riscrive questi tag in dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" alt="Verifica dei metadati audio: apri il lettore web, confronta titolo, artista, album e copertina, controlla il limite iniziale di 256 KiB e le alternative." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verifica dei metadati audio: apri il lettore web, confronta titolo, artista, album e copertina, controlla il limite iniziale di 256 KiB e le alternative. <a class="workflow-map-full" href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Origini dei tag supportate

Per gli MP3 vengono riconosciuti titolo, artista, album, copertina incorporata e testo dai tag ID3v2.2, v2.3 e v2.4, oltre a bitrate e frequenza di campionamento. Per MP4/M4A possono essere disponibili titolo, artista, album, durata e copertina, ma non testo, bitrate o frequenza di campionamento in questo lettore. Nel visualizzatore web, tutti i dati dei tag e della copertina devono trovarsi nei primi 256 KiB prelevati dal file. Il parser condiviso rifiuta anche ogni singola copertina JPEG o PNG oltre 2 MiB quando chi lo richiama fornisce più dati.

## Passaggi

1. Apri un file audio nel visualizzatore di file del browser e attendi che termini la richiesta dell’intervallo per i metadati.
2. Confronta il titolo in evidenza nel lettore con il nome del file dosya. Se non trova un titolo incorporato, il lettore elimina l’estensione e usa il resto del nome.
3. Controlla le righe di artista e album. I valori mancanti vengono semplicemente omessi; dosya non crea etichette **Unknown artist** o **Unknown album**.
4. Controlla l’area della copertina. Se è incorporata e valida, viene mostrata; altrimenti compare un riquadro alternativo con un’icona audio e l’estensione.
5. Leggi le etichette sotto le informazioni identificative. Estensione e dimensione del file sono sempre disponibili, mentre bitrate e frequenza di campionamento compaiono solo se estratti dal parser.


### Perché metadati corretti possono sembrare assenti

Il visualizzatore web richiede solo i byte `0–262143`. Una grande copertina iniziale può occupare quell’intervallo, rendendo indisponibile un frame ID3 o un atomo MP4 `moov` successivo. Il limite separato di 2 MiB per la copertina nel parser non estende la lettura web di 256 KiB. Anche per i contenitori non supportati vengono usate le alternative senza avviso. Il lettore non mostra un errore di analisi dei metadati perché la riproduzione potrebbe comunque funzionare.

Per correggere i tag originali, modifica una copia locale con un editor di tag affidabile e carica il contenuto corretto come file o versione, a seconda delle tue esigenze. Il caricamento cambia il contenuto nel cloud e può interessare chi usa la versione attuale; ricontrolla titolo e copertina dopo l’elaborazione dei nuovi byte.

## Risultato previsto

Il lettore mostra tutti i campi supportati trovati nell’intervallo iniziale esaminato e, se necessario, usa il nome del file o una copertina alternativa. La lettura dei metadati non crea oggetti nel cloud né modifica il file audio.

## Guide correlate

- [Visualizzare l’anteprima dei file multimediali](/files/media-preview-controls)
- [Risolvere i problemi dei metadati audio mancanti](/files/audio-troubleshoot-missing-metadata)
