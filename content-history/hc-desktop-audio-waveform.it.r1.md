---
{
  "articleId": "hc-desktop-audio-waveform",
  "locale": "it",
  "revision": 1,
  "title": "Spostarsi con la forma d’onda audio su desktop",
  "summary": "Spostati con precisione nell’anteprima audio desktop, usa i salti da tastiera e scopri quando le tracce grandi o non supportate usano un semplice controllo di avanzamento.",
  "category": "desktop",
  "articleSlug": "desktop-audio-waveform",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/Waveform.tsx, apps/desktop/src/renderer/components/files/audio/usePeaks.ts, apps/desktop/src/renderer/components/files/audio/useAudioKeys.ts, packages/audio-player/src/peaks/extract.ts e apps/desktop/tests/e2e/audio-viewer.spec.ts. Verificati limite di analisi di 80 MiB, salti da tastiera di cinque e quindici secondi, picchi memorizzati nella cache, controllo alternativo di avanzamento ed errore di decodifica. Il comportamento in produzione non è stato riprovato.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "forma d’onda audio desktop",
    "riproduzione multimediale desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "1206ac3e97dcc1062c6026f8a1f99c3739998b1ad3013b84c6d2c4f668c45a4b"
}
---
L’anteprima audio desktop disegna una forma d’onda navigabile per le tracce che può analizzare. È un aiuto alla riproduzione: spostarsi cambia solo la posizione corrente nel lettore e non modifica il file audio né i suoi metadati cloud.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp" alt="Anteprima audio con forma d’onda navigabile, tempo trascorso e condizioni per il cursore alternativo Seek." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa le barre visualizzate per spostarti con precisione; i file oltre 80 MiB o con analisi non riuscita usano invece il cursore accessibile Seek. <a href="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Apri un file audio visualizzabile nello spazio di lavoro attivo. dosya usa questo lettore per i file MP3, WAV, OGG/OGA, Opus, FLAC, AAC, M4A, MKA e WMA, ma la riproduzione dipende dal codec disponibile in Chromium. Il limite di analisi della forma d’onda è **80 MiB**.

## Procedura

1. In **File**, apri un file audio e attendi che appaia la durata.
2. Muovi il puntatore sulla forma d’onda per leggere il tempo corrispondente, poi fai clic o trascina fino al punto desiderato. La sezione piena mostra l’audio riprodotto e la testina verticale indica la posizione corrente.
3. Porta il focus sulla forma d’onda e premi **Freccia sinistra** o **Freccia destra** per spostarti di cinque secondi. Durante la riproduzione normale, **J** e **L** saltano 15 secondi e **Spazio** o **K** alternano riproduzione e pausa. Le scorciatoie sono ignorate quando il focus è in un campo del modulo.
4. Confronta il tempo trascorso a sinistra della forma d’onda con la durata totale a destra.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vista Files desktop dosya per aprire il file audio esatto prima di provare lo spostamento." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Apri la traccia cloud desiderata da questo contesto file desktop prima di confrontare la testina con le indicazioni di tempo. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il lettore memorizza nella cache i picchi calcolati per ID e versione del file. Per una traccia oltre 80 MiB, un download di analisi fallito o un flusso di analisi non decodificabile, passa automaticamente a un controllo a intervallo standard chiamato **Posizione**. Questo da solo non interrompe la riproduzione audio.

## Risultato previsto

La testina si sposta al momento scelto e la riproduzione riprende da lì. Non vengono creati file, versioni o eventi di attività perché lo spostamento è uno stato locale del lettore.

## Risoluzione dei problemi

Se il lettore mostra **“Questa app non può decodificare questo formato audio. Scarica il file per riprodurlo con un’altra app.”**, scarica il file e aprilo in un lettore compatibile. I file WMA e quelli la cui estensione nasconde un codec non supportato sono esempi comuni.

Se rimane un cursore semplice, verifica che il file non superi 80 MiB e riprova con una connessione stabile. Il cursore permette comunque di spostarsi anche quando la generazione dei picchi non è disponibile.

## Guide correlate

- [Usare le anteprime multimediali](/files/media-preview-controls)
- [Gestire la coda audio](/files/audio-queue)
