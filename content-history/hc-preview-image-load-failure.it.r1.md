---
{
  "articleId": "hc-preview-image-load-failure",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere il mancato caricamento di un’anteprima immagine",
  "summary": "Diagnostica il mancato caricamento dell’anteprima immagine sul web, dalla miniatura all’originale o alla decodifica HEIC, poi conserva e prova l’originale scaricato senza modificarlo.",
  "category": "files",
  "articleSlug": "preview-image-load-failure",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice esaminato localmente il 2026-10-14 rispetto a apps/web/src/components/file-preview-image.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/thumb.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "errore caricamento anteprima immagine",
    "dettagli problemi anteprima file",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "eb96dda868c2907bf50946c0e03fe4384b0e419c695eb97cd96e790957029c93"
}
---
Il visualizzatore di immagini sul web tenta più percorsi prima di interrompersi. Per le immagini normali richiede una miniatura dal server e poi l’originale grezzo; per HEIC richiede prima una miniatura WebP e può ricorrere alla decodifica nel browser.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" alt="Procedura di recupero dell’anteprima immagine: verifica file e versione, riapri una volta l’immagine, prova l’originale scaricato in un’app affidabile e segnala i dettagli esatti dell’errore." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Per recuperare l’anteprima immagine, verifica file e versione, riapri una volta l’immagine, prova l’originale scaricato in un’app affidabile e segnala i dettagli esatti dell’errore. <a class="workflow-map-full" href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

Se tutti i percorsi falliscono, il visualizzatore sostituisce l’immagine con l’icona del tipo di file; non mostra un pulsante Retry dedicato né un errore dettagliato. Riaprire un file o una versione diversi azzera lo stato di errore dell’anteprima.

## Passaggi

1. Nell’anteprima immagine verifica nome del file, versione selezionata e dimensione mostrata nei dettagli del visualizzatore.
2. Lascia terminare la sequenza di tentativi alternativi: una conversione HEIC o un originale grande può richiedere più tempo di una normale miniatura.
3. Dopo aver verificato che rete e sessione siano attive, chiudi e riapri una volta la stessa versione dell’immagine.
4. Se l’icona del file sostituisce di nuovo l’immagine, scegli l’azione **Scarica** nell’intestazione per conservare i byte originali.
5. Apri il file scaricato in un’applicazione per immagini affidabile e verifica che si decodifichi alla risoluzione completa.
6. Segnala nome, versione, formato e dimensione dell’immagine e se l’originale scaricato si apre; non sovrascrivere l’originale durante la diagnosi.

Se il download funziona ma l’anteprima no, il problema riguarda la miniatura o la decodifica nel browser. Se anche il download fallisce o il file non si decodifica, la causa può essere accesso, byte incompleti, estensione fuorviante o originale danneggiato. Il limite di memoria del Worker di 128 MB può portare le immagini HEIC molto grandi a usare la decodifica nel browser; è un ripiego previsto, non una perdita di dati.

## Risultato previsto

L’anteprima viene visualizzata tramite miniatura, originale grezzo o percorso HEIC, oppure l’originale viene scaricato senza modifiche e il problema viene isolato con dettagli sufficienti su versione e formato per l’indagine.

## Guide correlate

- [Visualizzare l’anteprima dei file](/files/preview-files)
- [Gestire le anteprime non supportate](/files/preview-unsupported-download)
