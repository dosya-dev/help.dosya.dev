---
{
  "articleId": "hc-lightroom-export-create-gallery",
  "locale": "it",
  "revision": 1,
  "title": "Creare una galleria cliente durante un’esportazione Lightroom",
  "summary": "Crea una galleria cliente durante l’esportazione Lightroom, comprendi le regole della cartella datata e dei conflitti e verifica il link mostrato a caricamento concluso.",
  "category": "integrations",
  "articleSlug": "lightroom-export-create-gallery",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/README.md il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom esportazione creare galleria",
    "esportazione e archivio Lightroom",
    "assistenza dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "672776fbe7ff20b4d83b33838baf3746dfd2789bfd0cc1391a287c6f8055aa95"
}
---
Il normale servizio di esportazione **dosya.dev** può creare una galleria cliente una tantum senza una raccolta pubblicata. Con la destinazione predefinita carica in `Lightroom Exports/<date>/<title>` e restituisce il link pubblico alla fine.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" alt="Schema Lightroom in quattro passaggi: scegli il servizio di esportazione dosya.dev e verifica lo spazio di lavoro. Attiva Create a client gallery e inserisci un titolo distintivo. Esporta le foto elaborate consentendo suffissi per conflitti di cartella. Apri Your dosya link e verifica titolo e conteggio completo delle foto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Scegli il servizio di esportazione dosya.dev e verifica lo spazio di lavoro di destinazione” e termina con “Apri Your dosya link e verifica titolo e conteggio completo delle foto”. <a class="workflow-map-full" href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Apri la finestra Export di Lightroom e scegli il servizio **dosya.dev**, poi conferma che la sezione account indichi lo spazio di lavoro desiderato.
2. Lascia **Upload to folder** su `Lightroom Exports/<date>` o inserisci un altro percorso. Il token `<date>` viene sostituito con la data `YYYY-MM-DD` corrente.
3. Attiva **Create a client gallery from this export, titled:** e inserisci il titolo visibile al cliente. Un titolo vuoto diventa `Gallery YYYY-MM-DD`.
4. Controlla l’elaborazione JPEG e scegli **Uploads at once** da 1 a 4. La creazione della galleria abilita per impostazione predefinita le selezioni del cliente e i download a dimensione intera.
5. Scegli **Export** e lascia Lightroom in esecuzione durante elaborazione e caricamento. Se la cartella del titolo predefinita è già associata a un’altra galleria, dosya prova i suffissi da `(2)` a `(5)`.
6. Leggi **Your dosya link**, aprilo in privato e verifica titolo, numero e ordine delle foto e comportamento del download prima di darlo al cliente.

**Limite dei conflitti.** L’esportazione della galleria tenta al massimo cinque cartelle candidate. Un conflitto `folder_in_use` persistente dopo quei tentativi interrompe la creazione della galleria; scegli un titolo o una destinazione più distintivi ed esporta di nuovo.

**Conteggio dei risultati.** Un’esecuzione con problemi segnala `Uploaded N, failed N, not attempted N.` Tre errori di rete consecutivi interrompono il lavoro restante: controlla il link mostrato e la cartella cloud prima di presumere che l’intera selezione sia arrivata.

## Risultato previsto

dosya crea una galleria nella cartella di esportazione risultante, Lightroom carica le foto elaborate e la finestra finale fornisce un link cliente che apre la galleria.

## Guide correlate

- [Configurare la pubblicazione Lightroom](/integrations/lightroom-configure-publish-service)
- [Riprendere un caricamento interrotto](/uploading/progress-and-states)
