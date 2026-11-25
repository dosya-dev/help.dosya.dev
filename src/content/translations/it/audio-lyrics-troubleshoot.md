---
{
  "articleId": "hc-audio-lyrics-troubleshoot",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere i problemi dei testi mancanti nei file audio",
  "summary": "Ripristina la scheda del testo controllando i frame ID3 degli MP3, la posizione entro i primi 256 KiB, la codifica e i limiti di MP4/M4A, senza modificare i file in dosya.",
  "category": "files",
  "articleSlug": "audio-lyrics-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/audio/use-audio-tags.ts, apps/web/src/components/audio/use-lyrics.ts, packages/audio-player/src/tags/id3.ts, packages/audio-player/src/tags/mp4.ts e packages/audio-player/src/lyrics/lrc.ts. I tag in produzione non sono stati testati.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "problemi testi audio",
    "riproduzione audio avanzata",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "c63137cff10462c3e91772a5af787c35047f4ac6d5f4df72db35ac992241ff67"
}
---
Il lettore web mostra **Testo del brano** solo se il parser dei metadati trova testo non vuoto. Se non viene letto un frame supportato, non è possibile aprire manualmente la scheda del testo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" alt="Diagnosi dei testi mancanti: controlla un frame MP3 supportato e mantienilo nei primi 256 KiB, carica una copia di prova separata e riapri il testo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Diagnosi dei testi mancanti: controlla un frame MP3 supportato e mantienilo nei primi 256 KiB, carica una copia di prova separata e riapri il testo. <a class="workflow-map-full" href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Prima di iniziare

- Per questa verifica usa il lettore nel browser. Le funzionalità possono variare tra client.
- dosya legge solo i primi 256 KiB del file audio per trovare i tag.
- I testi vengono estratti dai frame ID3 degli MP3. L’attuale parser MP4/M4A non restituisce testi e il lettore non cerca un file `.lrc` nella stessa cartella.

## Passaggi

1. Apri l’MP3 interessato in dosya e verifica se **Testo del brano** compare accanto a **In coda** e alle altre sezioni del lettore.
2. Controlla una copia locale con un editor di tag affidabile. Cerca ID3 `USLT`/`ULT` oppure un campo `TXXX`/`TXX` con descrizione `USLT`, `LYRICS` o `UNSYNCEDLYRICS`.
3. Verifica che il frame e il suo testo rientrino nei dati dei tag raggiungibili nei primi 262.144 byte. Una grande copertina iniziale può spingere i frame successivi oltre l’intervallo letto da dosya.
4. Salva una piccola copia di prova con testo UTF e un frame di testo supportato. Caricala con un nome chiaramente diverso prima di sostituire qualsiasi versione esistente.
5. Riapri il file di prova. Se compare **Testo del brano**, correggi i tag dell’originale in locale e carica la versione corretta solo dopo aver conservato tutti gli originali necessari.


### Come vengono interpretati i tempi

Le righe che iniziano con `[mm:ss]`, `[mm:ss.xx]` o `[mm:ss:xx]` possono diventare riferimenti temporali; sono accettate da una a tre cifre per i minuti ed esattamente due per i secondi. Se almeno un riferimento viene riconosciuto, dosya restituisce solo quelli riconosciuti: il testo senza tempi, le righe con marcature errate e le intestazioni di metadati vengono omessi. Se nessun riferimento viene riconosciuto, ogni riga originale non vuota viene mostrata come testo senza tempi, incluse quelle simili a intestazioni.

dosya non dispone di un editor di tag audio nell’app. Caricare di nuovo un file o una versione corretta cambia il contenuto nel cloud e può riguardare i destinatari della condivisione; eliminare poi l’originale è un’azione separata.

## Risultato previsto

Un frame ID3 del testo supportato e raggiungibile rende disponibile **Testo del brano** nel browser. Se il testo è assente o non supportato, la sezione resta nascosta, ma la riproduzione e l’uso del nome file come alternativa possono funzionare.

## Guide correlate

- [Mostrare testi audio sincronizzati](/files/audio-lyrics)
- [Controllare copertina e metadati audio](/files/audio-artwork-metadata)
