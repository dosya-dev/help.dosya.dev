---
{
  "articleId": "hc-media-compare-preview-details",
  "locale": "it",
  "revision": 1,
  "title": "Confrontare i metadati dell’anteprima con i dettagli del file",
  "summary": "Confronta anteprima e dettagli tramite nome, dimensione, tipo e versione. Le dimensioni decodificate e la durata sono dati del solo visualizzatore.",
  "category": "files",
  "articleSlug": "media-compare-preview-details",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/stages/VideoStage.tsx e apps/web/src/components/file-detail-panel.tsx. Il comportamento in produzione non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "confrontare metadati anteprima dettagli",
    "controllo metadati contenuti multimediali",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "da0945897711937d5402d855537db6d0bea402ada425988332ff45080909ec95"
}
---
I metadati dell’anteprima e **Dettagli file** rispondono a domande diverse. Confronta prima i campi di identità comuni, poi considera dimensioni e durata come valori decodificati dal visualizzatore attivo.

<figure class="help-screenshot"><a href="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp"><img src="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi in tema scuro: Files, confronto dei metadati dell’anteprima, verifica dei dettagli del file e aggiornamento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schede mostrano come aprire un file multimediale, confrontare nome, identificativo, dimensione, tipo, data e ora, controllare entrambe le viste e riaprire il risultato. <a href="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Cosa mostra ogni vista**

Il record del file fornisce nome, dimensione in byte, tipo, date e ore e informazioni sulla versione. La vista mobile delle immagini può aggiungere le dimensioni naturali dopo la decodifica. Quella dei video può aggiungere la durata dopo il caricamento dello stato di riproduzione. Questi valori multimediali non sono campi generali restituiti dall’API dei file e il pannello Details del browser non ne garantisce la presenza.

## Passaggi

1. In **File**, scegli l’elemento esatto e annota nome, cartella e versione corrente prima di aprirlo.
2. Apri l’anteprima. Confronta nome, tipo leggibile, dimensione e data di creazione con la voce nell’elenco. Attendi il caricamento del contenuto multimediale prima di valutare una dimensione o durata mancante.
3. Apri **Dettagli file** nel client disponibile. Confronta identità del file, dimensione archiviata, date e ore e informazioni sulla versione con l’elemento in anteprima.
4. Considera la dimensione dell’immagine o la durata del video come risultato del decodificatore. Può mancare se formato, rete o decodificatore della piattaforma non riescono a fornirla; la sola assenza non prova che il record del file sia danneggiato.
5. Se i campi comuni non coincidono, aggiorna l’elenco e riapri la versione corrente. Una vista non aggiornata dopo rinomina, sostituzione o cambio di versione può mostrare metadati vecchi.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.png aperto nell’anteprima del browser con il pannello Details a destra." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot mostra l’anteprima nel browser e la disposizione di Details usate per confrontare identità del file e metadati di archiviazione. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Risolvere le discrepanze comuni**

La dimensione è il numero di byte archiviati, non le dimensioni di un’immagine o la durata di un video. Anche le date di creazione e modifica rispondono a domande diverse. Per immagini HEIC, il visualizzatore mobile può decodificare una derivata generata: le dimensioni mostrate non provano la griglia di pixel originale.

L’anteprima non riscrive il file. Se è aperta la versione sbagliata, torna al record e scegli deliberatamente quella desiderata invece di caricare un duplicato solo per forzare un aggiornamento.

## Risultato previsto

Anteprima e dettagli identificano lo stesso file e la versione corrente tramite i campi comuni. Dimensioni o durata compaiono solo quando il visualizzatore pertinente le decodifica.

## Guide correlate

- [Anteprima dei file](/files/preview-files)
- [Dettagli del file](/files/file-details)
