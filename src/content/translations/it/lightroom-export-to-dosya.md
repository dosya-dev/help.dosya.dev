---
{
  "articleId": "hc-lightroom-export-to-dosya",
  "locale": "it",
  "revision": 1,
  "title": "Esportare foto direttamente da Lightroom a dosya",
  "summary": "Esporta le foto elaborate da Lightroom in una cartella dosya scelta, controlla la concorrenza e la condivisione e verifica la ricevuta finale e i file cloud.",
  "category": "integrations",
  "articleSlug": "lightroom-export-to-dosya",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "esportare Lightroom su dosya",
    "esportazione e archivio Lightroom",
    "assistenza dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "864e01bcd51401e93bc35a26cb7fcd6632ed9ef1581db760a6fe6a96bd16b6ca"
}
---
Il servizio di esportazione **dosya.dev** carica JPEG elaborati in una cartella cloud senza creare una raccolta pubblicata permanente in Lightroom. Puoi richiedere un link di condivisione della cartella quando la creazione della galleria cliente è disattivata.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi per esportare foto da Lightroom a dosya: apri Export con dosya.dev e verifica lo spazio di lavoro collegato. Scegli il caricamento in cartella semplice e richiedi un link solo se serve. Segui il conteggio Uploading X of N e lascia aperto Lightroom fino al termine. Verifica la ricevuta e controlla nomi e dimensioni dei file cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Apri Export con dosya.dev e verifica lo spazio di lavoro collegato” e termina con “Confronta la ricevuta del caricamento e verifica nomi e dimensioni dei file cloud”. <a class="workflow-map-full" href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Scegli le foto in Lightroom e apri Export con il servizio **dosya.dev**. Verifica account e spazio di lavoro collegati prima di elaborare i file.
2. In **dosya options**, imposta **Upload to folder**. Il valore predefinito `Lightroom Exports/<date>` espande il token della data all’avvio dell’esportazione.
3. Lascia disattivato **Create a client gallery from this export** per un semplice caricamento in cartella. Attiva **Otherwise, create a share link for the folder** solo se i destinatari hanno bisogno di un link.
4. Controlla JPEG, sRGB, dimensioni e metadati in uscita, poi imposta **Uploads at once** tra 1 e 4; il valore predefinito del servizio è 3.
5. Scegli **Export** e osserva `Uploading X of N (Y in flight)`. I nomi esistenti nella destinazione vengono controllati affinché un file omonimo non correlato non riceva una nuova versione senza avviso.
6. Leggi l’eventuale ricevuta `Uploaded N, failed N, not attempted N.`, poi apri la cartella di destinazione in dosya e confronta nomi, dimensioni e numero di elementi con la selezione esportata.

**Sicurezza dei nomi.** Se l’elenco della destinazione non riesce ma l’errore non blocca il gruppo, Lightroom avvisa di aver potuto controllare i nomi solo rispetto al gruppo corrente e alle foto note della galleria; un file cloud omonimo potrebbe aver ricevuto una nuova versione.

**Nuovo tentativo.** Un’esportazione semplice non ha una coda **New Photos to Publish**. Per gli elementi non riusciti o non tentati, risolvi la causa ed esporta di nuovo gli originali, controllando prima la cartella cloud per evitare duplicazioni indesiderate.

## Risultato previsto

Ogni foto elaborata correttamente appare nella cartella dosya risolta, la condivisione facoltativa produce un link e i conteggi finali indicano quali elementi richiedono un nuovo tentativo separato.

## Guide correlate

- [Configurare la pubblicazione Lightroom](/integrations/lightroom-configure-publish-service)
- [Riprendere un caricamento interrotto](/uploading/progress-and-states)
