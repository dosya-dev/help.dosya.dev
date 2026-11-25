---
{
  "articleId": "hc-lightroom-sync-client-selections",
  "locale": "it",
  "revision": 1,
  "title": "Sincronizzare le selezioni clienti dosya in Lightroom",
  "summary": "Importa i preferiti in metadati di sola lettura e raccolte per cliente, aggiungi facoltativamente contrassegni Pick o etichette colore e verifica il riepilogo.",
  "category": "integrations",
  "articleSlug": "lightroom-sync-client-selections",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verifica locale del codice il 2026-10-14 rispetto a apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaMetadata.lua, apps/lightroom/tests/selections_test.lua e apps/api/src/lib/galleries/limits.ts. Il comportamento in produzione di “Sync Dosya client selections into Lightroom” non è stato provato; revisione in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "sincronizzare selezioni clienti Lightroom",
    "selezioni clienti Lightroom",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "5bb0924ceef3857ef87fe7350cda33c193b303ad9598df780c82ec739b3bb351"
}
---
Il comando di sincronizzazione legge i preferiti da dosya ed esegue una scrittura nel catalogo Lightroom. Aggiorna i metadati del plugin, rinnova una raccolta per cliente e può impostare facoltativamente contrassegni Pick o un’etichetta colore scelta.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: scegli le impostazioni dei contrassegni, esegui Sync client selections from dosya, leggi i conteggi ed esamina le raccolte clienti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: scegli le impostazioni dei contrassegni, esegui Sync client selections from dosya, leggi i conteggi ed esamina le raccolte clienti. <a class="workflow-map-full" href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri le impostazioni del servizio di pubblicazione e scegli se **Set the Pick flag** o **Set color label** debbano modificare i metadati alla successiva sincronizzazione.
2. Per sincronizzare una galleria, scegli la sua raccolta pubblicata dosya. Se non ne scegli una, il comando esamina tutte le raccolte pubblicate appartenenti al plugin.
3. Scegli **Library → Plug-in Extras → Sync client selections from dosya**.
4. Attendi mentre il plugin legge clienti e ID dei file di ogni galleria. Un errore di autenticazione che arresta il gruppo non scrive nulla; gli errori non fatali delle gallerie compaiono nel riepilogo finale.
5. Leggi **Client selections synced** e i conteggi di gallerie, clienti, selezionati e rimossi. Le note dei clienti vengono aggiunte una sola volta e limitate a 500 unità UTF-16.
6. Esamina **dosya client selections** e le raccolte figlie `_gallery_ - _client_`, poi verifica **Selected by (dosya)** e **Selection status (dosya)** su foto rappresentative.

Il server consente fino a 200 clienti identificati per nome per galleria. Il plugin memorizza i nomi inseriti dai clienti, non identità di account verificate. **Selection status (dosya)** è aggregato per foto: mostra `submitted` se almeno un cliente che la seleziona ha inviato la scelta e `in progress` solo se nessuno lo ha fatto. Usa la presenza della foto in ogni raccolta per cliente per capire chi l’ha scelta; il campo aggregato non attribuisce l’invio a un cliente. Deselezionare e sincronizzare rimuove metadati e appartenenze non più validi.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Riferimento per “Sincronizzare le selezioni clienti dosya in Lightroom”: scheda dell’integrazione Lightroom Classic con illustrazione del diaframma." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Sincronizzare le selezioni clienti dosya in Lightroom”: scheda dell’integrazione Lightroom Classic con illustrazione del diaframma. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Ogni raccolta contiene esattamente le scelte attuali del cliente, le foto interessate mostrano metadati dosya di sola lettura corretti, le modifiche facoltative Pick/colore seguono le impostazioni salvate e il riepilogo include selezioni rimosse ed errori parziali di lettura delle gallerie.

Per **Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.**, termina le altre scritture nel catalogo e riprova. Un messaggio di ricollegamento dopo 401 richiede una nuova approvazione Lightroom; ripetere la sincronizzazione non riattiva una chiave revocata.

## Guide correlate

- [Attivare i preferiti dei clienti](/integrations/lightroom-enable-client-favourites)
- [Pubblicare una galleria Lightroom](/integrations/lightroom-publish-gallery)
