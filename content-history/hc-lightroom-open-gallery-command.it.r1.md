---
{
  "articleId": "hc-lightroom-open-gallery-command",
  "locale": "it",
  "revision": 1,
  "title": "Aprire una galleria dosya da Lightroom",
  "summary": "Scegli la raccolta pubblicata corretta, esegui il comando Open dosya gallery di Lightroom e individua la causa di un URL mancante senza modificare la galleria.",
  "category": "integrations",
  "articleSlug": "lightroom-open-gallery-command",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato il 2026-10-14; il comando non è stato eseguito su una galleria in produzione. Affermazioni confrontate con apps/lightroom/dosya.lrdevplugin/Info.lua; apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua; apps/lightroom/dosya.lrdevplugin/DosyaMenuOpenGallery.lua; apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua; apps/lightroom/dosya.lrdevplugin/DosyaHttp.lua; e apps/lightroom/README.md. Le immagini del flusso e della panoramica sono risorse esplicative.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "Lightroom comando aprire galleria",
    "ciclo galleria Lightroom",
    "aprire galleria dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "bcfa44098563ba93d8f68e3932b103ca425834ab3556c91876c464916f5cb665"
}
---
Apri l'URL pubblico della galleria salvato in una raccolta dosya pubblicata senza copiarlo e incollarlo. Il comando avvia il browser di sistema e non modifica galleria, file o catalogo.

<figure class="help-screenshot"><a href="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp"><img src="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp" alt="Percorso in Lightroom Classic da una raccolta dosya pubblicata e selezionata alla galleria nel browser tramite Plug-in Extras." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Scegli la raccolta pubblicata stessa, poi richiama **Open dosya gallery** affinché Lightroom usi l'URL remoto salvato nella raccolta. <a href="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Usa Lightroom Classic 10 o successivo con il plugin `dosya.dev` installato. Il plugin attuale dichiara SDK 14 e versione 0.1.0.
- La raccolta deve appartenere al servizio di pubblicazione **dosya.dev** ed essere stata pubblicata almeno una volta. Una raccolta ordinaria, di un altro servizio o dosya non pubblicata non ha un URL di galleria utilizzabile.
- Aprire il link salvato non richiede che la chiave API Lightroom sia valida in quel momento. L'accesso nel browser segue comunque password, scadenza e stato di revoca correnti della galleria.

Il repository verifica la logica di selezione e URL del comando con test Lua, ma non registra un test completato all'interno di Lightroom. Provalo su una raccolta pubblicata non critica prima di inserirlo in una lista di controllo delle consegne.

## Passaggi

1. Nel modulo **Library** di Lightroom Classic, trova **Publish Services → dosya.dev**.
2. Scegli esattamente la raccolta pubblicata di cui vuoi la galleria. Scegliere solo una foto o un set di raccolte superiore non soddisfa il controllo del plugin.
3. Scegli **Library → Plug-in Extras → Open dosya gallery**.
4. Considera **Open dosya gallery** riuscito solo quando il browser predefinito carica l'URL remoto salvato sulla raccolta.
5. Confronta titolo e foto visibili della galleria con la raccolta Lightroom scelta prima di condividere l'URL del browser.

Puoi anche fare clic destro su una raccolta dosya pubblicata e usare **Open gallery in browser**. Per una singola foto pubblicata, Lightroom offre **Show in dosya gallery**; entrambi i percorsi usano l'URL fornito da Lightroom per l'elemento pubblicato.

<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Panoramica dell'integrazione Lightroom Classic che rappresenta il servizio di pubblicazione dosya usato dal comando di apertura della galleria." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il comando appartiene all'integrazione di pubblicazione Lightroom Classic ed è disponibile dai menu Lightroom, non dalla navigazione dell'app web dosya. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Lightroom passa al sistema operativo l'URL remoto esistente della raccolta scelta e il browser predefinito apre quella galleria. Non serve una richiesta API per ottenere un nuovo link e il comando non pubblica foto in attesa.

## Quando la galleria non si apre

- Il plugin mostra **Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.** Scegli la riga della raccolta e completa il primo **Publish**.
- Se non appare una finestra del browser, prova un altro normale link web da Lightroom o dal sistema operativo; il comando delega l'apertura all'API del browser di Lightroom.
- Se la pagina indica che il link non è disponibile, torna alle impostazioni della raccolta. Un link della galleria revocato o scaduto deve essere ripubblicato o ricollegato prima che l'URL salvato funzioni di nuovo.
- Se ci sono modifiche non pubblicate in attesa, aprire il link mostra la galleria attualmente attiva. Fai clic su **Publish** separatamente per caricare quelle modifiche.

## Guide correlate

- [Pubblicare una galleria](/integrations/lightroom-publish-gallery)
- [Modificare le opzioni della galleria](/integrations/lightroom-edit-gallery-options)
