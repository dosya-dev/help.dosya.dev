---
{
  "articleId": "hc-mobile-photo-map",
  "locale": "it",
  "revision": 1,
  "title": "Esplorare le foto con dati di posizione sulla mappa mobile",
  "summary": "Usa i segnaposto e i gruppi della mappa delle foto per lo spazio di lavoro, scopri come funziona la cache di cinque minuti e apri il file o la cartella giusta da una posizione.",
  "category": "files",
  "articleSlug": "mobile-photo-map",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/mobile/app/map.tsx, apps/mobile/src/map/api.ts, apps/mobile/src/map/map-page/main.js, apps/mobile/src/map/mapHtml.generated.ts. Il comportamento in produzione non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "mappa foto mobile",
    "Strumenti per file su dispositivi mobili",
    "Guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "f36fd3ad8acff0c2c94f5658dd4770913f8b5a1349e71fcb5959f6ca1e92b823"
}
---
La **Mappa** mobile mostra sulla mappa i file e le cartelle dello spazio di lavoro che hanno coordinate. Invia alla pagina locale della mappa solo ID, longitudine, latitudine e tipo; i segnaposto non contengono nomi di file o miniature delle foto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" alt="Flusso della mappa delle foto: scelta dello spazio di lavoro, espansione di un gruppo o apertura del primo elemento per tipo, apertura di un segnaposto e verifica del file o della cartella." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso della mappa delle foto: verifica lo spazio di lavoro, espandi un gruppo o apri il primo elemento restituito e verifica la destinazione come file o cartella secondo il tipo registrato nel segnaposto. <a class="workflow-map-full" href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

La richiesta dei segnaposto considera aggiornati i dati in cache per 5 minuti: possono essere riutilizzati, ma non è un intervallo di aggiornamento programmato. La mappa inquadra i segnaposto una volta per spazio di lavoro, poi conserva spostamento e zoom manuali quando i dati vengono richiesti di nuovo.

## Passaggi

1. Verifica lo spazio di lavoro attivo, poi apri **Impostazioni** → **Mappa**.
2. Attendi la mappa e la richiesta dei segnaposto; quando ci sono punti, leggi l’indicatore **_N_ con posizione**.
3. Sposta la mappa e usa lo zoom fino all’area desiderata; tocca un gruppo per avvicinarti anche se la mappa di base non ha etichette o è assente.
4. Quando un gruppo non può più espandersi oltre il limite di raggruppamento, toccalo per aprire il primo elemento restituito, che può essere un file o una cartella.
5. Tocca un segnaposto per aprirlo; dosya usa il tipo registrato per scegliere il percorso del file o della cartella.
6. Per un file, verifica nome, anteprima e dettagli; per una cartella, verifica titolo e contenuto prima di agire.

### Come funzionano i gruppi

MapLibre raggruppa le coordinate vicine entro un raggio di 60 pixel. Con uno zoom elevato, gli elementi con coordinate identiche non possono separarsi in punti diversi. In questo caso, toccando il gruppo si apre il primo elemento restituito e si segue il percorso relativo al suo tipo: la destinazione può essere un visualizzatore di file o una cartella. Torna alla mappa o usa l’elenco dei file per esaminare gli altri.

La schermata mostra il conteggio dei segnaposto, non la suddivisione del server tra GPS, approssimativi e in attesa. **Nessuna foto geolocalizzata** indica che la richiesta riuscita non ha restituito segnaposto. **Impossibile caricare la tua mappa.** indica un errore della richiesta dello spazio di lavoro o della rete e offre **Riprova**.

### Mappa di base o caricamenti recenti mancanti

dosya controlla la mappa di base separatamente. Se i riquadri non sono disponibili, mostra uno sfondo uniforme chiaro o scuro e disegna comunque le coordinate. Le posizioni appena caricate o rilevate non avviano un timer di cinque minuti. Quando la richiesta nella cache non è più aggiornata, una successiva apertura della schermata Mappa può richiederla di nuovo. Dopo un errore di richiesta, **Riprova** ripete subito la richiesta dei segnaposto.

## Risultato previsto

La mappa mostra gli elementi con posizione dello spazio di lavoro attivo, espande i normali gruppi e apre il file o la cartella corrispondente al segnaposto toccato. L’assenza di etichette, miniature o riquadri non impedisce la navigazione tramite i segnaposto.

## Guide correlate

- [Esplorare i file su dispositivi mobili](/files/mobile-browse-files)
- [Controllare i duplicati](/files/review-duplicates)
