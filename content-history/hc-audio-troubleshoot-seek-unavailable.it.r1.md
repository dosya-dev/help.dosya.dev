---
{
  "articleId": "hc-audio-troubleshoot-seek-unavailable",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere i problemi di spostamento nell’audio",
  "summary": "Ripristina lo spostamento nell’audio quando la forma d’onda non è disponibile: usa il cursore semplice e verifica la durata e il limite di 80 MiB.",
  "category": "files",
  "articleSlug": "audio-troubleshoot-seek-unavailable",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/audio/use-peaks.ts, apps/web/src/components/audio/waveform.tsx, apps/web/src/components/audio/audio-player.tsx e packages/audio-player/src/peaks/extract.ts. Lo spostamento nella riproduzione non è stato verificato di nuovo in produzione.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "impossibile spostarsi nell’audio",
    "risoluzione problemi riproduzione audio",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "59308074c3c0b3f2feafd45d22b2fbd08952f68b69201eefa05544da99b243c9"
}
---
La generazione della forma d’onda e lo spostamento nell’audio sono indipendenti. Se l’analisi dei picchi non è disponibile, dosya mostra un semplice cursore **Posizione**, purché il lettore possa stabilire una durata utilizzabile.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" alt="Ripristino dello spostamento audio: distingui la forma d’onda dal cursore Seek, verifica la durata, prova un file piccolo e individua il limite di 80 MiB o di decodifica." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ripristino dello spostamento audio: distingui la forma d’onda dal semplice cursore Posizione, verifica la durata, prova un file piccolo e individua il limite di 80 MiB o di decodifica. <a class="workflow-map-full" href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Perché la forma d’onda può scomparire

Il browser scarica l’intero file originale per analizzare i picchi solo se la dimensione archiviata non supera 80 MiB. Lo decodifica a 8 kHz, riduce il risultato a 900 picchi e li memorizza nella cache in base all’ID e alla versione del file. Se il file è troppo grande o se il recupero del file originale o la decodifica non riescono, viene mostrato il cursore alternativo.

## Passaggi

1. Apri il file e attendi i metadati multimediali. Controlla se vedi la forma d’onda sul canvas o un semplice cursore etichettato **Posizione**.
2. Se compare il cursore semplice, trascina il suo indicatore dopo che appare la durata. Anche i tasti freccia sinistra e destra, senza modificatori, spostano la riproduzione di 5 secondi quando il lettore gestisce il tasto.
3. Verifica che il tempo trascorso cambi. Puoi spostarti solo tra zero e la durata nota, quindi uno stream con durata `0` non può avanzare a una posizione successiva.
4. Prova un file audio piccolo e sicuramente funzionante. Se compare la forma d’onda, l’analisi è disponibile e probabilmente il file originale superava 80 MiB o non è stato decodificato.
5. Se il lettore mostra **Questo browser non può decodificare questo formato audio. Scarica il file per riprodurlo in un’altra app.**, usa un lettore locale compatibile o carica una copia di prova transcodificata separatamente.


### Cosa cambia riprovando

L’estrazione dei picchi avviene nel browser e non c’è una coda di elaborazione sul server da attendere. Riaprire la stessa versione può risolvere un errore temporaneo di recupero. I picchi già estratti e memorizzati nella cache dovrebbero riapparire per lo stesso file e la stessa versione. Caricare byte diversi crea un nuovo elemento da analizzare.

Il cursore alternativo può essere presente anche senza picchi della forma d’onda. Se resta a zero, controlla il supporto del browser e la durata originale invece di continuare ad attendere un processo in background inesistente. I comandi di riproduzione e l’analisi non modificano i byte nel cloud.

## Risultato previsto

La forma d’onda generata da un array di 900 valori di picco o il semplice comando **Posizione** consente di spostare la riproduzione a un punto valido. Un limite documentato di dimensione o di decodifica spiega i casi in cui la visualizzazione o lo spostamento restano indisponibili.

## Guide correlate

- [Spostarsi nell’audio con la forma d’onda](/files/audio-waveform-seek)
- [Risolvere i problemi di riproduzione audio](/files/audio-troubleshoot-no-playback)
