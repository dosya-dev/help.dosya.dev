---
{
  "articleId": "hc-lightroom-edit-gallery-options",
  "locale": "it",
  "revision": 1,
  "title": "Modificare le opzioni di una galleria cliente Lightroom",
  "summary": "Modifica titolo, preferiti, download, scadenza, metadati o password di una galleria Lightroom esistente e verifica il link attivo subito dopo il salvataggio.",
  "category": "integrations",
  "articleSlug": "lightroom-edit-gallery-options",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/update.ts il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "Lightroom modificare opzioni galleria",
    "opzioni galleria Lightroom",
    "assistenza dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "bac00c1d022e38f5b69e87c5da23e24df477094af037a327332a2e30aff5ff90"
}
---
**Edit Gallery** può aggiornare una galleria pubblicata senza ripubblicare le foto. Salvare una raccolta esistente richiama subito l’aggiornamento della galleria; le impostazioni di una raccolta non pubblicata vengono applicate alla prima pubblicazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" alt="Schema Lightroom in quattro passaggi: apri Edit Gallery della raccolta e verifica il link attivo. Scegli download completi o sola visualizzazione e se rimuovere i metadati. Imposta o rimuovi la password usando almeno otto caratteri senza spazi esterni. Salva e prova il link cliente, leggendo eventuali errori di aggiornamento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Apri Edit Gallery della raccolta desiderata e verifica il link attivo” e termina con “Salva e prova il link cliente, leggendo eventuali errori di aggiornamento delle impostazioni”. <a class="workflow-map-full" href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. In Publish Services, fai clic destro sulla raccolta dosya desiderata e scegli **Edit Gallery**. Conferma che abbia già il link cliente che vuoi modificare.
2. Modifica **Gallery title** o cambia **Let clients pick favourites**. Un titolo vuoto segue il nome della raccolta Lightroom; attivare i preferiti rende disponibile il flusso di selezione del cliente.
3. Scegli **Clients can download full size** o **Solo lettura, senza download** e decidi se attivare **Remove photo metadata from downloads**.
4. Inserisci in **Link expires after** un numero intero da 0 a 365: 0 richiede nessuna scadenza. Un limite di scadenza dello spazio di lavoro o del piano può abbreviare la richiesta.
5. Usa **Set password...** per una password di almeno otto caratteri senza spazi iniziali e finali, oppure **Rimuovi password**. Conferma entrambi i campi password prima di salvare.
6. Salva la finestra e apri il link cliente in privato. Se Lightroom segnala `Gallery settings were not updated: ...`, la pubblicazione delle foto può continuare, ma non tutte le modifiche alle opzioni sono arrivate a dosya.

**Continuità del link.** Le normali modifiche alle opzioni aggiornano il record di condivisione esistente invece di generare un URL sostitutivo. Se quel record è stato revocato o è scaduto, la pubblicazione successiva può ricollegare la galleria e segnalare il nuovo URL creato.

**Prevalgono le regole dello spazio di lavoro.** Uno spazio di lavoro può richiedere password o limitare la scadenza. Lightroom segnala quando dosya sostituisce la data con una precedente; una modifica rifiutata è un avviso, non motivo per presumere che la precedente regola di accesso sia cambiata.

## Risultato previsto

Per un aggiornamento ordinario la galleria attiva mantiene l’URL e mostra il comportamento salvato per titolo, selezioni, download, metadati, scadenza e password consentito dalle regole dello spazio di lavoro.

## Guide correlate

- [Pubblicare una galleria Lightroom](/integrations/lightroom-publish-gallery)
- [Proteggere una condivisione con password](/sharing/password-link)
