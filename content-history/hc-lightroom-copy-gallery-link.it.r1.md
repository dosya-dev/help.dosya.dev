---
{
  "articleId": "hc-lightroom-copy-gallery-link",
  "locale": "it",
  "revision": 1,
  "title": "Copiare e condividere un link alla galleria Lightroom",
  "summary": "Copia l’URL remoto di una raccolta pubblicata, gestisci il ripiego degli appunti di Lightroom e verifica la galleria cliente esatta prima di condividerla.",
  "category": "integrations",
  "articleSlug": "lightroom-copy-gallery-link",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/Info.lua il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom copiare link galleria",
    "selezioni clienti Lightroom",
    "assistenza dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "344ae3d92359902a001755c6014716f6906350c9feef9d76f9a4ea7e84d5ef17"
}
---
**Copy gallery link** legge l’URL remoto già salvato nella raccolta dosya pubblicata attiva. Non crea un link. La raccolta deve aver completato la prima pubblicazione e quella corretta deve essere selezionata nel pannello Publish Services.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" alt="Schema Lightroom in quattro passaggi: scegli una raccolta dosya pubblicata, non una raccolta normale. Leggi Gallery link copied e verifica l’URL HTTPS nella ricevuta. Prova l’URL in un browser privato e verifica la galleria desiderata. Invia l’indirizzo verificato e sostituiscilo dopo un eventuale avviso di ricollegamento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Scegli una raccolta dosya pubblicata, non una raccolta normale” e termina con “Invia l’indirizzo verificato e sostituiscilo dopo un eventuale avviso di ricollegamento”. <a class="workflow-map-full" href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. In Publish Services, fai clic sulla raccolta dosya pubblicata esatta che vuoi condividere. Non sono accettate una raccolta normale o una raccolta pubblicata di un altro plugin.
2. Scegli **Library > Plug-in Extras > Copy gallery link**. Se la raccolta non ha un URL remoto, Lightroom indica `Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.`
3. Su macOS o Windows attendi **Gallery link copied** e l’URL. Il comando copia tramite gli appunti della piattaforma solo URL HTTPS chiaramente sicuri.
4. Se la copia negli appunti non è disponibile o non riesce, Lightroom apre **Gallery link** con un campo URL selezionabile; scegli e copia il campo manualmente.
5. Incolla l’URL in un browser privato prima di inviarlo. Conferma che titolo, copertina, foto, richiesta di password, scadenza, preferiti e comportamento dei download siano quelli del cliente desiderato.
6. Invia l’URL verificato tramite il canale scelto. Se una pubblicazione successiva indica che il vecchio link è stato revocato o è scaduto e mostra un nuovo URL, sostituiscilo nel messaggio o modello salvato.

**L’accesso resta soggetto ai controlli.** La copia non aggira password, regole dei destinatari, modalità di sola visualizzazione o scadenza. Il destinatario riceve lo stesso percorso pubblico della galleria usato da **Open dosya gallery**.

**Dettagli sugli appunti.** Dopo aver verificato l’URL il plugin usa `pbcopy` su macOS e `clip` su Windows. Negli altri ambienti mostra il campo selezionabile anziché un falso avviso di successo.

## Risultato previsto

L’URL HTTPS copiato o scelto manualmente apre la galleria attiva selezionata con le sue impostazioni di accesso correnti e il messaggio condiviso contiene lo stesso indirizzo verificato.

## Guide correlate

- [Attivare i preferiti dei clienti](/integrations/lightroom-enable-client-favourites)
- [Pubblicare una galleria Lightroom](/integrations/lightroom-publish-gallery)
