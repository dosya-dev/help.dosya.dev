---
{
  "articleId": "hc-music-player",
  "locale": "it",
  "revision": 1,
  "title": "Usare il lettore di Musica e In riproduzione",
  "summary": "Controlla la riproduzione dalla barra del lettore di Musica, apri In riproduzione per la coda e i testi, usa le scorciatoie da tastiera e scopri le differenze tra app desktop e app per telefono.",
  "category": "files",
  "articleSlug": "music-player",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts e apps/api/src/pages/api/upload/[sessionId]/complete.ts. I comandi multimediali della schermata di blocco e del sistema sono stati controllati solo nel codice; nel lettore dell’app per telefono non sono stati controllati i testi.",
  "related": [
    "hc-music-get-started",
    "hc-music-playlists",
    "hc-audio-lyrics",
    "hc-audio-keyboard-controls"
  ],
  "keywords": [
    "In riproduzione",
    "lettore musicale",
    "A seguire",
    "coda di riproduzione",
    "testo del brano",
    "ripeti un brano",
    "riproduzione casuale",
    "scorciatoie da tastiera per la musica",
    "mini player"
  ],
  "sourceRevision": 1,
  "sourceHash": "1d445b4fe74e384c06acf7838b94915ba6a3a0c0023d77545be7ecb859337dce"
}
---
Quando un brano è in riproduzione in Musica, in fondo a ogni pagina di Musica compare la barra del lettore. L’audio continua anche se passi ad altre sezioni di dosya, e la voce Musica nella barra laterale mostra un equalizzatore per aiutarti a tornare.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-player-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-player-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-player-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano la barra del lettore, l’apertura di In riproduzione, il passaggio alle schede A seguire e Testo del brano e l’uso della ripetizione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La barra del lettore resta in fondo a ogni pagina di Musica; In riproduzione aggiunge la coda e i testi. <a class="workflow-map-full" href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-player-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## La barra del lettore

La barra contiene **Casuale**, **Brano precedente**, **Riproduci** o **Pausa**, **Brano successivo** e **Ripeti**, una barra di avanzamento, un cuore per i Preferiti, **Testo del brano**, **Coda** e il volume. Ripeti passa da ripeti tutto a ripeti un brano, poi si disattiva. Se il brano è in riproduzione da più di tre secondi, Brano precedente lo fa ripartire dall’inizio.

Seleziona la copertina per aprire **In riproduzione**.

## Passaggi

1. Avvia un brano, un album o una playlist in Musica.
2. Seleziona la copertina nella barra del lettore per aprire **In riproduzione**.
3. Apri la scheda **A seguire** per vedere la coda.
4. Apri la scheda **Testo del brano** per leggere il testo mentre ascolti.
5. Usa i pulsanti per tornare indietro o andare avanti di 15 secondi, oppure la forma d’onda, per spostarti nel brano.
6. Seleziona **Torna** e verifica che il brano continui nella barra del lettore.

## Testi

I testi vengono dai tag del file del brano. I testi sincronizzati scorrono insieme al brano, quelli semplici compaiono come testo. Un file .lrc separato accanto al brano non viene usato. Se vedi **Nessun testo in questo file**, il file non contiene un testo. Consulta [Mostra i testi sincronizzati o incorporati](/files/audio-lyrics).

## Scorciatoie da tastiera

Funzionano nelle pagine di Musica quando non è aperta nessuna finestra di dialogo.

| Tasto | Azione |
|---|---|
| Spazio o K | Riproduci o metti in pausa |
| Freccia sinistra o destra | Indietro o avanti di 5 secondi |
| J o L | Indietro o avanti di 15 secondi |
| Maiusc + freccia sinistra o destra | Brano precedente o successivo |
| M | Disattiva l’audio |

## Nelle app

- **App desktop:** la barra del lettore è presente in ogni pagina, non solo in Musica, e **Apri mini player** apre una piccola finestra separata. Non ci sono la pagina In riproduzione né la vista dei testi; la riproduzione casuale si trova nelle pagine con gli elenchi.
- **App per telefono:** un lettore a schermo intero offre riproduzione casuale e ripetizione. Musica suona anche in auto con CarPlay.

Un brano che il browser non può riprodurre viene saltato. Se cambi spazio di lavoro, la riproduzione si ferma e la coda si svuota, perché Musica appartiene a un solo spazio di lavoro.

## Risultato previsto

La riproduzione continua mentre navighi, la coda in **A seguire** corrisponde a quello che hai avviato e le scorciatoie rispondono nelle pagine di Musica.

## Guide correlate

- [Ascoltare la tua musica in dosya](/files/music-listen)
- [Usare la tastiera per la riproduzione audio](/files/audio-keyboard-controls)
