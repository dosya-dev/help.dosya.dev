---
{
  "articleId": "hc-map-open-photos",
  "locale": "it",
  "revision": 1,
  "title": "Aprire le foto sulla mappa di dosya",
  "summary": "Apri Mappa di dosya su web, desktop o mobile, distingui i segnaposto EXIF esatti dalle origini approssimative dei caricamenti e risolvi i problemi dovuti a posizioni mancanti.",
  "category": "files",
  "articleSlug": "map-open-photos",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx e apps/mobile/app/map.tsx il 2026-10-14; durante la verifica non è stato aperto alcuno spazio di lavoro in produzione.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "mappa aprire foto",
    "flussi mappa foto",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "6f705b8019f0dabe10c2e13865853e12be61302ddbcee0feb9a0018680012a2b"
}
---
Mappa di dosya può mostrare una foto alle coordinate GPS salvate nei suoi metadati EXIF. Se lo spazio di lavoro registra le origini dei caricamenti, può anche mostrare una posizione approssimativa per un file caricato senza GPS EXIF.

<figure class="help-screenshot"><a href="/screenshots/map-open-photos-help-workflow-2026-10-14.webp"><img src="/screenshots/map-open-photos-help-workflow-2026-10-14.webp" alt="Flusso di apertura della mappa con segnaposto foto EXIF, origini approssimative dei caricamenti, stato della scansione e opzioni di recupero." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Apri Mappa, identifica se la posizione proviene da EXIF o dalla rete di caricamento e attendi le scansioni della posizione in sospeso prima di cercare la causa di una foto mancante. <a href="/screenshots/map-open-photos-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Scegli lo spazio di lavoro corretto, poi apri **Mappa**. L’account deve appartenere allo spazio di lavoro con un ruolo che consenta l’accesso alla pagina dei file.
2. Su web o desktop, attendi che i contatori accanto alla mappa si stabilizzino. `located` indica una coordinata GPS EXIF, `approximate` una coordinata di origine del caricamento e `scanning…` il numero di file ancora in attesa dell’estrazione della posizione.
3. Lascia attivo **Mostra posizioni approssimative** per includere le origini dei caricamenti oppure disattivalo se vuoi solo posizioni derivate da EXIF.
4. Cerca il segnaposto con la miniatura della foto. Se più elementi sono vicini, scegli il gruppo numerato o ingrandisci la mappa finché la foto diventa un segnaposto singolo.
5. Scegli il segnaposto della foto. Web e desktop aprono il visualizzatore del file; su mobile si apre la schermata del file selezionato.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Riferimento mobile dosya per aprire la schermata Map e scegliere un semplice segnaposto di file su iPhone o Android." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Sui client mobile, Mappa usa segnaposto semplici e apre la schermata del file scelto anziché mostrare una miniatura sulla mappa. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il file scelto si apre dalla coordinata salvata. Su web e desktop una miniatura identifica le immagini raster supportate; mobile invia solo ID, coordinata e tipo del segnaposto alla vista mappa. Mobile considera aggiornata la richiesta dei segnaposto per cinque minuti, quindi una posizione appena acquisita può richiedere un aggiornamento dopo tale intervallo.

La posizione sulla mappa è un dato di navigazione, non una prova del luogo di un evento. Una coordinata EXIF può essere modificata prima del caricamento e un segnaposto approssimativo può riflettere un proxy o gateway di rete.

## Risoluzione dei problemi

- **Manca una nuova foto.** Se `scanning…` non è zero, attendi il termine della scansione della posizione e ricarica Mappa. L’estrazione avviene dopo il caricamento, non quando fai clic sulla mappa.
- **Esistono solo segnaposto approssimativi.** Su web o desktop verifica che **Mostra posizioni approssimative** sia attivo. Le impostazioni dello spazio di lavoro possono disattivare creazione e visualizzazione dei segnaposto di origine del caricamento.
- **La mappa è vuota su mobile.** Il messaggio esatto è `No geotagged photos yet`. Verifica che lo spazio di lavoro attivo contenga un file leggibile con posizione; i file nascosti, eliminati e bloccati non diventano segnaposto.
- **Mobile non riesce a recuperare i segnaposto.** Quando compare `Couldn't load your map.`, ripristina la connessione e premi **Riprova**.

## Guide correlate

- [Esplorare i file sulla mappa](/files/file-map)
- [Visualizzare l’anteprima dei file](/files/preview-files)
