---
{
  "articleId": "hc-lightroom-client-selection-collections",
  "locale": "it",
  "revision": 1,
  "title": "Controllare le raccolte di selezioni per cliente in Lightroom",
  "summary": "Esamina la raccolta per cliente creata dalla sincronizzazione dosya, verificane contenuto e metadati e scopri come le sincronizzazioni successive rimuovono le scelte obsolete.",
  "category": "integrations",
  "articleSlug": "lightroom-client-selection-collections",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom raccolte selezioni clienti",
    "selezioni clienti Lightroom",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d3287a52e3232aa8f5571fc1d63da1175d1aa1bbef1eaa7bb4fbecabd881e248"
}
---
La sincronizzazione delle selezioni crea un set di raccolte chiamato **dosya client selections**. Al suo interno, il plugin mantiene una normale raccolta Lightroom per ogni coppia galleria e cliente, con un nome derivato dal titolo della galleria e dal nome del cliente. Ogni raccolta è un'istantanea esatta: una sincronizzazione successiva aggiunge i nuovi preferiti e rimuove le foto deselezionate dal cliente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi per controllare una raccolta Lightroom per cliente: scegliere una galleria dosya, confrontare i conteggi della sincronizzazione e la raccolta cliente e interpretare i metadati aggregati della foto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema parte dalla sincronizzazione limitata a una raccolta dosya pubblicata e termina con la lettura dei metadati aggregati separatamente dalla raccolta del singolo cliente. <a class="workflow-map-full" href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Nel pannello Publish Services, scegli la raccolta dosya pubblicata di cui vuoi controllare i clienti. Così limiti la sincronizzazione a quella galleria; senza una raccolta dosya attiva, il comando esamina tutte le raccolte dosya pubblicate nel catalogo.
2. Scegli **Library > Plug-in Extras > Sync client selections from dosya**. Se Lightroom indica `Connect your dosya account in File > Plug-in Manager.`, riconnetti prima di riprovare.
3. Attendi **Client selections synced**. Leggi i conteggi di gallerie, clienti, foto contrassegnate e foto deselezionate; sono elencati anche gli eventuali errori di lettura delle gallerie e le note dei clienti.
4. In Collections, espandi **dosya client selections** e apri `<gallery title> - <client name>`. I nomi duplicati creati nella stessa esecuzione ricevono i suffissi `(2)`, `(3)` e successivi.
5. Confronta le foto con le scelte attuali del cliente nella galleria. Il plugin associa prima gli ID dei file remoti pubblicati e, se disponibile, usa in alternativa l'UUID della foto originale di Lightroom.
6. Controlla **Selected by (dosya)**, **Selection status (dosya)** e **dosya gallery**. Questi campi sono aggregati per foto: lo stato è `submitted` quando almeno un cliente che ha selezionato quella foto ha inviato la selezione, e `in progress` solo quando nessuno di quei clienti l'ha inviata. Usa la raccolta per cliente quando serve distinguere clienti con stati diversi.

**Comportamento del catalogo.** Il plugin aggiorna metadati e raccolte in un'unica scrittura del catalogo con un limite di 10 secondi. Se segnala `Lightroom's catalog is busy, so the client selections were not written. Try again in a moment.`, chiudi un'altra attività che scrive nel catalogo ed esegui di nuovo il comando; non fare affidamento su un aggiornamento parziale delle raccolte.

**Contrassegni facoltativi.** **Set the Pick flag** e **Set color label** sono opzioni del servizio di pubblicazione. Durante la sincronizzazione possono aggiungere un contrassegno Pick e uno tra Red, Yellow, Green, Blue o Purple; disattivarle in seguito non annulla i contrassegni già scritti.

## Risultato previsto

La raccolta del cliente scelto contiene esattamente le foto attualmente restituite per quella coppia galleria e cliente, senza preferiti obsoleti; ogni foto selezionata elenca clienti e gallerie associati e uno stato di invio aggregato.

## Guide correlate

- [Attivare i preferiti dei clienti](/integrations/lightroom-enable-client-favourites)
- [Pubblicare una galleria Lightroom](/integrations/lightroom-publish-gallery)
