---
{
  "articleId": "hc-mobile-live-photo-view",
  "locale": "it",
  "revision": 1,
  "title": "Visualizzare una Live Photo su mobile",
  "summary": "Riproduci una Live Photo abbinata su mobile con un tocco o una pressione di 400 ms. Scopri come funziona la riproduzione singola senza audio e cosa succede se manca il contesto di abbinamento.",
  "category": "files",
  "articleSlug": "mobile-live-photo-view",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/stages/LivePhotoStage.tsx, apps/mobile/src/files/livePhotos.ts, apps/mobile/src/files/FileRow.tsx. Il comportamento in produzione non è stato testato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "visualizzazione Live Photo mobile",
    "visualizzazione contenuti multimediali su mobile",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "70fc52239f115fc537bf6e5455c3a3f8a3cbd139c94507e78d1714d5829335c5"
}
---
dosya riproduce una Live Photo solo quando la riga nell’elenco dei file identifica il video abbinato all’immagine fissa. L’immagine appare subito; il livello video viene caricato solo durante la riproduzione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" alt="Visualizzazione di una Live Photo: indicatore Live in Files, immagine fissa, pressione di 400 ms o tocco su LIVE, movimento senza audio e verifica dell’abbinamento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso di visualizzazione Live Photo: apri l’immagine fissa dall’elenco dei file, verifica l’indicatore **Live**, tieni premuto per 400 ms o tocca **LIVE**, guarda il movimento senza audio e verifica l’abbinamento. <a class="workflow-map-full" href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

La vista a griglia nasconde il video abbinato sotto l’immagine fissa. La vista a elenco mostra l’immagine con l’indicatore **Live Photo** e una riga **Video Live Photo** rientrata subito sotto.

## Passaggi

1. Apri **File** nello spazio di lavoro desiderato e trova un’immagine fissa contrassegnata con **Live Photo**.
2. Aprila da quell’elenco, così il visualizzatore riceve l’ID del video abbinato.
3. Attendi il caricamento dell’immagine, poi tienila premuta per 400 millisecondi.
4. Continua a premere per vedere il movimento senza audio; quando rilasci, la riproduzione va subito in pausa.
5. In alternativa, tocca l’indicatore **LIVE** per riprodurre tutto il movimento dall’inizio.
6. Torna alla vista a elenco e verifica che l’immagine fissa e la riga **Video Live Photo** formino la coppia prevista.

### Comportamento della riproduzione

Il movimento è senza audio, non si ripete e riparte da zero a ogni riproduzione. Il lettore nativo rileva la fine e torna automaticamente all’immagine fissa. Il video usa `contain`, quindi né l’immagine né il movimento vengono ritagliati per riempire l’area di visualizzazione.

Se apri un file tramite un link diretto, una notifica o un risultato di ricerca, potrebbero mancare le informazioni di abbinamento presenti nell’elenco della cartella. In tal caso l’endpoint dei dettagli non include `live_video_id`, quindi dosya mostra una normale anteprima dell’immagine anche se la coppia è presente altrove sul server.

### Movimento mancante o errato

Se mancano l’indicatore **Live Photo** e la riga del video abbinato, verifica che entrambi i file siano presenti nello spazio di lavoro e apri l’immagine fissa dall’elenco della cartella. Non basta caricare separatamente un breve video: l’API deve aver abbinato gli ID dei file.

Quando sposti l’immagine fissa nel cestino dal visualizzatore, compaiono **Vuoi eliminare la foto?** e **Eliminare anche il video della Live Photo?** Scegli con cura **Mantieni il video** o **Elimina entrambi**. La scelta di eliminazione è distinta dalla riproduzione.

## Risultato previsto

L’immagine fissa si apre subito; una pressione di 400 ms o un tocco su **LIVE** riproduce una volta il movimento abbinato senza audio. Al rilascio o al termine si torna all’immagine fissa. Le aperture senza abbinamento o senza contesto restano normali anteprime.

## Guide correlate

- [Usare le anteprime multimediali](/files/media-preview-controls)
- [Scaricare su mobile](/files/mobile-download-file)
