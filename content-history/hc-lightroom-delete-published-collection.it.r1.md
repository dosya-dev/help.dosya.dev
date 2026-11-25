---
{
  "articleId": "hc-lightroom-delete-published-collection",
  "locale": "it",
  "revision": 1,
  "title": "Capire cosa accade eliminando una raccolta pubblicata in Lightroom",
  "summary": "Elimina una raccolta pubblicata in Lightroom tenendo traccia di ciò che resta online; se necessario, revoca o rimuovi separatamente le risorse dosya.",
  "category": "integrations",
  "articleSlug": "lightroom-delete-published-collection",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/README.md, apps/web/src/pages/shared.tsx e apps/api/src/pages/api/shares/[id]/revoke.ts il 2026-10-14. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "lightroom eliminare raccolta pubblicata",
    "ciclo di vita galleria Lightroom",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "96485e37cac7e9f6b8f6ad472e2c313c089afa9207d70a14e39e7231f3458bc4"
}
---
Eliminare una raccolta pubblicata rimuove solo il collegamento di pubblicazione locale di Lightroom. Il plugin mantiene intenzionalmente online la galleria dosya, la cartella, i file e il link di condivisione, affinché un errore nel catalogo non distrugga la consegna al cliente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi per eliminare una raccolta pubblicata in Lightroom: annota il link della galleria, verifica che resti online, revoca il link salvato dalla sezione dei link condivisi e, se serve, rimuovi separatamente i file conservati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema distingue l’eliminazione della raccolta Lightroom dalla revoca del link salvato in <strong>Shared → By me</strong> e dall’eliminazione dei file conservati nel cloud. <a class="workflow-map-full" href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Prima di eliminare la raccolta, sceglila e usa **Library → Plug-in Extras → Copy gallery link**. Annota l’URL, il nome della raccolta e la cartella dosya per identificare le risorse conservate.
2. Verifica se vuoi solo rimuovere la raccolta di Lightroom. Questa azione non revoca l’accesso ai destinatari e non libera spazio nel cloud.
3. Elimina la raccolta pubblicata in Lightroom. Leggi **The dosya gallery stays online**, che indica che galleria, foto e link restano invariati.
4. Apri l’URL salvato in una finestra privata del browser. È normale che sia ancora disponibile, nel rispetto di eventuali password, scadenza o controlli sui destinatari già impostati.
5. Se devi interrompere l’accesso, apri **Condiviso → Da me** in dosya, individua l’URL o il nome della galleria salvata, scegli **Revoca** e conferma la revoca irreversibile del link. La pagina dell’integrazione Lightroom riporta solo lo stato della galleria e non offre questo comando.
6. Se devi anche recuperare spazio, controlla i file conservati in dosya ed eliminali o spostali separatamente nel cestino. La sola revoca del link lascia i byte della cartella nello spazio di archiviazione cloud.

**Conseguenza irreversibile.** L’eliminazione in Lightroom interrompe il collegamento alla raccolta remota salvato nel catalogo. Ricreare una raccolta con un nome simile produce un nuovo oggetto locale: non presumere che adotti la vecchia galleria.

**La rimozione di una foto è diversa.** Rimuovere una foto da una raccolta pubblicata attiva la nasconde dalla galleria. L’impostazione del servizio decide se il file cloud resta o viene spostato nel cestino di dosya, da cui è recuperabile; il plugin non lo elimina mai definitivamente.

## Risultato previsto

La raccolta Lightroom non c’è più, mentre l’URL dosya annotato e i file restano disponibili finché non revochi esplicitamente il link o rimuovi i contenuti cloud in dosya.

## Guide correlate

- [Pubblicare una galleria](/integrations/lightroom-publish-gallery)
- [Modificare le opzioni della galleria](/integrations/lightroom-edit-gallery-options)
