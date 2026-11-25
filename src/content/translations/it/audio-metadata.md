---
{
  "articleId": "hc-audio-metadata",
  "locale": "it",
  "revision": 1,
  "title": "Titolo e artista nei metadati audio",
  "summary": "Scopri quali tag audio legge dosya su web, desktop e mobile, quando mostra il nome del file e come risolvere in sicurezza i problemi dovuti a metadati mancanti.",
  "category": "files",
  "articleSlug": "audio-metadata",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/audio/use-audio-tags.ts, packages/audio-player/src/tags/parse.ts, packages/audio-player/src/tags/id3.ts, packages/audio-player/src/tags/mp4.ts, apps/mobile/src/player/metadata/extract.ts e apps/mobile/src/player/metadata/metadataStore.ts il 2026-10-14; la riproduzione in produzione non è stata provata per questa revisione.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "metadati audio",
    "anteprime multimediali e documenti",
    "assistenza dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "013d33fbd81c62ae7e7ac336b1ef7c46bff92fee970d590471b1c89d51256d3c"
}
---
dosya legge i tag audio incorporati nel client usato per aprire il file. La lettura dei metadati non modifica il file, non corregge i tag e non invia i valori dei tag al record del file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" alt="Schema dei metadati audio: un brano aperto, i campi dei tag incorporati, il nome del file usato come alternativa e i limiti di lettura per piattaforma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scopri come dosya mostra titolo, artista, album e copertina incorporati e quali informazioni usa quando non può leggere un tag. <a class="workflow-map-full" href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa può leggere dosya

Sul web e nell’app desktop dosya richiede solo i primi 262.144 byte (256 KiB) del file. Riconosce i tag MP3 ID3v2.2, ID3v2.3 e ID3v2.4 e i metadati della famiglia MP4 nei file `.m4a`, `.mp4` o `.m4b`. L’analisi MP3 può fornire titolo, artista, album, copertina, testo, durata, bitrate e frequenza di campionamento. Quella MP4 può fornire titolo, artista, album, durata e copertina. Le copertine incorporate oltre 2 MiB sono ignorate sia negli MP3 con tag ID3 sia nei file della famiglia MP4.

L’app mobile legge la copia nella cache locale invece di richiedere i tag. Supporta i file della famiglia MP4, oltre a `.aac` e `.alac`, ma salta l’analisi dei tag se il file nella cache supera 50 MiB. L’app memorizza i dati estratti in base a ID, dimensione e data di modifica del file, quindi rilegge una versione modificata o ricaricata.

Ogni client usa il nome del file senza estensione se non è disponibile un titolo incorporato. Sul web e su desktop le righe di artista e album non compaiono se i dati mancano. Su mobile la coda del lettore può usare la cartella che contiene il file o il nome dell’origine come artista alternativo. L’anteprima mobile mostra copertina e tag nella cache solo dopo che il lettore li ha estratti.

## Passaggi

1. Apri **File**, scegli un file audio leggibile dal tuo ruolo e, se usa il blocco completo, sbloccalo prima.
2. Apri l’anteprima audio o il lettore. Confronta titolo, artista e album mostrati con i tag nel file originale, non solo con il suo nome.
3. Sul web o su desktop, controlla le etichette sotto il titolo. dosya può mostrare l’estensione in maiuscolo, la dimensione del file e gli eventuali bitrate e frequenza di campionamento trovati nel tag MP3.
4. Su mobile, riproduci una volta il file nella cache se l’anteprima mostra ancora solo il nome o una copertina audio generica. Torna all’anteprima dopo l’estrazione.
5. Se manca un campo, controlla i limiti della piattaforma indicati sopra. Un blocco ID3 grande, metadati MP4 dopo i primi 256 KiB, una copertina oltre 2 MiB o un file su mobile oltre 50 MiB possono far sì che venga mostrato il nome del file come alternativa.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Anteprima di dosya con il visualizzatore e i dettagli di un file, da usare per confrontare i metadati audio mostrati." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Apri il visualizzatore di file da qui, poi confronta i campi dei tag nel lettore audio con i metadati originali del brano. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il lettore mostra i valori incorporati supportati quando sono presenti e leggibili. Se i tag mancano o sono illeggibili, mostra informazioni alternative senza modificare il file audio archiviato. Un errore di decodifica è diverso dalla mancanza di metadati: sul web compare `This browser can't decode this audio format. Download the file to play it in another app.` e su desktop `This app can't decode this audio format. Download the file to play it in another app.`

## Risoluzione dei problemi

- **Compare il nome del file invece del titolo.** Verifica che il file originale contenga un tag del titolo supportato e che rientri nel limite di lettura della piattaforma.
- **La copertina manca ma i tag di testo compaiono.** Controlla l’immagine incorporata e mantienila entro 2 MiB per un MP3 con tag ID3 o un file della famiglia MP4.
- **Su mobile compaiono ancora i vecchi metadati.** Verifica che la dimensione o la data di modifica del file caricato sia cambiata; questi valori invalidano la cache dei metadati nell’app mobile.
- **Il file non viene riprodotto.** Se compare esattamente il messaggio di decodifica riportato sopra, scaricalo e usa un’altra app. Modificare i tag non aggiunge il supporto al codec.

## Guide correlate

- [Comandi di anteprima multimediale](/files/media-preview-controls)
- [Anteprima dei file](/files/preview-files)
