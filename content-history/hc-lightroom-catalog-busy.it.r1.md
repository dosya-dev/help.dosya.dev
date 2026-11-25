---
{
  "articleId": "hc-lightroom-catalog-busy",
  "locale": "it",
  "revision": 1,
  "title": "Riprovare in Lightroom quando il catalogo è occupato",
  "summary": "Risolvi la contesa di scrittura del catalogo Lightroom senza ripetere caricamenti riusciti né perdere gli aggiornamenti locali differiti del plugin.",
  "category": "integrations",
  "articleSlug": "lightroom-catalog-busy",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice esaminato localmente il 2026-10-14 rispetto a apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua. Il comportamento in produzione per “Riprovare in Lightroom quando il catalogo è occupato” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "catalogo Lightroom occupato",
    "problemi connessione e pubblicazione Lightroom",
    "assistenza dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "e81253f8bc85dde325561b6272e54ae8e21c4b7007ee938a58dd54491d61020c"
}
---
“Catalog busy” indica che Lightroom Classic rifiuta un blocco di accesso in scrittura a tempo. Può influire sulla sincronizzazione delle selezioni dei clienti o sul contrassegno delle foto già caricate per una nuova pubblicazione; non significa necessariamente che il caricamento in rete sia fallito.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi per il catalogo Lightroom occupato: leggi il messaggio completo e identifica l’operazione differita. Termina l’attività che trattiene l’accesso in scrittura. Riprova la sincronizzazione delle selezioni e recupera le scelte attuali della galleria. Verifica indicatori o registrazione nella galleria e lo svuotamento della coda." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Leggi il messaggio completo sul catalogo occupato e identifica l’operazione differita” e termina con “Verifica indicatori o registrazione nella galleria e conferma che la coda si svuoti”. <a class="workflow-map-full" href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Leggi l’intera finestra di Lightroom sul catalogo occupato; identifica se le selezioni dei clienti non sono state scritte o le foto caricate non sono state contrassegnate per una nuova pubblicazione.
2. Termina un’altra operazione di Lightroom che potrebbe trattenere l’accesso in scrittura al catalogo, come salvataggio dei metadati, importazione, pubblicazione o attività di un altro plugin.
3. Attendi un momento tenendo aperto il catalogo, poi scegli la stessa raccolta dosya o lo stesso contesto di comando usato dall’operazione non riuscita.
4. Per sincronizzare le selezioni, esegui di nuovo **Sync client selections from dosya**; il plugin recupera nuovamente le selezioni della galleria prima di una nuova scrittura nel catalogo.
5. Per un avviso di pubblicazione, controlla **Modified Photos to Re-Publish** e **New Photos to Publish**, poi scegli ancora una volta **Publish** come indicato dal messaggio.
6. Verifica l’aggiornamento differito del catalogo Lightroom: compaiono gli indicatori dei clienti oppure le foto caricate vengono registrate nella galleria ed escono dalla coda di nuova pubblicazione.

L’errore esatto di sincronizzazione delle selezioni è **Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.** La pubblicazione può invece avvisare che i file caricati non sono stati contrassegnati per una nuova pubblicazione; quei byte possono già essere in dosya, quindi eliminarli o ricaricarli manualmente può creare confusione. Riprova il comando Lightroom indicato.

## Risultato previsto

La scrittura differita nel catalogo termina quando cessa la contesa. Campi e raccolte delle selezioni dei clienti sincronizzate riflettono il server, oppure la pubblicazione successiva registra le foto già caricate e cancella lo stato di nuova pubblicazione.

## Guide correlate

- [Collegare Lightroom](/integrations/lightroom-connect-catalog)
- [Pubblicare una galleria Lightroom](/integrations/lightroom-publish-gallery)
