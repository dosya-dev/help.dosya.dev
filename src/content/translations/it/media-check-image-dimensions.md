---
{
  "articleId": "hc-media-check-image-dimensions",
  "locale": "it",
  "revision": 1,
  "title": "Verificare le dimensioni di un’immagine in dosya",
  "summary": "Leggi le dimensioni nel visualizzatore mobile, distingui quelle decodificate dai metadati del server e non scambiare una versione derivata HEIC per i pixel originali.",
  "category": "files",
  "articleSlug": "media-check-image-dimensions",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/viewerModel.ts e apps/mobile/src/viewer/imageSource.ts. Il comportamento in produzione non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "verificare dimensioni immagine",
    "controllo metadati contenuti multimediali",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "85954e39fac94848b819dddf4366e835e330475a5e1e826e74dba6de06b46938"
}
---
Il visualizzatore mobile di dosya ricava le dimensioni dal decodificatore nativo dopo il caricamento dell’immagine. L’API dei file non salva né restituisce larghezza e altezza per questa visualizzazione.

<figure class="help-screenshot"><a href="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp"><img src="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi in tema scuro: Files, anteprima immagine, dimensioni visualizzate e verifica dopo aggiornamento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>L’immagine del flusso indica di aprire un file multimediale, confrontare anteprima e dettagli, verificare le dimensioni mostrate e riaprire la vista. <a href="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Scegli un file di prova affidabile**

Usa un JPEG o PNG quando devi verificare le dimensioni originali in pixel. Il visualizzatore mobile può mostrare una miniatura generata per contenuti HEIC, quindi larghezza e altezza riportate possono descrivere la versione derivata decodificata anziché l’originale intatto. Confronta con il file di origine prima di usare il valore per stampa, design o analisi forense.

## Passaggi

1. Apri **File** nell’app mobile dosya e scegli l’immagine desiderata. Verifica prima nome e cartella per non confondere una versione derivata con nome simile con l’originale.
2. Attendi che l’immagine finisca di caricarsi. Il visualizzatore usa una disposizione che la contiene interamente, senza ritagliarla per riempire lo schermo.
3. Leggi la riga dei metadati sotto il nome. Quando il decodificatore riporta una dimensione naturale, dosya aggiunge un valore come **4032 x 3024** accanto a dimensione, tipo e data di creazione.
4. Se utile, ruota il dispositivo o ingrandisci l’anteprima, ma non interpretare la dimensione mostrata sullo schermo come un nuovo numero di pixel. Queste operazioni non modificano il file.
5. Per una misura critica, scarica l’originale tramite un client consentito e confronta le sue dimensioni con il risultato del visualizzatore.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Anteprima nel browser di Campaign overview.png con il pannello Details aperto." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot mostra la comune anteprima e il pannello Details; per questa operazione le dimensioni decodificate si leggono nel visualizzatore mobile dosya. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Se non compaiono dimensioni**

L’etichetta delle dimensioni è dinamica e non compare finché il caricatore nativo dell’immagine non fornisce entrambi i valori diversi da zero. Un problema di rete, decodifica, accesso o formato non supportato può quindi lasciare solo i metadati forniti dal server. Riconnettiti e riprova, verifica che il file non sia nascosto o bloccato per il membro e prova un JPEG o PNG noto.

Il visualizzatore nel browser illustrato mostra l’anteprima comune e il pannello **Dettagli**, che contiene informazioni su identità e spazio di archiviazione, non le dimensioni decodificate. Usa la riga dei metadati del visualizzatore mobile.

## Risultato previsto

Dopo la decodifica di un’immagine supportata, il visualizzatore mobile mostra larghezza e altezza in pixel. Visualizzare, ruotare o ingrandire l’immagine non cambia i byte archiviati né la versione.

## Guide correlate

- [Anteprima dei file](/files/preview-files)
- [Dettagli del file](/files/file-details)
