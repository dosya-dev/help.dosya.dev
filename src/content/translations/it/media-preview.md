---
{
  "articleId": "hc-media-preview",
  "locale": "it",
  "revision": 1,
  "title": "Usare i controlli di anteprima per immagini, audio e video",
  "summary": "Visualizza in anteprima immagini, audio e video in dosya, usa i controlli disponibili per ogni formato e gestisci i limiti del browser senza modificare gli originali.",
  "category": "files",
  "articleSlug": "media-preview-controls",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/components/file-preview-image.tsx, apps/web/src/lib/helpers.ts e apps/mobile/src/viewer/useFilePreview.ts. La distribuzione delle anteprime in produzione non è stata testata e non è stata eseguita alcuna operazione in produzione. Verifica circoscritta del codice sorgente il 2026-10-23 rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/components/video/video-player.tsx, packages/video-player/src/controls.ts e packages/video-player/src/player.ts: il video sul web usa ora i controlli di dosya, salti di dieci secondi, velocità di riproduzione e indicatori dei commenti sulla sequenza temporale, non i controlli nativi del browser. Il download nell’intestazione del visualizzatore punta ancora alla versione attuale; per scaricare versioni precedenti si usano i link nelle rispettive righe. Mantenuta la data originale della revisione completa; nessuna operazione sui contenuti multimediali in produzione.",
  "related": [
    "hc-preview-files",
    "hc-download-files"
  ],
  "keywords": [
    "anteprima immagini",
    "anteprima video",
    "anteprima audio",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 7,
  "sourceHash": "a5a470505b6a9468ad51ad1e05384eebca51f22220f7d06c064b28e4ec0e6545"
}
---
dosya mostra l’anteprima dei contenuti multimediali archiviati senza sostituirne i dati. L’apertura può leggere l’originale o una miniatura generata, ma riproduzione, zoom, spostamento nel contenuto e cambio di pannello non creano una nuova versione del file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" alt="Flusso del visualizzatore multimediale di dosya con zoom immagini, riproduzione video nel browser, comandi audio e download del file originale come alternativa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scegli i controlli per il tipo di contenuto, poi usa Scarica se il browser non riesce a decodificare il formato archiviato. <a class="workflow-map-full" href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Apri **File** nello spazio di lavoro che contiene i file multimediali. L’ambito della cartella, le regole sugli elementi nascosti e la password del **blocco completo** continuano a determinare se i dati sono accessibili.
- Controlla nome del file, estensione, dimensione visualizzata e versione. Il visualizzatore può aprire una versione precedente da **Versioni**, quindi non dare per scontato che mostri sempre i dati più recenti.
- La riproduzione nel browser dipende sia dal contenitore sia dal codec. dosya riconosce immagini tra cui PNG, JPEG, GIF, WebP, AVIF, BMP, SVG, ICO, HEIC e HEIF; il riconoscimento di video e audio non garantisce che ogni browser possa decodificare il file.

## Passaggi

1. Scegli un file multimediale in **File** per aprire il visualizzatore a schermo intero. Usa **File precedente** e **File successivo**, oppure le frecce sinistra e destra, per passare tra i file caricati.
2. Per un’immagine usa **Rimpicciolisci**, **Ingrandisci** e **Adatta allo schermo**. Sul web desktop lo zoom procede a intervalli di 25 punti dal 25% al 300%; **Adatta allo schermo** lo riporta al 100%. Questi controlli nell’intestazione sono nascosti sugli schermi stretti.
3. Per i video usa i controlli di dosya per riproduzione/pausa, sequenza temporale, volume, velocità e schermo intero. Il lettore offre anche salti avanti e indietro di dieci secondi. La riproduzione si avvia automaticamente quando le impostazioni del browser lo consentono.
4. Per l’audio usa **Riproduci** o **Pausa**, il controllo di avanzamento, i comandi per andare avanti o indietro di 15 secondi, il volume e la velocità. Oltre 80 MiB l’analisi della forma d’onda viene saltata, ma resta disponibile un semplice cursore di avanzamento.
5. Apri **Dettagli** per verificare tipo, regione, autore del caricamento e dimensione. Usa **Scarica** nell’intestazione per ottenere una copia locale della versione attuale. Selezionare un’anteprima precedente non modifica quel link; per scaricare i dati di una versione precedente usa l’icona di download nella relativa riga nel pannello dei dettagli di File.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="PNG supportato aperto in dosya, con immagine al centro accanto al pannello dei dettagli del file." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’area dell’immagine mantiene visibili il nome e i metadati del file archiviato; lo zoom cambia solo la visualizzazione sullo schermo. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Errori di decodifica e privacy

Se la decodifica video non riesce, dosya mostra **Questo browser non può decodificare questo video. Scaricalo e aprilo con un lettore come VLC, che decodifica tutti i formati.** Per l’audio mostra **Questo browser non può decodificare questo formato audio. Scarica il file per riprodurlo in un’altra app.** Se la miniatura HEIC non viene generata, appare l’icona del file senza modificare l’originale.

Le richieste di anteprima usano la sessione attiva. Il download crea una copia locale fuori dai controlli di archiviazione di dosya; eliminazione, revoca o sostituzione successive nel cloud non possono richiamarla. Selezionare **Modifica** è un’operazione distinta che può caricare una nuova versione: lasciala chiusa se vuoi solo ispezionare il file.

## Risultato previsto

Il file selezionato resta invariato mentre il visualizzatore supportato risponde ai controlli di zoom, avanzamento o riproduzione. Se la decodifica non è supportata, viene indicata la possibilità di scaricare il file, anziché mostrare una schermata sempre vuota.

## Guide correlate

- [Visualizzare l’anteprima dei file](/files/preview-files)
- [Scaricare file](/uploading/download-files)
