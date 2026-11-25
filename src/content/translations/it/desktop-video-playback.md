---
{
  "articleId": "hc-desktop-video-playback",
  "locale": "it",
  "revision": 1,
  "title": "Riprodurre video nell’app desktop",
  "summary": "Riproduci in streaming un video cloud nel visualizzatore desktop, usa i controlli nativi e risolvi i problemi se Chromium non decodifica il codec video o audio del file.",
  "category": "desktop",
  "articleSlug": "desktop-video-playback",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-14 rispetto a apps/desktop/src/renderer/components/files/FileViewer.tsx e apps/desktop/src/renderer/lib/file-type.ts. Verificati estensioni indirizzate al lettore, streaming dall’URL grezzo, controlli nativi, richiesta di riproduzione automatica, messaggio di errore codec e download alternativo. Non è stato trovato un test dedicato alla riproduzione video; il comportamento in produzione non è stato riprovato.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "riproduzione video desktop",
    "riproduzione multimediale desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "97052c2e92cc57ccbd322b5e50f98c19872296d28c0eff2abd2ecd3722c91b8b"
}
---
Il visualizzatore desktop riproduce in streaming il file cloud scelto nel lettore video nativo di Chromium. Aprire il video o spostarsi al suo interno è un’operazione di sola lettura e non crea una nuova versione; il download crea invece una copia locale separata.

<figure class="help-screenshot"><a href="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp" alt="Visualizzatore desktop con riproduzione video nativa, sequenza temporale, volume, schermo intero e download alternativo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>I contenitori supportati vengono riprodotti tramite i controlli Chromium; un codec non supportato porta all’opzione di download. <a href="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

dosya indirizza i file MP4, MOV, AVI, MKV, WebM, WMV e FLV alla vista video. L’estensione determina il visualizzatore, ma la riproduzione dipende comunque dai codec disponibili nel runtime desktop installato. Devi avere il permesso di vedere il file nello spazio di lavoro attivo.

## Procedura

1. Apri il video da **File**. Il visualizzatore richiede la riproduzione automatica, ma le regole del sistema operativo o del runtime potrebbero richiedere di premere **Riproduci**.
2. Usa la sequenza temporale nativa per spostarti e il controllo dell’altoparlante per cambiare il volume.
3. Scegli il controllo nativo dello schermo intero, poi esci con lo stesso controllo o con **Esc**.
4. Verifica che la posizione corrente resti corretta dopo lo spostamento e la pausa.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vista Files desktop di dosya per scegliere il video sorgente e tornare dopo la riproduzione." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Tornare a File dopo la visione conferma che i controlli di riproduzione non hanno sostituito o modificato il video archiviato. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

La riproduzione usa l’URL grezzo autorizzato del file; dosya non salva prima l’intero video come file locale visibile all’utente. Posizione, volume e schermo intero sono impostazioni temporanee del visualizzatore.

## Risultato previsto

Uno streaming supportato risponde ai controlli Chromium di riproduzione, pausa, sequenza temporale, volume e schermo intero. Chiudere il visualizzatore lascia invariato l’oggetto cloud archiviato.

## Risoluzione dei problemi

Se la vista mostra **“Questa app non può decodificare questo video. Scaricalo e aprilo con un lettore come VLC, che decodifica tutto.”**, scegli **Scarica** e apri la copia salvata in un lettore adatto. I contenuti AVI e WMV o i file MKV con audio DTS o video a 10 bit possono essere indirizzati correttamente ma non essere decodificati.

Se la riproduzione si blocca senza il messaggio di decodifica, verifica l’accesso alla rete e riapri il file. L’estensione da sola non garantisce il supporto di ogni flusso contenuto.

## Guide correlate

- [Usare le anteprime multimediali](/files/media-preview-controls)
- [Gestire la coda audio](/files/audio-queue)
