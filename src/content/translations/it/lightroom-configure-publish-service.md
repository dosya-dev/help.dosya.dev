---
{
  "articleId": "hc-lightroom-configure-publish-service",
  "locale": "it",
  "revision": 1,
  "title": "Configurare il servizio di pubblicazione Lightroom dosya",
  "summary": "Configura i controlli di elaborazione, destinazione, rimozione, selezione e concorrenza del servizio di pubblicazione dosya prima di pubblicare una galleria.",
  "category": "integrations",
  "articleSlug": "lightroom-configure-publish-service",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/README.md il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroom configurare servizio pubblicazione",
    "pubblicazione galleria Lightroom",
    "assistenza dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "6e55173f9fc61a5aca3dc6a95acbe1c849176548c2cf79b18f21442506b086be"
}
---
Il servizio **dosya.dev** in Lightroom Classic controlla sia i JPEG elaborati sia la corrispondenza delle raccolte in dosya. I valori predefiniti favoriscono le gallerie web, ma le scelte di rimozione e selezione cliente hanno effetti duraturi: controllale prima della prima pubblicazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" alt="Schema Lightroom in quattro passaggi: apri il servizio di pubblicazione dosya.dev e conferma utente e spazio di lavoro. Scegli se conservare il file o spostarlo nel cestino dosya alla rimozione. Imposta Uploads at once da 1 a 4, con 3 predefinito. Salva le impostazioni JPEG e verifica qualità 85 e lato lungo 2560." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Apri il servizio di pubblicazione dosya.dev e conferma utente e spazio di lavoro” e termina con “Salva le impostazioni JPEG e verifica qualità 85 e lato lungo 2560”. <a class="workflow-map-full" href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Apri Publishing Manager di Lightroom Classic, aggiungi o modifica il servizio **dosya.dev** e verifica che la riga dell’account indichi utente e spazio di lavoro desiderati.
2. In **dosya options**, imposta **Folder in dosya**. La radice predefinita è `Lightroom`; ogni raccolta pubblicata diventa una sottocartella e i set di raccolte aggiungono segmenti padre al percorso.
3. Scegli **When a photo is removed**: **Hide it from the gallery (keep the file)** oppure **Hide it and move the file to dosya trash**. Nessuna delle due opzioni elimina definitivamente il file.
4. Decidi se la sincronizzazione deve usare **Set the Pick flag** o **Set color label**. I valori disponibili per il colore sono Red, Yellow, Green, Blue e Purple.
5. Imposta **Uploads at once** da 1 a 4. Il valore predefinito è 3; riducilo con una connessione lenta o instabile invece di cambiare la qualità dell’immagine per diagnosticare errori di trasporto.
6. Controlla le impostazioni di output di Lightroom e salva. Al primo utilizzo i valori predefiniti sono JPEG qualità 85, sRGB, lato lungo 2560 pixel, nessun ingrandimento, soli metadati copyright e posizione rimossa.

**Output supportato.** Il servizio di pubblicazione accetta JPEG in sRGB e non pubblica video. Serve Lightroom Classic 10 o successivo; l’applicazione Lightroom cloud non può caricare questo plugin.

**Ambito delle credenziali.** La connessione crea una chiave API completa vincolata allo spazio di lavoro scelto. Il membro che approva deve essere senza confinamento e autorizzato a caricare file, creare cartelle e creare link di condivisione.

## Risultato previsto

Il servizio resta in Publish Services con radice dosya, regola di rimozione, indicatori di selezione, concorrenza e impostazioni di elaborazione scelti, pronti per foto nuove o modificate.

## Guide correlate

- [Collegare un catalogo Lightroom](/integrations/lightroom-connect-catalog)
- [Creare un link di condivisione](/sharing/create-link)
