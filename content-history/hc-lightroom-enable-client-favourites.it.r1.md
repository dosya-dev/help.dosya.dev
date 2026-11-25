---
{
  "articleId": "hc-lightroom-enable-client-favourites",
  "locale": "it",
  "revision": 1,
  "title": "Attivare i preferiti dei clienti in una galleria Lightroom",
  "summary": "Attiva i preferiti dei clienti in una galleria Lightroom, verifica i controlli per i visitatori e prepara le impostazioni del catalogo per importare le selezioni in seguito.",
  "category": "integrations",
  "articleSlug": "lightroom-enable-client-favourites",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "Lightroom attivare preferiti clienti",
    "opzioni galleria Lightroom",
    "assistenza dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "cc7011f50d61fea20bf0e4bcfc61924dd2ac1f41d34748d2d901a7c93be8150b"
}
---
I preferiti sono un’opzione a livello di galleria chiamata **Let clients pick favourites**. Attivarla cambia la pagina cliente; non importa automaticamente le scelte in Lightroom, né imposta indicatori Pick o etichette colore.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" alt="Schema Lightroom in quattro passaggi: apri Edit Gallery della raccolta e conferma il titolo. Salva l’impostazione dei preferiti e controlla eventuali rifiuti. Scegli indicatori Pick o colore facoltativi da applicare durante la sincronizzazione. Esegui Sync client selections e verifica la raccolta del singolo cliente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Apri Edit Gallery della raccolta desiderata e conferma il titolo” e termina con “Esegui Sync client selections e verifica la raccolta del singolo cliente”. <a class="workflow-map-full" href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. In Publish Services fai clic destro sulla raccolta dosya necessaria e scegli **Edit Gallery**. Controlla il titolo per non modificare per errore la galleria di un altro cliente.
2. Attiva **Let clients pick favourites**. Per una raccolta non pubblicata l’opzione attende la prima pubblicazione; per una galleria esistente il salvataggio avvia subito un aggiornamento.
3. Salva la finestra. Se il server rifiuta la modifica, Lightroom segnala `Gallery settings were not updated: <error>` e mantiene il comportamento online precedente.
4. Apri la galleria in un browser privato e identificati come cliente di prova. Contrassegna almeno una foto e lascia le scelte in corso o inviale per provare entrambi gli stati.
5. In Lightroom puoi modificare le opzioni **Client selections** del servizio: **Set the Pick flag** e **Set color label** controllano i contrassegni del catalogo durante la sincronizzazione.
6. Scegli la raccolta ed esegui **Library > Plug-in Extras > Sync client selections from dosya**. Verifica la ricevuta e la nuova raccolta del singolo cliente.

**Clienti esistenti.** Disattivare l’opzione rimuove l’interfaccia di selezione, ma non va considerato una pulizia del catalogo. Esegui una sincronizzazione riuscita mentre puoi ancora verificare lo stato desiderato e rimuovi manualmente eventuali indicatori Pick o colore locali non più voluti.

**Significato dell’invio.** Lightroom scrive `in progress` per un cliente che non ha inviato la selezione e `submitted` quando esiste `submitted_at`. Entrambi gli stati possono contribuire foto scelte alla raccolta del singolo cliente.

## Risultato previsto

La pagina cliente permette ai visitatori identificati di segnare foto come preferite e una successiva sincronizzazione Lightroom recupera le scelte di prova con cliente e stato di invio corretti.

## Guide correlate

- [Pubblicare una galleria Lightroom](/integrations/lightroom-publish-gallery)
- [Proteggere una condivisione con password](/sharing/password-link)
