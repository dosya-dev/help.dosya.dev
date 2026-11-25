---
{
  "articleId": "hc-desktop-unsupported-media",
  "locale": "it",
  "revision": 1,
  "title": "Gestire i contenuti multimediali non supportati nell’app desktop",
  "summary": "Se l’anteprima desktop non mostra un file multimediale, scaricalo, apri la copia salvata in un’app compatibile e verifica che l’oggetto cloud resti invariato.",
  "category": "desktop",
  "articleSlug": "desktop-unsupported-media",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-15 rispetto a apps/desktop/src/renderer/components/files/FileViewer.tsx, apps/desktop/src/renderer/components/files/OfficePreview.tsx e apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx; i download multimediali in produzione non sono stati ripetuti.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "multimedia non supportato desktop",
    "riproduzione multimediale desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 6,
  "sourceHash": "4cb1bc7daa4c61cc3881f8c0c65e5f860f90a0913c6fcf70263980930638be8c"
}
---
Un’anteprima incorporata può non riuscire anche se il file archiviato è integro. Scarica l’oggetto tramite dosya, poi apri la copia salvata in un’applicazione che supporti il codec o il formato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: leggere il messaggio del visualizzatore, scegliere Download, salvare il file, poi aprirlo e verificarlo esternamente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Considera l’anteprima non supportata un limite di visualizzazione e usa il file scaricato come copia di verifica. <a class="workflow-map-full" href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Verifica nome, estensione, dimensione e spazio di lavoro del file scelto. Il tuo ruolo deve includere `download_files`; senza questo permesso l’azione di recupero non è disponibile anche se puoi vedere i metadati del file.

Il visualizzatore può mostrare **Impossibile visualizzare l’anteprima di questo tipo di file. Scaricalo.** Anche la conversione Office e la decodifica video e audio hanno messaggi alternativi specifici. I file di testo oltre 2 MiB non vengono mostrati nell’anteprima incorporata e l’evidenziazione della sintassi è limitata a 300 × 1024 unità di codice UTF-16.

## Procedura

1. Apri il file multimediale nel visualizzatore desktop e annota il messaggio esatto di anteprima o decodifica, senza presumere che i byte archiviati siano danneggiati.
2. Confronta estensione e dimensione del file non supportato con la fonte o la conferma prevista del caricamento su dosya.
3. Scegli **Scarica** nel visualizzatore desktop e una destinazione locale attendibile nella finestra di salvataggio.
4. Attendi la notifica **Scaricato**, annota il percorso mostrato e usa **Mostra nella cartella** se necessario.
5. Apri la copia salvata con un’applicazione locale compatibile e prova il contenuto multimediale, il documento o il testo.
6. Torna a dosya e verifica che percorso e metadati originali nel cloud siano invariati dopo il download.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Riferimento per i contenuti non supportati: pagina panoramica dell’app desktop dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per i contenuti non supportati: pagina panoramica dell’app desktop dosya. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Un download riuscito non è distruttivo: crea una copia locale e non modifica l’oggetto cloud. L’app desktop non offre un’azione **Open with** per questa alternativa; l’apertura esterna avviene dopo il salvataggio.

## Risultato previsto

La copia locale salvata si apre in un’applicazione compatibile e corrisponde al file previsto. L’elemento cloud resta nel percorso originale perché il download non lo sposta, rinomina o elimina.

Se la notifica indica **Impossibile scaricare**, verifica `download_files`, lo spazio disponibile su disco e la connessione. Un file che non funziona nemmeno in un’applicazione indipendente potrebbe richiedere un nuovo caricamento da una fonte sicuramente valida.

## Guide correlate

- [Usare le anteprime multimediali](/files/media-preview-controls)
- [Gestire la coda audio](/files/audio-queue)
