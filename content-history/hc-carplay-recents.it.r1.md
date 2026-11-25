---
{
  "articleId": "hc-carplay-recents",
  "locale": "it",
  "revision": 1,
  "title": "Aprire gli audio recenti di dosya",
  "summary": "Usa la cronologia nella schermata principale di CarPlay su iPhone, distingui la ripresa dal riavvio e risolvi i problemi con i brani cloud non più raggiungibili.",
  "category": "files",
  "articleSlug": "carplay-recents",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/mobile/src/incar/browseScreen.ts, apps/mobile/src/incar/recents.ts, apps/mobile/src/incar/historyHooks.ts e apps/mobile/src/incar/browseScreen.test.ts il 2026-10-14; non era collegato hardware CarPlay di produzione.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "carplay recenti",
    "audio in auto",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "0bfb68d082dacc89681340c55c2e42ab9cfbf88ecbc6dfd41ce4db08af505448"
}
---
dosya mostra la cronologia di riproduzione in cima alla schermata principale di CarPlay. Non esiste una schermata o un pulsante **Recents** separato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" alt="Cronologia CarPlay con Continue Listening alla posizione salvata e brani recenti che ripartono da zero." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scegli tra una voce da riprendere e i brani recenti filtrati per spazio di lavoro: le altre voci recenti ripartono dall’inizio. <a class="workflow-map-full" href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Come funziona la cronologia

CarPlay è disponibile solo su iPhone e richiede l’autorizzazione audio di Apple, una sessione di accesso ripristinabile e uno spazio di lavoro attivo.

Quando un audio diventa attivo, dosya ne salva localmente identità e origine. La posizione salvata si aggiorna ogni 2 secondi. Il dispositivo conserva al massimo 20 ID di file recenti tra tutti gli spazi di lavoro, ma mostra solo le voci dello spazio attivo.

**Continua la riproduzione** riprende il singolo elemento corrente dalla posizione salvata, se maggiore di zero. Le altre voci della cronologia partono da 0:00. In entrambi i casi dosya recupera e riproduce solo il file scelto, senza ricostruire la precedente coda della cartella.

## Procedura

1. A veicolo parcheggiato, collega l’iPhone e apri **dosya** in CarPlay.
2. Controlla lo spazio di lavoro attivo sul telefono. Se manca una sessione, compare **Apri dosya sul tuo iPhone per accedere**.
3. Scegli **Continua la riproduzione** per usare la posizione salvata.
4. Scegli una delle voci successive nella cronologia per riavviare il brano.
5. Prima di partire, controlla il titolo in In riproduzione.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Anteprima di un file sul telefono per verificare un audio cloud che non si apre dalla cronologia CarPlay." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Se la selezione di una voce della cronologia CarPlay non produce alcun risultato, verifica sul telefono che il file salvato sia ancora raggiungibile. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Continua la riproduzione apre il file e passa alla posizione salvata; una voce recente parte da zero. Nessuna delle due modifica i dati cloud. L’uscita dall’account cancella le due tabelle della cronologia, impedendo ad altri account di vederle.

Se un brano è eliminato, inaccessibile o offline, CarPlay non mostra finestre: toccarlo non ha effetto. Una voce obsoleta può restare finché gli ascolti recenti non superano il limite di 20 voci o i dati dell’account non vengono eliminati.

## Risoluzione dei problemi

- **Non compare alcuna cronologia.** Riproduci sul telefono un audio sbloccato, controlla lo spazio di lavoro e riconnettiti.
- **La riproduzione riprende poco prima.** Il salvataggio segue l’intervallo di avanzamento di 2 secondi.
- **Una voce non produce effetti.** Controlla la connessione del telefono e la raggiungibilità del file.
- **Compare la voce di accesso.** Ripristina la sessione su iPhone.

## Guide correlate

- [Controlli dell’anteprima multimediale](/files/media-preview-controls)
- [Esplorare i file su dispositivi mobili](/files/mobile-browse-files)
