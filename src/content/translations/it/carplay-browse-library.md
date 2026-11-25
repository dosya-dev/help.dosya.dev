---
{
  "articleId": "hc-carplay-browse-library",
  "locale": "it",
  "revision": 1,
  "title": "Esplorare la libreria audio dosya in auto",
  "summary": "Esplora l’audio dosya con Apple CarPlay tra le cartelle dello spazio di lavoro attivo, fino a 20 recenti, pagine da 100 elementi, limiti di profondità e ripristino dal telefono.",
  "category": "files",
  "articleSlug": "carplay-browse-library",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/mobile/src/incar/browseScreen.ts, apps/mobile/src/incar/browse.ts, apps/mobile/src/incar/recents.ts, apps/mobile/src/incar/nowPlayingScreen.ts, apps/mobile/src/incar/carplayNative.ts e apps/mobile/app.config.ts. CarPlay in produzione non è stato provato su strada. Correzione circoscritta della cronologia nella schermata principale verificata il 2026-10-23 rispetto a apps/mobile/src/incar/browseScreen.ts, apps/mobile/src/incar/recents.ts e apps/mobile/src/incar/browseScreen.test.ts: titoli correnti e recenti sono righe dell’elenco principale, senza un comando Recent separato; le righe recenti partono da zero e Continue Listening usa la posizione salvata. Data e acquisizioni della revisione completa mantengono l’ambito originale. Non sono stati utilizzati hardware CarPlay o servizi di produzione.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "esplorare libreria CarPlay",
    "audio in auto",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "9c71d6a6f2a1e38f1748c9280bd402f667133169499f4d8d6434d46b9424020d"
}
---
Per usare CarPlay servono iOS 15.1 o successivo e una build iOS di dosya prodotta con `DOSYA_CARPLAY=1`. Le normali build di produzione non includono l’integrazione finché l’autorizzazione Apple CarPlay Audio riservata non è disponibile; dosya quindi non compare sul display dell’auto senza una build autorizzata.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" alt="Con una build autorizzata per CarPlay, verifica che dosya sia presente in CarPlay, apri la libreria dello spazio di lavoro attivo, scegli un file audio sbloccato e controlla Now Playing nativo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Con una build autorizzata per CarPlay, verifica che dosya sia presente in CarPlay, apri la libreria dello spazio di lavoro attivo, scegli un file audio sbloccato e controlla In riproduzione nativo. <a class="workflow-map-full" href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Prima di iniziare

- Verifica prima che la build dosya installata mostri l’app in CarPlay. In tal caso, accedi su iPhone, scegli lo spazio di lavoro desiderato e connettiti da fermo.
- La libreria in auto è di sola lettura: non puoi caricare, spostare, rinominare, condividere o eliminare file.
- Solo i file audio con `lock_mode` impostato su `none` sono riproducibili; le cartelle possono comunque apparire anche senza audio idoneo.

## Passaggi

1. Se dosya compare sul display CarPlay, aprila. Se non hai effettuato l’accesso, la schermata principale mostra **Apri dosya sul tuo iPhone per accedere**.
2. Scegli **Continua la riproduzione** quando appare per riprendere il file corrente di quello spazio di lavoro dalla posizione salvata.
3. Esplora le righe della cronologia recente vicino all’inizio dell’elenco principale. Non esiste una schermata o un pulsante Recent separato. Il dispositivo conserva fino a 20 voci recenti tra gli spazi di lavoro e mostra solo quelle dello spazio attivo. Se scegli una voce della cronologia, la riproduzione parte da `0:00`; usa **Continua la riproduzione** per riprendere l’elemento corrente dalla posizione salvata.
4. Apri una cartella per caricarne gli elementi direttamente contenuti. La richiesta recupera una pagina di massimo 100 elementi; scegliendo una riga audio, i file audio idonei dello stesso livello restituito entrano in coda e parte il brano scelto.
5. Usa **In riproduzione** nativo per controllare la riproduzione. dosya lo apre mentre una selezione è in riproduzione o in buffering.
6. Fermati alla profondità supportata. Dopo la schermata principale e tre livelli di cartelle aperti, la vista successiva mostra **Troppi sottocartelle - esplora questo sul tuo iPhone**.


### Ripristino

Con 401 compare **Ricontrolla la connessione sul tuo iPhone per continuare a navigare.** Riconnettiti su iPhone. Altri errori mostrano **Impossibile caricare i tuoi file. Controlla la connessione.** Da fermo, accedi di nuovo o ripristina la connessione del telefono, poi riapri la schermata CarPlay.

Un elemento recente eliminato o non più accessibile potrebbe non aprirsi senza mostrare un avviso; l’app registra solo l’evento. Controllalo in **File** sul telefono e scegli un’altra voce. Uscire dall’account cancella la cronologia recente locale.

## Risultato previsto

In una build autorizzata, il file audio sbloccato scelto compare in In riproduzione nativo con gli altri file idonei del livello di cartella caricato. Esplorare e riprodurre i file non modifica la libreria nel cloud.

## Guide correlate

- [Esplorare i file salvati su mobile](/files/mobile-browse-files)
- [Visualizzare l’anteprima dei file multimediali](/files/media-preview-controls)
