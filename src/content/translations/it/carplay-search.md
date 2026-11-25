---
{
  "articleId": "hc-carplay-search",
  "locale": "it",
  "revision": 1,
  "title": "Cercare audio di dosya dal display dell’auto",
  "summary": "Cerca audio in auto solo con Siri, scopri le regole di corrispondenza esatta e risolvi i casi senza audio: risultati ambigui, assenti o accesso mancante.",
  "category": "files",
  "articleSlug": "carplay-search",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/mobile/src/incar/search.ts, voice.ts, apps/mobile/src/player/queue.ts, controller.ts, apps/mobile/src/files/api.ts, apps/mobile/app.config.ts e apps/api/src/pages/api/search.ts il 2026-10-14; Siri e CarPlay in produzione non sono stati invocati.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "ricerca carplay",
    "audio in auto",
    "assistenza dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 7,
  "sourceHash": "815520cdad8eac9be26ce8a1b338d633451b9108825df1d60d777bea969a2117"
}
---
dosya non offre un comando **Cerca** da digitare né un’interfaccia di ricerca su CarPlay. La ricerca in auto tramite Siri è inclusa solo in una build iOS autorizzata, prodotta con `DOSYA_CARPLAY=1`; le build standard non includono i collegamenti Siri e CarPlay finché non è disponibile l’autorizzazione Apple CarPlay Audio, soggetta a restrizioni. Quando è abilitato, il comando Siri cerca nello spazio di lavoro attivo e riproduce solo un risultato audio univoco.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-search-workflow-map-2026-10-14.webp" alt="Ricerca audio con Siri nello spazio di lavoro attivo, filtro audio, riproduzione di un risultato unico e risultati ambigui senza risposta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa termini di ricerca distintivi, così nello spazio di lavoro troverai un solo file audio e nessuna cartella corrispondente prima dell’avvio. <a class="workflow-map-full" href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Regole di ricerca

Il collegamento nativo di Siri accetta ricerche con l’app aperta o all’avvio a freddo. dosya ripristina la sessione salvata prima di leggere lo spazio di lavoro attivo.

La ricerca nello spazio di lavoro richiede il permesso `access_files` del ruolo e restituisce nella prima pagina predefinita al massimo 50 file e 50 cartelle. dosya conserva le cartelle corrispondenti, ma tra i file mantiene solo quelli audio riconosciuti. Il sistema vocale tenta la riproduzione solo se trova un file audio e nessuna cartella corrispondente, creando una coda con un solo brano chiamata **Risultati ricerca**.

Più risultati audio, un file audio con una cartella o cartelle senza file audio sono risultati ambigui. Se non ci sono cartelle né file audio, non ci sono corrispondenze. Il sistema non fornisce un elenco alternativo né un annuncio: in entrambi i casi la riproduzione non cambia. Questo percorso Siri non richiede una seconda pagina, quindi le corrispondenze oltre i primi 50 file o le prime 50 cartelle non influiscono sulla decisione.

Anche l’unico file audio trovato deve essere sbloccato. La ricerca può trovare un file con `lock_mode` impostato e il sistema vocale attuale segnala comunque internamente `played`; il lettore scarta poi il brano bloccato, lascia invariata la riproduzione e mostra **File non riproducibile.** sul telefono.

## Procedura

1. Accedi su iPhone, scegli lo spazio di lavoro desiderato e usa un ruolo con il permesso `access_files`.
2. Scegli una parte distintiva del nome di un file audio sbloccato che non sia anche il nome di una cartella.
3. A veicolo parcheggiato, richiama il comando audio Siri di dosya e pronuncia la ricerca.
4. Attendi l’avvio dell’unica corrispondenza.
5. Confronta In riproduzione con il nome del file previsto.
6. Se non senti nulla, perfeziona la frase più tardi o esplora le cartelle, senza interagire durante la guida.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Anteprima su telefono: verifica del nome esatto di un file audio prima di una ricerca Siri con un risultato." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Verifica il nome del file e la cartella sul telefono, così le parole pronunciate non corrispondono a un altro risultato nel cloud. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Un solo file audio sbloccato, senza una cartella corrispondente, viene riprodotto in una coda di un brano. La ricerca non modifica elementi.

Se avvii senza accesso, la ricerca è vuota, manca uno spazio di lavoro, si verifica un errore API o i risultati sono ambigui o assenti, la riproduzione resta invariata. Gli errori vengono registrati sul telefono, senza avvisi CarPlay.

## Risoluzione dei problemi

- **Non esiste un pulsante Cerca.** Usa Siri: la ricerca digitata in auto non è disponibile.
- **Un titolo preciso non avvia nulla.** Cerca una cartella corrispondente, un secondo file audio o un risultato oltre i primi 50.
- **Il telefono mostra File non riproducibile.** L’unico file audio corrispondente è bloccato; sbloccalo in File prima di riprovare la ricerca Siri.
- **La ricerca non trova nulla per questo ruolo.** Chiedi `access_files` a un amministratore dello spazio di lavoro oppure passa a un ruolo che lo possiede.
- **La ricerca usa lo spazio di lavoro sbagliato.** Cambia prima quello attivo sul telefono.
- **L’avvio a freddo non produce audio.** Ripristina l’accesso e riprova a veicolo parcheggiato.
- **Un PDF corrisponde alle parole.** I file non audio vengono esclusi.

## Guide correlate

- [Controlli dell’anteprima multimediale](/files/media-preview-controls)
- [Esplorare i file su dispositivi mobili](/files/mobile-browse-files)
