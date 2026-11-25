---
{
  "articleId": "hc-lightroom-selected-by-field",
  "locale": "it",
  "revision": 1,
  "title": "Scoprire chi ha selezionato una foto in Lightroom",
  "summary": "Sincronizza le selezioni della galleria, filtra per Selected by (dosya), leggi i nomi dei clienti e lo stato di invio e verifica che le scelte rimosse scompaiano alla nuova sincronizzazione.",
  "category": "integrations",
  "articleSlug": "lightroom-selected-by-field",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verifica locale del codice il 2026-10-14 rispetto a apps/lightroom/dosya.lrdevplugin/DosyaMetadata.lua, apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua e apps/lightroom/tests/selections_test.lua. Il filtro Library di Lightroom non è stato provato in un catalogo di produzione. Controllo mirato il 2026-10-23: apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua aggrega nomi e stato di invio dei clienti che selezionano ancora la foto e ne cancella i metadati solo quando non ne resta nessuno. Corretto solo il passaggio di verifica della deselezione; nessun catalogo o galleria in produzione modificati.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "campo selezionato da Lightroom",
    "selezioni clienti Lightroom",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "871ee4f863d3f2042a5cbe15b96a67bc526cc0d1ae61f82d082a45ed766734c5"
}
---
**Selected by (dosya)** è un metadato di sola lettura del plugin scritto da **Sync client selections from dosya**. È ricercabile e consultabile nella libreria Lightroom e può contenere più nomi di clienti ordinati e separati da virgole.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: sincronizza una scelta nota, filtra Selected by (dosya), leggi stato aggregato e raccolta del cliente e verifica la rimozione della selezione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: sincronizza una scelta nota, filtra Selected by (dosya), leggi stato aggregato e raccolta del cliente e verifica la rimozione della selezione. <a class="workflow-map-full" href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Pubblica la raccolta con i preferiti attivi, lascia che il cliente scelga le foto, poi scegli **Library → Plug-in Extras → Sync client selections from dosya**.
2. Attendi **Client selections synced** e verifica che il riepilogo includa i conteggi della galleria e dei clienti previsti.
3. Nel modulo **Library** di Lightroom Classic, mostra i metadati del plugin e scegli **Selected by (dosya)** nel filtro Metadata o nell’elenco dei campi ricercabili.
4. Scegli un valore cliente. Una foto scelta da Anna e Ben è salvata come `Anna, Ben`; usa il nome esatto visualizzato per restringere il risultato.
5. Esamina **Selection status (dosya)** come valore aggregato per foto: `submitted` significa che almeno un cliente che la seleziona ha inviato la scelta, mentre `in progress` significa che nessuno lo ha fatto. Non attribuire `submitted` a tutti i nomi mostrati; usa la presenza nelle singole raccolte **dosya client selections → _gallery_ - _client_** per identificare chi ha scelto la foto, poi verifica il suo valore **dosya gallery**.
6. Dopo che un cliente deseleziona una foto, sincronizza di nuovo e verifica che esca dalla sua raccolta. Nomi e stato aggregati riflettono gli altri clienti che la selezionano; si cancellano solo quando non ne rimane nessuno.

Il plugin associa gli ID dei file remoti alle foto pubblicate e, in alternativa, usa l’UUID della foto Lightroom salvato come `source_ref`. I nomi dei clienti identificano ciò che il visitatore ha inserito, non identità autenticate di account dosya. Le raccolte per cliente conservano le singole appartenenze anche se **Selection status (dosya)** riunisce tutti i clienti selezionanti in un unico valore aggregato.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Riferimento per “Scoprire chi ha selezionato una foto in Lightroom”: scheda dell’integrazione Lightroom Classic con illustrazione del diaframma." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Scoprire chi ha selezionato una foto in Lightroom”: scheda dell’integrazione Lightroom Classic con illustrazione del diaframma. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il filtro Library restituisce le foto attualmente scelte dal cliente indicato, le raccolte per cliente identificano ogni selezionatore, lo stato per foto segue la regola dell’invio da parte di almeno uno e una sincronizzazione successiva rimuove i metadati delle selezioni non più esistenti.

Se il campo è vuoto dopo una sincronizzazione riuscita, verifica che la foto scelta appartenga alla raccolta pubblicata sincronizzata. Un errore di lettura della galleria appare nel riepilogo; **Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.** significa che nulla è stato modificato.

## Guide correlate

- [Attivare i preferiti dei clienti](/integrations/lightroom-enable-client-favourites)
- [Pubblicare una galleria Lightroom](/integrations/lightroom-publish-gallery)
