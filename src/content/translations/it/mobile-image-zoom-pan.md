---
{
  "articleId": "hc-mobile-image-zoom-pan",
  "locale": "it",
  "revision": 1,
  "title": "Ingrandire e spostare un’immagine sul dispositivo mobile",
  "summary": "Visualizza l’immagine intera sul dispositivo mobile: non puoi ingrandirla con le dita né spostarla. Usa Scarica o Condividi con per esaminare i dettagli.",
  "category": "files",
  "articleSlug": "mobile-image-zoom-pan",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/ViewerChrome.tsx, apps/mobile/src/files/saveToDevice.ts. Il comportamento in produzione non è stato testato; questa revisione è in attesa di pubblicazione. Controllo mirato dell’etichetta nel piè di pagina il 2026-10-23: apps/mobile/src/viewer/ViewerActions.tsx:61 usa ringLabel da apps/mobile/src/files/downloadModel.ts:171; l’azione del visualizzatore di immagini a riposo è Download. ImageStage non ha un’alternativa Save separata. Comportamento invariato.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "zoom e spostamento immagini su mobile",
    "visualizzazione contenuti multimediali su mobile",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "a0e84f235c37b0f93a85ab03be601eadd15bc8d02b797a8b817e1ee1ec4551d9"
}
---
Il visualizzatore di immagini per dispositivi mobili adatta l’immagine intera allo schermo con `contain`. Non supporta lo zoom con le dita né lo spostamento tramite trascinamento, quindi questi gesti non mostrano ulteriori dettagli in dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" alt="Come esaminare un’immagine su mobile: anteprima adattata, tocco per nascondere i comandi, zoom con le dita non disponibile, Download o Share via e visualizzazione in un’altra app." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Come esaminare un’immagine su mobile: apri l’anteprima adattata, nascondi i comandi per avere più spazio, riconosci il limite attuale dello zoom, esporta quando consentito e verifica i dettagli altrove. <a class="workflow-map-full" href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il visualizzatore mostra le dimensioni originali in pixel dopo il caricamento dell’immagine. Può conservare su disco le immagini senza restrizioni; quelle in sola visualizzazione o completamente bloccate vengono memorizzate solo in memoria.

## Passaggi

1. Apri l’immagine e verifica il nome, il tipo, le dimensioni e l’indicatore di blocco.
2. Attendi che l’indicatore di caricamento scompaia e leggi le dimensioni rilevate nella riga dei metadati.
3. Tocca una volta l’immagine per nascondere i comandi superiore e inferiore del visualizzatore e usare tutta l’area disponibile per visualizzarla.
4. Non fare affidamento sui gesti con le dita o sul trascinamento: la versione pubblicata non gestisce zoom o spostamento.
5. Se il download è consentito, usa **Scarica** o **Altro** → **Condividi con…** e apri la copia locale in un’app per foto che permetta di ingrandire i dettagli.
6. Confronta il dettaglio esaminato con il nome e le dimensioni originali prima di intervenire sul file nel cloud.

### Se l’immagine non viene decodificata

Il visualizzatore distingue un errore di trasferimento da un formato non supportato dal decoder. Se il recupero dei byte non riesce, offre **Riprova**. Se il telefono non riesce a decodificare un formato, salva il file e aprilo in un’app compatibile invece di riprovare più volte; Android, per esempio, potrebbe non decodificare TIFF o vecchi file HEIC anche se dosya riconosce il file come immagine.

La modalità **Solo lettura** disattiva Scarica e Condividi con. Può comunque mostrare un’anteprima ridotta e gli screenshot restano possibili. Un’immagine completamente bloccata deve essere sbloccata prima che i suoi byte siano disponibili.

### Scorri per passare a un altro file

Se apri un’immagine dall’elenco dei file in una cartella, scorri in orizzontale per passare ai file adiacenti; questo gesto non sposta l’immagine corrente. Le immagini ai lati possono essere precaricate, ma solo la pagina attiva carica il componente completo. Usa il pannello inferiore o il nome del file per verificare quale file è aperto.

## Risultato previsto

dosya mostra l’immagine intera senza ritagli e ne indica le dimensioni quando la decodifica riesce. Per ingrandire i dettagli, trasferisci il file con Scarica o Condividi con, se consentito, e usa un visualizzatore esterno; i file con restrizioni restano visualizzabili senza un comando di esportazione.

## Guide correlate

- [Usare le anteprime multimediali](/files/media-preview-controls)
- [Scaricare su mobile](/files/mobile-download-file)
