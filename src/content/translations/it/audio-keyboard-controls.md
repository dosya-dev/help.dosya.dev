---
{
  "articleId": "hc-audio-keyboard-controls",
  "locale": "it",
  "revision": 1,
  "title": "Usare la tastiera per la riproduzione audio",
  "summary": "Controlla l’audio nel browser con la barra spaziatrice, K, J, L, M e le frecce: scopri gli intervalli di avanzamento, come navigare nella coda e quando i tasti vengono ignorati.",
  "category": "files",
  "articleSlug": "audio-keyboard-controls",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/audio/use-audio-keys.ts, apps/web/src/components/audio/audio-player.tsx e apps/web/src/components/audio/audio-player.test.tsx. Il comportamento della tastiera non è stato verificato di nuovo in produzione.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "comandi tastiera audio",
    "riproduzione audio avanzata",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "196dd68c30b2038e337251464d09381ebec05d69407811513e59fdcaa5e3a5c6"
}
---
Il visualizzatore audio di dosya nel browser attiva le scorciatoie mentre il lettore è aperto. Ignora i tasti premuti nei campi di testo, nei menu di selezione e nei controlli modificabili, così la digitazione non cambia la riproduzione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" alt="Comandi audio da tastiera: autorizza la riproduzione, sposta il focus fuori dai campi modificabili, prova i tasti per spostarti nell’audio e disattivarlo e verifica una risposta per tasto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comandi audio da tastiera: autorizza la riproduzione, sposta il focus fuori dai campi modificabili, prova i tasti per spostarti nell’audio e disattivarlo e verifica una risposta per tasto. <a class="workflow-map-full" href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Elenco delle scorciatoie

- La barra spaziatrice o K alterna riproduzione e pausa.
- J torna indietro di 15 secondi; L avanza di 15 secondi.
- Freccia sinistra e freccia destra spostano di 5 secondi.
- Maiusc+freccia sinistra seleziona il brano precedente in coda; Maiusc+freccia destra seleziona il successivo.
- M disattiva o riattiva l’audio.

## Passaggi

1. Apri un file audio riproducibile nel visualizzatore web e seleziona **Riproduci** una volta per autorizzare la riproduzione multimediale nel browser.
2. Sposta il focus fuori da campi di testo, menu di selezione e campi di commento modificabili.
3. Premi la barra spaziatrice o K e verifica che l’icona di riproduzione/pausa e il tempo trascorso rispondano insieme.
4. Premi J e L per provare lo spostamento di 15 secondi. Vicino alle estremità, la posizione resta compresa tra 0 e la durata nota.
5. Prova le frecce senza modificatori per spostarti di 5 secondi. dosya impedisce a queste frecce di navigare nel visualizzatore di file esterno.
6. Se **In coda** contiene altri brani, usa Maiusc+sinistra e Maiusc+destra. Maiusc+sinistra richiede sempre la riga precedente; a differenza del pulsante visibile **Brano precedente**, non riavvia prima un brano che ha superato i 3 secondi.
7. Premi M e verifica che l’icona del volume indichi che l’audio è disattivato o ripristinato.


### Se una scorciatoia non risponde

I tasti con Meta, Control o Alt vengono ignorati. Un comando viene ignorato anche se il focus è in un campo di input, un’area di testo, un menu di selezione o un elemento modificabile. Fai clic sullo sfondo del lettore e riprova. Le azioni per il brano precedente e successivo si fermano ai limiti dell’elenco.

Se il lettore segnala **Questo browser non può decodificare questo formato audio. Scarica il file per riprodurlo in un’altra app.**, le scorciatoie non possono consentire al browser di decodificare il file. Scaricando il file crei una copia locale; il file nel cloud non viene riparato.

## Risultato previsto

Per ogni scorciatoia supportata cambia una sola volta il tempo trascorso, lo stato di riproduzione o dell’audio, oppure la riga attiva della coda. Il file e l’ordine della coda restano invariati.

## Guide correlate

- [Gestire la coda audio](/files/audio-queue)
- [Spostarsi nell’audio con la forma d’onda](/files/audio-waveform-seek)
