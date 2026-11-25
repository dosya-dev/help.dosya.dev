---
{
  "articleId": "hc-lightroom-gallery-collection-sets",
  "locale": "it",
  "revision": 1,
  "title": "Organizzare le gallerie Lightroom con set di raccolte",
  "summary": "Mappa i set di raccolte Lightroom in una gerarchia prevedibile di cartelle dosya, rispetta il limite di quattro livelli e verifica il percorso della galleria pubblicata.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-collection-sets",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaUtil.lua il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "set di raccolte galleria Lightroom",
    "pubblicazione galleria Lightroom",
    "assistenza dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "8fbcbfb67660b1657e5ad91575e57f079cc11eb697a149c2dd354ad755417e04"
}
---
I set di raccolte diventano cartelle padre sotto la radice **Folder in dosya** del servizio di pubblicazione. La raccolta pubblicata finale diventa la cartella della galleria. Lightroom consente a questo plugin di annidare i set fino a un massimo di quattro livelli.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" alt="Schema Lightroom in quattro passaggi: conferma Folder in dosya del servizio usando Lightroom come radice predefinita. Mantieni al massimo quattro livelli di set di raccolte. Pubblica la Gallery figlia e lascia che dosya corregga i segmenti non sicuri. Verifica tutta la gerarchia e annota eventuali suffissi per conflitti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Conferma Folder in dosya del servizio, usando Lightroom come radice predefinita” e termina con “Verifica tutta la gerarchia di cartelle e annota eventuali suffissi per conflitti”. <a class="workflow-map-full" href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Modifica il servizio di pubblicazione dosya e conferma **Folder in dosya**, il cui valore predefinito è `Lightroom`. Diventa la prima parte di ogni percorso di raccolta.
2. Crea un set di raccolte **Gallery folder** e dagli un nome di progetto o cliente duraturo. Aggiungi set annidati solo quando ogni livello aiuta destinatari o operatori a trovare il contenuto.
3. Mantieni al massimo quattro livelli di set di raccolte. Il fornitore dichiara `maxCollectionSetDepth = 4`, quindi una gerarchia più profonda non è supportata.
4. Crea una **Galleria** figlia e imposta il nome della raccolta e l’eventuale **Gallery title** visibile al cliente. Il titolo non sostituisce i segmenti del percorso della cartella.
5. Aggiungi foto idonee e scegli **Publish**. dosya corregge i caratteri del percorso non sicuri per i vari client prima di assicurare la gerarchia delle cartelle.
6. Apri dosya e verifica `<root>/<set>/<nested set>/<collection>` e il link della galleria. Se un’altra galleria possiede già quella cartella, aspettati un suffisso identificativo invece dell’adozione.

**Ridenominazione.** Rinominare una raccolta pubblicata può aggiornare il titolo della galleria se non è impostato un titolo personalizzato, ma non sposta la cartella dosya esistente. Pianifica la gerarchia prima della prima pubblicazione se il percorso cloud è importante.

**Protezione dell’identità.** Un riferimento sorgente per catalogo, servizio e raccolta impedisce a un altro catalogo di adottare la galleria senza avviso solo perché cartella e nomi coincidono.

## Risultato previsto

La raccolta figlia pubblica in un percorso di cartelle corretto sotto la radice configurata, i livelli dei set di raccolte appaiono in ordine e la sua galleria cliente si apre indipendentemente.

## Guide correlate

- [Collegare un catalogo Lightroom](/integrations/lightroom-connect-catalog)
- [Creare un link di condivisione](/sharing/create-link)
