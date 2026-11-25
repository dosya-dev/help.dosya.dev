---
{
  "articleId": "hc-lightroom-publish-gallery",
  "locale": "it",
  "revision": 1,
  "title": "Pubblicare una raccolta Lightroom come galleria dosya",
  "summary": "Pubblica una raccolta Lightroom come cartella e galleria cliente dosya, segui l’avanzamento e confronta la ricevuta finale con le code dei nuovi tentativi.",
  "category": "integrations",
  "articleSlug": "lightroom-publish-gallery",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroom pubblicare galleria",
    "pubblicazione galleria Lightroom",
    "assistenza dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "02bca18885d48a4ae9b753943861ae4ad24a83447e99847677596b10bdce4cb7"
}
---
La pubblicazione elabora JPEG, assicura una cartella e un link di condivisione per la galleria, carica nuovi byte o crea versioni dei file esistenti e registra gli elementi della galleria. Una modifica riuscita diventa una nuova versione del file dosya invece di un duplicato se il file remoto salvato esiste ancora nella cartella della galleria.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" alt="Schema Lightroom in quattro passaggi: controlla entrambe le code di pubblicazione e verifica lo spazio di lavoro. Fai clic su Publish e segui l’avanzamento, con 1–4 caricamenti contemporanei. Confronta i conteggi pubblicati e da riprovare, mantenendo in coda le foto non riuscite. Apri la galleria in privato e confronta ordine, copertina e accesso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Controlla entrambe le code di pubblicazione Lightroom e verifica lo spazio di lavoro” e termina con “Apri la galleria in privato e confronta ordine, copertina e accesso”. <a class="workflow-map-full" href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Scegli la raccolta dosya pubblicata e controlla **New Photos to Publish** e **Modified Photos to Re-Publish**. Conferma che il servizio attivo punti allo spazio di lavoro desiderato.
2. Apri **Edit Gallery** e verifica titolo, preferiti, download, scadenza, rimozione dei metadati e password; la prima pubblicazione applica queste impostazioni creando il link.
3. Fai clic su **Publish**. Lightroom mostra **Publishing N photos to dosya** e aggiorna `Uploading X of N (Y in flight)` mentre vengono eseguiti fino al numero configurato di caricamenti, da 1 a 4.
4. Lascia aperti Lightroom e il catalogo fino al termine di elaborazione, caricamento e registrazione nella galleria. L’annullamento può lasciare online file già caricati mentre le elaborazioni successive non vengono tentate.
5. Leggi l’eventuale riepilogo `Published N, failed N, not attempted N.` e le relative cause raggruppate. Le foto non riuscite o non tentate restano nelle code di pubblicazione Lightroom per un successivo **Publish**.
6. Apri la galleria in un browser privato e confronta titolo, ordine, copertina, numero di foto, accesso e comportamento del download. Il primo elemento attivo diventa copertina se non ne è stata impostata una.

**Registrazione parziale.** Se i file caricati non possono ancora essere aggiunti come elementi della galleria, Lightroom segnala che sono caricati e che la pubblicazione successiva li aggiungerà. Queste foto sono contrassegnate **Modified Photos to Re-Publish** quando la scrittura nel catalogo riesce.

**Recupero dopo eliminazione.** Se un file cloud memorizzato è stato eliminato o spostato fuori dalla cartella della galleria, la pubblicazione carica un nuovo file nella cartella corretta invece di creare una versione del record mancante o spostato.

## Risultato previsto

Le foto riuscite risultano pubblicate, la cartella e la galleria dosya contengono gli elementi attivi desiderati e ogni foto non riuscita o non tentata resta visibilmente in coda per un nuovo tentativo.

## Guide correlate

- [Collegare un catalogo Lightroom](/integrations/lightroom-connect-catalog)
- [Creare un link di condivisione](/sharing/create-link)
