---
{
  "articleId": "hc-desktop-audio-lyrics",
  "locale": "it",
  "revision": 1,
  "title": "Mostrare i testi nel lettore audio desktop",
  "summary": "Leggi i testi incorporati nell’anteprima audio desktop, segui le righe temporizzate durante la riproduzione e scopri perché la scheda dei testi potrebbe non essere disponibile.",
  "category": "desktop",
  "articleSlug": "desktop-audio-lyrics",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/LyricsPanel.tsx, apps/desktop/src/renderer/components/files/audio/useLyrics.ts, apps/desktop/src/renderer/components/files/audio/useAudioTags.ts, packages/audio-player/src/lyrics/lrc.ts, packages/audio-player/src/tags/parse.ts e apps/desktop/tests/e2e/audio-viewer.spec.ts. Verificati lettura iniziale di 256 KiB, estrazione dei testi solo da ID3, visualizzazione con e senza tempi, scorrimento della riga attiva e assenza della scheda. Il comportamento in produzione non è stato riprovato.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "testi audio desktop",
    "riproduzione multimediale desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "db1e6958d75fcfde8bcb6ffba1e0c376d18325fedbb3b492df56e8b53fa2aebe"
}
---
dosya mostra i testi trovati in un frame ID3 vicino all’inizio di un file audio. Non cerca un file `.lrc` associato, non recupera testi da servizi esterni e non li estrae dai metadati MP4/M4A.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp" alt="Scheda Lyrics del lettore audio con righe temporizzate incorporate che seguono la posizione di riproduzione." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La scheda Lyrics legge il tag del testo della traccia; le righe temporizzate si evidenziano e scorrono con la riproduzione. <a href="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Scegli una traccia con tag ID3 i cui dati del testo rientrino nei primi **256 KiB**. Il lettore desktop legge una sola volta quell’intervallo iniziale tramite l’URL raw autorizzato; un tag più grande, troncato dall’intervallo, può produrre metadati parziali o vuoti. Il parser MP4/M4A può restituire titolo, artista, album e copertina, ma non i testi. Nessun tag letto viene riscritto nello spazio di archiviazione cloud.

## Procedura

1. Apri la traccia in **File** e attendi il caricamento dei metadati.
2. Scegli la scheda **Testo del brano** accanto a **Up next**. La scheda appare solo se viene trovato testo incorporato non vuoto.
3. Avvia la riproduzione. Le righe temporizzate in stile LRC nel tag si evidenziano al momento previsto e scorrono verso il centro del pannello.
4. Per i testi senza tempi, leggi le righe in ordine. Il testo non temporizzato non evidenzia la riga corrente.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Contesto file desktop dosya per scegliere una traccia con metadati del testo incorporati." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Scegli qui l’origine con tag; il pannello audio non legge un file separato con il testo della canzone associato. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il testo evidenziato segue il tempo corrente dell’elemento audio: spostandoti avanti o indietro, la riga attiva viene ricalcolata. Le impostazioni di movimento ridotto rendono lo scorrimento automatico immediato anziché fluido.

## Risultato previsto

Le parole incorporate compaiono senza modificare il file di origine. Le righe sincronizzate seguono la riproduzione; senza indicazioni temporali il testo rimane statico.

## Risoluzione dei problemi

Se **Testo del brano** manca, la lettura dei primi 256 KiB non ha trovato testo ID3 utilizzabile. Aggiungi il testo a un file compatibile con ID3 usando un editor di tag separato, carica il file modificato secondo necessità e riaprilo. Un campo testo MP4/M4A o un file `.lrc` adiacente non viene mostrato in questo pannello.

Un errore di decodifica del lettore è distinto dalla lettura dei testi. Quando dosya mostra **“Questa app non può decodificare questo formato audio. Scarica il file per riprodurlo con un’altra app.”**, scarica la traccia per riprodurla con un programma che supporti il suo codec.

## Guide correlate

- [Usare le anteprime multimediali](/files/media-preview-controls)
- [Gestire la coda audio](/files/audio-queue)
