---
{
  "articleId": "hc-media-verify-video-duration",
  "locale": "it",
  "revision": 1,
  "title": "Verificare durata e dettagli di un video",
  "summary": "Verifica la durata dopo il caricamento del lettore mobile, confrontala con la barra temporale e distingui i metadati del decodificatore dai dettagli salvati.",
  "category": "files",
  "articleSlug": "media-verify-video-duration",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/mobile/src/viewer/stages/VideoStage.tsx, apps/mobile/src/viewer/stages/VlcVideoStage.tsx, apps/mobile/src/viewer/viewerModel.ts e apps/mobile/src/files/download.ts. Il comportamento in produzione non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "verificare durata video",
    "controllo metadati contenuti multimediali",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "746921cfdecbab37258c5914ce9eda6002e15f6aa0068fdee8f82233006c737a"
}
---
La durata del video nel visualizzatore mobile dosya proviene dal lettore attivo dopo il caricamento dello stato multimediale. Non è un campo di durata salvato nel record generale del file.

<figure class="help-screenshot"><a href="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp"><img src="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi in tema scuro: file video, comandi del visualizzatore, confronto della durata, conferma della riproduzione e aggiornamento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schede mostrano come aprire un video, confrontare durata, dimensione e formato, riprodurre una sezione controllata e riaprire il risultato. <a href="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di confrontare i valori**

Verifica il nome esatto, la dimensione e la versione corrente. Le date e ore di creazione o modifica non indicano la durata di riproduzione. Il visualizzatore mobile ottiene un URL multimediale firmato; il lettore nativo, o VLC come alternativa, riporta la durata se la piattaforma scelta può decodificare il contenuto.

## Passaggi

1. Apri il video da **File** nell’app mobile dosya. Attendi il primo fotogramma e i comandi di riproduzione invece di leggere lo stato iniziale di caricamento.
2. Leggi la durata aggiunta alla riga dei metadati del visualizzatore quando diventa un valore positivo. Confrontala con la fine della barra di avanzamento.
3. Vai a un punto vicino alla fine e riproduci un breve segmento. Questo conferma che la durata riportata e la barra di riproduzione descrivono la stessa versione corrente.
4. Torna ai dettagli del file e confronta nome, dimensione salvata in byte, tipo e versione. Non aspettarti che i dettagli generali riproducano una durata ricavata dal decodificatore.
5. Se la piattaforma non può decodificare il file, usa l’azione di salvataggio consentita ed esamina la copia locale con un lettore compatibile. Il salvataggio crea una copia separata sul dispositivo e lascia invariato il file cloud.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Anteprima immagine nel browser con Campaign overview.png e il pannello Details aperto." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot mostra l’anteprima generale e i dettagli; la durata del video è fornita dal lettore mobile dopo l’inizio della decodifica. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Se la durata non compare mai**

Una rete lenta, un’autorizzazione multimediale scaduta, un codec non supportato o un errore di decodifica possono impedire il caricamento dello stato. Il visualizzatore mobile attende 15 secondi per il primo fotogramma prima di mostrare **Ancora in caricamento**. Riprova con una rete stabile e verifica l’accesso alla versione corrente sbloccata.

Un’estensione riconosciuta non garantisce che il dispositivo supporti il codec. L’anteprima nel browser mostrata qui espone metadati comuni del file, mentre per questa verifica la durata deve provenire dalla riproduzione mobile.

## Risultato previsto

Il lettore riporta una durata finita coerente con la barra di avanzamento del video corrente e la verifica non modifica il file cloud né crea una versione.

## Guide correlate

- [Anteprima dei file](/files/preview-files)
- [Dettagli del file](/files/file-details)
