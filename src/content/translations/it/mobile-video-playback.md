---
{
  "articleId": "hc-mobile-video-playback",
  "locale": "it",
  "revision": 1,
  "title": "Riprodurre un video nel visualizzatore mobile",
  "summary": "Riproduci i video e spostati al loro interno con i comandi nativi; scopri l’URL di streaming valido un’ora, il caricamento fermo dopo 15 secondi e cosa fare con codec non supportati.",
  "category": "files",
  "articleSlug": "mobile-video-playback",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/mobile/src/viewer/stages/VideoStage.tsx, apps/mobile/src/viewer/stages/VlcVideoStage.tsx, apps/mobile/src/viewer/videoSupport.ts, apps/mobile/src/viewer/useFilePreview.ts. Il comportamento in produzione non è stato testato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "riproduzione video mobile",
    "visualizzazione contenuti multimediali su mobile",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "91b9c7fddcb1e96efdc7127a4528551dd3c49bc344a632a413e4ac9a5bab59d2"
}
---
Su mobile, i video usano i comandi nativi del telefono quando il contenitore è supportato e un componente libVLC integrato per i contenitori notoriamente incompatibili con iOS, se il modulo è disponibile. Gli URL di streaming sono richiesti con validità di un’ora, così le riproduzioni lunghe possono proseguire oltre il precedente limite di cinque minuti.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" alt="Flusso video su mobile: apri il video e attendi il primo fotogramma, spostati nel video con libVLC quando lo usi, salva un formato non decodificabile quando consentito e verifica immagini e audio." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso video su mobile: apri il video e attendi il primo fotogramma, spostati nel video con libVLC quando lo usi, salva un formato non decodificabile quando consentito e verifica immagini e audio. <a class="workflow-map-full" href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il componente nativo supporta lo schermo intero e il video in sovrimpressione. Su iOS, MKV, WebM, AVI, WMV, FLV, OGV, MPG, MPEG, RMVB e TS non vengono affidati ad AVPlayer; Android prova prima a usare il proprio lettore. Una sorgente in sola visualizzazione non può essere affidata a libVLC, perché il lettore non può allegare l’intestazione di autenticazione.

## Passaggi

1. Apri il video da **File** e attendi il primo fotogramma prima di valutare la schermata nera iniziale.
2. Usa i comandi nativi, quando compaiono, per riprodurre, mettere in pausa, spostarti nel video, attivare lo schermo intero o usare il video in sovrimpressione.
3. Nel componente libVLC, usa il pulsante di riproduzione e tocca la barra di avanzamento dopo che è stata rilevata la durata.
4. Se dopo 15 secondi senza un primo fotogramma compare **Ancora in caricamento**, scegli **Riprova** con una connessione stabile.
5. Se il telefono non riesce a decodificare il formato, scegli **Salva sul telefono** e aprilo in un lettore compatibile; per i file in sola visualizzazione il salvataggio potrebbe non essere disponibile.
6. Verifica che la riproduzione continui oltre il punto scelto e ascolta l’audio prima di considerare il file utilizzabile sul dispositivo.

Il messaggio dopo 15 secondi non dimostra che il file sia danneggiato: può indicare sia una connessione scadente sia un decoder che non produce alcun fotogramma. In caso di errore, libVLC mostra **Impossibile riprodurre il video.** e offre Riprova o Salva quando consentito. Il salvataggio crea una copia sul dispositivo, ma non modifica l’originale nel cloud.

## Risultato previsto

Un file supportato riproduce immagini e audio, permette di spostarsi alla posizione scelta e può usare le modalità di visualizzazione native. Se la riproduzione non è supportata o si blocca, puoi riprovare o salvare anziché restare davanti a una schermata nera senza fine.

## Guide correlate

- [Usare le anteprime multimediali](/files/media-preview-controls)
- [Scaricare su mobile](/files/mobile-download-file)
