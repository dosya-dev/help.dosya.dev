---
{
  "articleId": "hc-lightroom-archive-xmp-sidecars",
  "locale": "it",
  "revision": 1,
  "title": "Archiviare i file XMP associati agli originali Lightroom",
  "summary": "Archivia i byte originali delle foto con i file XMP associati aggiornati, comprendi i controlli di esclusione e verifica l’intero albero di cartelle Lightroom riprodotto in dosya.",
  "category": "integrations",
  "articleSlug": "lightroom-archive-xmp-sidecars",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice esaminato localmente il 2026-10-14 rispetto a apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua, apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua, apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua. Il comportamento in produzione per “Archiviare i file XMP associati agli originali Lightroom” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom archiviare file XMP associati",
    "esportazione e archivio Lightroom",
    "assistenza dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "151bd87f51595f634878b3c85d7a13679282d1545f2363f074e0b7bb06881e5d"
}
---
Il servizio di esportazione **dosya Archive (originals)** salta l’elaborazione e legge il percorso sorgente di ogni originale principale. Con **Include XMP sidecar files** attivo, carica anche un file `.xmp` adiacente quando esiste effettivamente; le copie virtuali vengono saltate perché condividono un originale principale.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" alt="Schema Lightroom in quattro passaggi: scegli dosya Archive originals e conferma lo spazio di lavoro desiderato. Imposta Folder in dosya e lascia selezionato Include XMP sidecar files. Scegli le regole di esclusione, richiedendo contenuto identico per i file XMP esistenti. Verifica ogni originale e file XMP aggiornato nella cartella dosya riprodotta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Scegli dosya Archive originals e conferma lo spazio di lavoro desiderato” e termina con “Verifica ogni originale e file XMP aggiornato nella cartella dosya riprodotta”. <a class="workflow-map-full" href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Nella finestra Export di Lightroom Classic scegli **dosya Archive (originals)** e verifica che la connessione punti allo spazio di lavoro desiderato.
2. Imposta **Folder in dosya** — predefinito **Lightroom Originals** — e lascia selezionato **Include XMP sidecar files**.
3. Scegli l’impostazione per saltare i file esistenti; per gli originali si usano nome e dimensione, mentre i file XMP associati richiedono un hash del contenuto identico.
4. Quando aggiorni un `.xmp` esistente, confrontalo prima e rinomina o rimuovi il vecchio file associato in dosya; l’archivio mantiene il nome originale e non può sovrascriverlo.
5. Leggi il riepilogo finale **dosya archive** per i conteggi di archiviati, già presenti, non riusciti, copie virtuali e non tentati, oltre agli errori raggruppati.
6. Apri la cartella dosya riprodotta e verifica ogni originale pertinente e `.xmp` aggiornato, incluso ogni file associato aggiornato di cui hai prima liberato il vecchio nome.

I file locali non vengono mai spostati o eliminati. I file associati mancanti semplicemente non comportano un secondo caricamento. I nomi originali sono conservati; un file associato modificato con nome occupato non viene saltato come identico, quindi fallisce con un messaggio che spiega che non è stata creata una copia rinominata. Dopo tre errori di rete consecutivi, le foto restanti sono indicate come non tentate e possono essere esportate di nuovo.

## Risultato previsto

Ogni originale principale non virtuale riuscito ha la propria copia identica byte per byte nel percorso riprodotto e ogni file associato assente, identico o con nome liberato è conteggiato. Il riepilogo termina con **Your local files were not changed.**

## Guide correlate

- [Configurare la pubblicazione Lightroom](/integrations/lightroom-configure-publish-service)
- [Riprendere un caricamento interrotto](/uploading/progress-and-states)
