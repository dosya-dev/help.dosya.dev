---
{
  "articleId": "hc-video-preview-controls",
  "locale": "it",
  "revision": 1,
  "title": "Usare i controlli dell’anteprima video",
  "summary": "Riproduci e scorri un’anteprima video dosya, scopri le differenze tra decoder del browser e mobile e gestisci un video bloccato o un formato non supportato.",
  "category": "files",
  "articleSlug": "video-preview-controls",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, apps/mobile/src/viewer/stages/VideoStage.tsx e apps/mobile/src/viewer/videoSupport.ts. Lo streaming in produzione non è stato provato e nessuna azione è stata eseguita in produzione. Controllo circoscritto del codice il 2026-10-23 rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/components/video/video-player.tsx, packages/video-player/src/controls.ts e packages/video-player/src/player.ts: il video web attuale usa controlli dosya, salti di dieci secondi, velocità di riproduzione e indicatori dei commenti sulla linea temporale anziché i controlli nativi del browser. Il download nell’intestazione del visualizzatore punta ancora alla versione attuale; i download storici usano i link delle righe delle versioni. Data originale di revisione dell’intero articolo mantenuta; nessuna azione sui media in produzione.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "controlli anteprima video",
    "anteprime media e documenti",
    "guida dosya",
    "spazio di archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 7,
  "sourceHash": "4c38cde2d79244f780b07506b654d5e832a10711ab7f1def0b873b485033fc71"
}
---
Il visualizzatore web riproduce il video salvato con i controlli di dosya, usando il supporto di decodifica multimediale del browser. dosya riconosce MP4, MOV, AVI, MKV, WebM, WMV e FLV dall’estensione, ma la riproduzione effettiva dipende da browser, sistema operativo e codec nel contenitore.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" alt="Procedura dell’anteprima video: apertura di un file, scorrimento, controllo della durata e download dopo un errore del decoder." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verifica che vengano caricati un fotogramma effettivo e la durata prima di affidarti alla linea temporale o ai commenti associati al tempo. <a class="workflow-map-full" href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Verifica il nome e la versione selezionati nell’intestazione del visualizzatore. L’anteprima di una versione precedente riproduce quella versione senza tornare alla versione attuale.
- Assicurati di avere banda sufficiente per le richieste di intervallo. Su mobile viene richiesto un URL di streaming valido 3.600 secondi, così un file grande non perde l’autorizzazione dopo la normale finestra di cinque minuti.
- Un file con blocco completo va prima sbloccato. Un file di sola lettura può essere visualizzato tramite il percorso raw autenticato, ma non salvato se la sua regola di blocco vieta i download.

## Passaggi

1. Apri il video da **File**. Sul web il lettore dosya tenta la riproduzione automatica e offre riproduzione/pausa, linea temporale, volume, velocità e schermo intero. I pulsanti per tornare indietro o avanzare di dieci secondi permettono di rivedere una breve sezione.
2. Avvia o metti in pausa, trascina la linea temporale fino a una scena nota e regola il volume o attiva lo schermo intero. Attendi i metadati della durata prima di usare la linea temporale.
3. Se compare un indicatore di commento sulla linea temporale web, sceglilo per andare a quel momento, mettere in pausa e aprire il commento corrispondente.
4. Su mobile attendi il primo fotogramma. La riproduzione nativa mostra **Ancora in caricamento** dopo 15 secondi senza fotogrammi e offre azioni per riprovare o salvare.
5. Se la riproduzione non riesce, usa **Scarica** sul web o **Salva sul telefono** su mobile, poi apri la copia locale consentita con un lettore compatibile. Il download nell’intestazione web punta alla versione attuale anche quando l’anteprima mostra una versione precedente; usa l’icona di download nella riga della versione nel pannello dettagli di File per ottenere i dati storici.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visualizzatore di file dosya con intestazione e dettagli disponibili intorno a un’anteprima multimediale." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’intestazione comune del visualizzatore mostra l’identità del file e offre il download anche quando il decoder video incorporato rifiuta il contenuto. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Comportamento delle piattaforme ed errori

Sul web appare **Questo browser non può decodificare questo video. Scaricalo e aprilo con un lettore come VLC, che decodifica tutti i formati.** Questo indica che il browser ha rifiutato il contenitore o il codec; non dimostra che i dati salvati siano danneggiati.

Su iOS, il percorso nativo considera MKV, WebM, AVI, WMV, FLV, OGV, MPG, MPEG, RMVB e TS non supportati da AVPlayer. Una versione con il modulo VLC di dosya può indirizzare a VLC i file idonei con URL prefirmato; uno stream raw di sola lettura non può usare questa alternativa perché VLC non può aggiungere l’intestazione di autorizzazione richiesta. Android prova prima il lettore nativo.

Riprodurre e scorrere non modificano l’archivio né caricano una versione. Salvare il file crea una copia sul dispositivo che dosya non può rimuovere in seguito.

## Risultato previsto

Un file compatibile mostra un fotogramma, una durata finita, una linea temporale reattiva e controlli audio funzionanti. Un errore del decoder o del primo fotogramma mostra una procedura di recupero, mentre l’oggetto nel cloud resta invariato.

## Guide correlate

- [Controlli anteprima multimediale](/files/media-preview-controls)
- [Anteprima dei file](/files/preview-files)
