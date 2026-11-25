---
{
  "articleId": "hc-lightroom-create-published-collection",
  "locale": "it",
  "revision": 1,
  "title": "Creare una raccolta pubblicata Lightroom",
  "summary": "Crea una raccolta pubblicata dosya con impostazioni di galleria scelte consapevolmente, aggiungi foto idonee e verifica che Lightroom le metta in coda per la prima pubblicazione.",
  "category": "integrations",
  "articleSlug": "lightroom-create-published-collection",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/README.md il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroom creare raccolta pubblicata",
    "pubblicazione galleria Lightroom",
    "assistenza dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d0e1454dc3c64e106ffee8e0aa1569e2d44dcae9c8341343db1b796fc87bb487"
}
---
Una raccolta dosya pubblicata diventa una cartella cloud, una galleria cliente e un link di condivisione alla prima pubblicazione. Creare la raccolta in Lightroom è una preparazione locale; nessuna galleria online esiste finché **Publish** non riesce.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" alt="Schema Lightroom in quattro passaggi: crea una nuova Gallery pubblicata partendo dal valore predefinito Client gallery. Scegli l’accesso prima della pubblicazione e imposta la scadenza da 0 a 365. Controlla New Photos to Publish, ordine e copertina desiderata. Fermati prima di Publish e ricontrolla percorso e accesso cliente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Crea una nuova Gallery pubblicata partendo dal valore predefinito Client gallery” e termina con “Fermati prima di Publish e ricontrolla percorso e accesso cliente”. <a class="workflow-map-full" href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Nel servizio **dosya.dev** configurato in Publish Services, crea una nuova **Galleria**. Il nome predefinito della raccolta Lightroom è **Client gallery**.
2. Dai alla raccolta un nome interno chiaro. Imposta **Gallery title** solo se il titolo visibile al cliente deve differire; un titolo vuoto segue il nome della raccolta.
3. Scegli **Let clients pick favourites**, una modalità **Download**, **Link expires after** da 0 a 365 giorni, rimozione dei metadati e un’eventuale password prima della prima pubblicazione.
4. Aggiungi le foto desiderate del catalogo. Il servizio elabora solo JPEG, usa sRGB e non può pubblicare video; gli elementi incompatibili non diventeranno elaborazioni valide per la galleria.
5. Controlla **New Photos to Publish** e l’ordine. L’ordine personalizzato è supportato e il primo elemento attivo diventa copertina se non ne esiste una.
6. Fermati prima di fare clic su **Publish** se il percorso della cartella o le impostazioni di accesso sono sbagliati. La creazione della raccolta è reversibile localmente; l’azione successiva crea file remoti e un link di condivisione.

**Mappatura delle cartelle.** La destinazione inizia con **Folder in dosya**, predefinita su `Lightroom`, seguita dai nomi dei set di raccolte e della raccolta. I caratteri non sicuri del percorso vengono corretti. Se la cartella desiderata è già associata a un’altra galleria, il plugin prova suffissi basati sull’identificativo.

**Distinzione sull’eliminazione.** Eliminare questa nuova raccolta prima della prima pubblicazione è un’azione locale. Dopo la pubblicazione, eliminare la raccolta Lightroom lascia intenzionalmente online galleria, file e link dosya.

## Risultato previsto

La nuova Gallery appare sotto il servizio di pubblicazione dosya, le opzioni scelte sono salvate e tutte le foto idonee aggiunte attendono in **New Photos to Publish**, senza ancora un link online.

## Guide correlate

- [Collegare un catalogo Lightroom](/integrations/lightroom-connect-catalog)
- [Creare un link di condivisione](/sharing/create-link)
