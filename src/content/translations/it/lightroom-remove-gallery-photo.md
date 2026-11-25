---
{
  "articleId": "hc-lightroom-remove-gallery-photo",
  "locale": "it",
  "revision": 1,
  "title": "Rimuovere una foto da una galleria Lightroom",
  "summary": "Rimuovi una foto pubblicata, scegli se conservare il file o spostarlo nel cestino recuperabile e verifica che i clienti non vedano più quell’elemento nella galleria.",
  "category": "integrations",
  "articleSlug": "lightroom-remove-gallery-photo",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verifica locale del codice il 2026-10-14 rispetto a apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/tests/delete_sort_test.lua e apps/api/src/pages/api/galleries/[id]/items/remove.ts. Nessuna modifica a Lightroom o a gallerie in produzione. Controllo mirato il 2026-10-23: apps/web/src/components/files-sidebar.tsx usa common.label.deleted per il filtro dei file cloud recuperabili. Corretto solo il comando del proprietario citato da Trash a Deleted; comportamento generale del cestino e comandi inglesi del plugin Lightroom invariati. Nessuna modifica in produzione.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "rimuovere foto galleria Lightroom",
    "ciclo galleria Lightroom",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "5e8e8691c62324c69e90d43e9ea089c006d7941282d7e58b22ce54c8c707c2af"
}
---
Rimuovere una foto da una raccolta pubblicata la deregistra prima dalla galleria cliente. L’impostazione del servizio **When a photo is removed:** decide se il file dosya resta nella cartella della galleria o va nel cestino recuperabile; nessuna delle due scelte lo elimina definitivamente.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: aprire la raccolta pubblicata, rimuovere la foto, provare la galleria senza aver effettuato l’accesso e trovare il file conservato o nel cestino." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: apri la raccolta pubblicata, rimuovi la foto, prova la galleria senza aver effettuato l’accesso e trova il file conservato o nel cestino. <a class="workflow-map-full" href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri il modulo **Library** di Lightroom Classic e scegli la raccolta pubblicata in **Publish Services → dosya.dev**.
2. Apri le impostazioni del servizio e leggi **When a photo is removed:** prima di modificare la raccolta. **Hide it from the gallery (keep the file)** è predefinito; **Hide it and move the file to dosya trash** aggiunge una richiesta al cestino.
3. Scegli la foto pubblicata desiderata e rimuovila da questa raccolta. Lightroom mette la rimozione in attesa di pubblicazione.
4. Scegli **Publish** sulla raccolta. Se la rimozione dalla galleria fallisce con un errore diverso da “non trovato”, il plugin la mantiene in sospeso senza dichiarare successo.
5. Apri il link della galleria in un browser senza aver effettuato l’accesso e verifica che la foto sia assente. Quando il server la deregistra, rimuove anche le selezioni esistenti per quell’elemento.
6. Controlla **File** o **Eliminati** in dosya secondo l’impostazione salvata. Un errore nello spostamento al cestino può comunque lasciare la foto nascosta ai clienti e mostrare un avviso che il file è rimasto nella cartella della galleria.

La richiesta di rimozione dalla galleria accetta al massimo 1.000 ID di file alla volta. Il plugin conferma ogni rimozione Lightroom riuscita prima di tentare l’eventuale spostamento nel cestino, evitando che un errore del cestino registri di nuovo la foto alla pubblicazione successiva.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Riferimento per “Rimuovere una foto da una galleria Lightroom”: scheda dell’integrazione Lightroom Classic con illustrazione del diaframma." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Rimuovere una foto da una galleria Lightroom”: scheda dell’integrazione Lightroom Classic con illustrazione del diaframma. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La foto scelta scompare dalla galleria pubblica. Con l’opzione predefinita, il file dosya resta attivo nella cartella della galleria; con quella del cestino entra nel cestino recuperabile, salvo un errore di spostamento segnalato dal plugin. Questa procedura non elimina nulla definitivamente.

Se il plugin segnala **photos were removed from the gallery but their files could not be moved to the dosya trash**, non pubblicare ripetutamente. Verifica la rimozione dal punto di vista del cliente, poi risolvi l’errore indicato di permessi, blocco, spazio o connessione prima di spostare il file separatamente.

## Guide correlate

- [Pubblicare una galleria](/integrations/lightroom-publish-gallery)
- [Modificare le opzioni della galleria](/integrations/lightroom-edit-gallery-options)
