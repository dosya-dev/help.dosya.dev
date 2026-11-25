---
{
  "articleId": "hc-live-photos",
  "locale": "it",
  "revision": 1,
  "title": "Gestire Live Photo e file multimediali associati",
  "summary": "Individua le coppie Live Photo in dosya, riproduci il movimento in sicurezza, sposta o copia entrambi i file ed evita di separarli durante eliminazione o download.",
  "category": "files",
  "articleSlug": "live-photos",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verifica locale rispetto a apps/api/src/lib/repo/repo-d1/live-pairs.ts, apps/web/src/components/live-photo-stage.tsx, apps/web/src/lib/live-photos.ts e apps/web/src/pages/files.tsx. Nessun file multimediale di produzione spostato o eliminato e nessuna operazione in produzione eseguita.",
  "related": [
    "hc-preview-files",
    "hc-download-files",
    "hc-move-rename"
  ],
  "keywords": [
    "coppie Live Photo",
    "file multimediali associati",
    "video HEIC",
    "spazio di archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "f0d1f9d0a8ef7e0bb96ceea34af02c26f2674dd09e6986f2fa5d45e52779c8f0"
}
---
dosya determina una coppia Live Photo quando una foto HEIC, HEIF, JPG o JPEG e un MOV o MP4 hanno la stessa cartella e lo stesso nome base, senza distinzione tra maiuscole e minuscole. Il file di movimento non deve superare 40 MiB. L’associazione viene ricalcolata dall’elenco attuale, non salvata permanentemente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-light-href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/live-photos-workflow-map-2026-10-14.webp" alt="Flusso Live Photo con associazione per nome base, riproduzione, spostamento della coppia, download separati e casella per eliminare il video." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Controlla nome e dimensione del video associato prima di spostare, scaricare o eliminare uno dei componenti. <a class="workflow-map-full" href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-light-href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Conserva entrambi i file nella stessa cartella con lo stesso nome base, per esempio IMG_0042.HEIC e IMG_0042.MOV. Rinominare o spostare un solo file interrompe la coppia derivata all’elenco successivo.
- Se più video idonei condividono il nome base, la query sceglie l’ID file più basso. Un video oltre 41,943,040 byte resta un video normale e non viene associato come movimento.
- Una coppia occupa spazio come due file indipendenti. Scaricare la foto non scarica automaticamente il componente video.

## Passaggi

1. Trova la foto con l’indicatore **Live Photo**. Griglia e sequenza di miniature del visualizzatore riuniscono il video gemello in una sola posizione; la lista mantiene la riga video subito sotto la foto e la etichetta **Video Live Photo**.
2. Apri la foto. Sul web passa il puntatore per riprodurre una volta il movimento senza audio oppure scegli **Riproduci Live Photo**. Uscire dall’area mette in pausa e riporta all’inizio; con movimento ridotto attivo, solo il pulsante esplicito avvia la riproduzione.
3. Su mobile tieni premuto per 400 ms per riprodurre mentre tieni premuto oppure tocca **LIVE** per una riproduzione completa. Il video è senza audio e non si ripete.
4. Apri **Dettagli** e trova **Video Live Photo**. Controlla nome e dimensione, poi usa **Scarica** sulla riga e il normale **Scarica** della foto quando ti serve la coppia completa in locale.
5. Spostare o copiare la foto chiede a dosya di spostare o copiare separatamente il video. Verifica entrambe le righe nella destinazione: la seconda richiesta può fallire dopo la riuscita della prima.
6. Per l’eliminazione ordinaria lascia selezionato **Elimina anche _nome video_** per inviare entrambi al cestino. Deselezionalo solo se vuoi intenzionalmente conservare il video.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visualizzatore dosya con foto fissa sotto la sovrapposizione del movimento Live Photo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La foto fissa resta visibile quando termina il movimento o il video associato non si carica. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Errori e azioni irreversibili

Se il movimento non si carica, **Riproduci Live Photo** viene disattivato con **Video non disponibile** e la foto resta utilizzabile. La copia può mostrare **Copiato** con **La foto è stata copiata, ma non è stato possibile copiare il video**. L’eliminazione può mostrare **Eliminato** con **Foto eliminata, ma il video non è stato eliminato**. Controlla entrambe le cartelle dopo un risultato parziale.

L’eliminazione definitiva non include automaticamente il gemello memorizzato, perché l’elenco del cestino non espone i campi di associazione. Elimina definitivamente ogni componente desiderato in modo esplicito; l’azione è irreversibile. L’eliminazione ordinaria mantiene ogni file nel cestino e continua a occupare spazio fino alla cancellazione definitiva.

## Risultato previsto

La foto mostra una sola identità Live Photo, il movimento viene riprodotto dal video associato ed entrambi i componenti raggiungono cartella o cestino previsti quando richiesto. I download separati restano file locali separati.

## Guide correlate

- [Visualizzare l’anteprima dei file](/files/preview-files)
- [Scaricare file](/uploading/download-files)
- [Spostare file](/files/move-and-rename)
