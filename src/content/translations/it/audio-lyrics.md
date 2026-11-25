---
{
  "articleId": "hc-audio-lyrics",
  "locale": "it",
  "revision": 1,
  "title": "Mostra i testi sincronizzati o incorporati",
  "summary": "Mostra in dosya i testi incorporati negli MP3, distingui le righe con riferimenti temporali LRC da quelle senza e scopri perché la scheda del testo non compare, senza modificare il file audio.",
  "category": "files",
  "articleSlug": "audio-lyrics",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/audio/use-audio-tags.ts, apps/web/src/components/audio/use-lyrics.ts, apps/web/src/components/audio/lyrics-panel.tsx e packages/audio-player/src/tags/id3.ts. Nessun tag audio modificato e nessuna azione eseguita in produzione.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "testi audio",
    "anteprime multimediali e documenti",
    "assistenza dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "feee6348c42ad140f27efec00dc51234bcacce4e51269d6235d4a66420826579"
}
---
Il lettore web legge i primi 262.144 byte dell’audio archiviato con una sola richiesta di intervallo. Per gli MP3 può estrarre un frame ID3 USLT o un frame TXXX etichettato come testo del brano; dosya non cerca nella cartella un file LRC separato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" alt="Schema dei testi incorporati: lettura dei tag nei primi 256 KiB, scheda Lyrics mostrata se disponibile, evidenziazione sincronizzata e testo senza tempi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa la scheda del testo solo quando compare per il file corrente; dosya la nasconde se non trova un tag di testo supportato. <a class="workflow-map-full" href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Usa un MP3 con il testo incorporato nei metadati. Il parser condiviso riconosce ID3 all’inizio del file o tramite l’estensione MP3; l’analisi dei metadati MP4 e M4A restituisce attualmente titolo, artista, album, durata e copertina, ma non il testo.
- Il blocco del testo deve trovarsi nell’intestazione dei tag del file stesso. Il visualizzatore web non carica un file separato come song.lrc.
- Aprire il testo è un’operazione di sola lettura. Nessun testo viene caricato, modificato o inviato a un servizio di ricerca esterno.

## Passaggi

1. Apri l’MP3 in **File** e attendi che la richiesta dei tag sia completata. Se manca il titolo nei metadati, il lettore usa comunque il nome del file.
2. Cerca **Testo del brano** accanto a **In coda**. La scheda compare solo se il tag analizzato contiene almeno una riga di testo non vuota.
3. Scegli **Testo del brano**, poi avvia la riproduzione. Il contenuto temporizzato accetta riferimenti iniziali nei formati **[mm:ss]**, **[mm:ss.xx]** o **[mm:ss:xxx]**, anche più marcature iniziali per una riga.
4. Verifica che la riga corrente diventi in grassetto quando la riproduzione raggiunge il suo riferimento temporale. Il pannello la centra gradualmente oppure salta alla riga senza animazione se è attiva la riduzione del movimento.
5. Per il testo senza tempi, verifica che ogni riga originale non vuota appaia nell’ordine previsto. Le righe restano statiche perché nessuna ha un riferimento temporale utilizzabile.
6. Cambia brano e ricontrolla la scheda. Quella del brano precedente si chiude automaticamente se il nuovo non contiene testo.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Cornice del visualizzatore file dosya usata per verificare il nome del file audio attivo prima di leggerne il testo incorporato." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Associa il testo al nome del file attivo: i dati dei tag di ogni brano vengono recuperati e analizzati separatamente. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Se il testo non compare

Se la scheda manca, i primi 256 KiB non contenevano testi supportati non vuoti, si è verificato un errore nella richiesta dei tag oppure il parser del contenitore non espone testi. Le intestazioni di metadati come **[ar:...]** e le righe vuote con marcatura temporale vengono scartate; le marcature inserite dopo il testo ordinario sono trattate come testo, non come riferimenti temporali.

Il pannello ha uno stato **Nessun testo in questo file**, ma di norma il lettore nasconde la scheda del testo se l’analisi non restituisce righe. Riproduzione e coda continuano senza testo. Scarica l’originale e controlla i tag in un editor dedicato se devi verificare o aggiungere metadati; per comparire qui, ogni modifica fatta fuori da dosya deve essere caricata come nuova versione.

## Risultato previsto

Un tag incorporato supportato produce una scheda del testo per quel brano. Le righe temporizzate seguono la riproduzione, quelle senza tempi restano leggibili e i metadati mancanti non interrompono l’audio né cambiano il file archiviato.

## Guide correlate

- [Comandi di anteprima multimediale](/files/media-preview-controls)
- [Anteprima dei file](/files/preview-files)
