---
{
  "articleId": "hc-desktop-audio-queue",
  "locale": "it",
  "revision": 1,
  "title": "Usare la coda audio nell’app desktop",
  "summary": "Riproduci i file audio della stessa cartella nell’ordine esistente, scegli un’altra traccia e scopri come funzionano i comandi per cambiare traccia e l’avanzamento automatico ai limiti della coda.",
  "category": "desktop",
  "articleSlug": "desktop-audio-queue",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/QueuePanel.tsx, apps/desktop/src/renderer/components/files/audio/useAudioKeys.ts, apps/desktop/src/renderer/lib/file-type.ts e apps/desktop/tests/e2e/audio-viewer.spec.ts. Verificati filtro degli elementi della stessa cartella, ordine fisso della coda, limiti di navigazione, regola di riavvio dopo tre secondi e passaggio automatico alla traccia successiva. Il comportamento in produzione non è stato riprovato.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "coda audio desktop",
    "riproduzione multimediale desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "6088a10e7fe95e4be7e1c44f024c70784c059b6b51718eca43a4daec4031fc15"
}
---
La coda desktop viene creata automaticamente dai file audio della stessa cartella già caricati nel visualizzatore corrente. Segue l’ordine esistente; il pannello della coda non offre comandi per riordinare o aggiungere elementi.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp" alt="Pannello audio Up next: tracce della stessa cartella nell’ordine fisso del visualizzatore e riga attiva evidenziata." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Up next riunisce i file audio della stessa cartella già presenti nel visualizzatore e non può essere riordinato manualmente. <a href="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Apri un file audio da una cartella che contiene almeno un altro file audio riconosciuto. La scheda **Up next** appare solo se la coda contiene più di una traccia. L’accesso è lo stesso dei file; non è previsto un piano o un ruolo separato per la coda.

## Procedura

1. Apri la prima traccia, poi scegli **Up next**. Il suo indicatore riporta il numero di file audio nell’elenco degli elementi della stessa cartella nel visualizzatore.
2. Controlla la riga evidenziata. Ogni riga mostra numero progressivo, nome della traccia e dimensione; quella attiva mostra un indicatore di riproduzione.
3. Scegli un’altra riga per aprire il file. Il visualizzatore passa al file cloud scelto senza copiarlo o spostarlo.
4. Usa **Avanti** per avanzare, salvo che la traccia corrente sia l’ultima. Scegli **Precedente** entro i primi tre secondi per aprire l’elemento precedente; dopo tre secondi il pulsante riavvia la traccia corrente a 00:00.
5. Lascia terminare una traccia per provare l’avanzamento automatico. Al termine si apre l’elemento successivo della coda, se presente; sull’ultimo la riproduzione si ferma.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Raccolta desktop dosya con i file audio caricati nella stessa cartella che determinano la sequenza Up next." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La coda eredita questo contesto del visualizzatore: verifica la cartella e gli elementi visibili al suo interno prima di provare l’ordine. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Le azioni da tastiera differiscono leggermente: **Maiusc+Freccia destra** apre la traccia successiva, mentre **Maiusc+Freccia sinistra** apre sempre la precedente, indipendentemente dal tempo trascorso. Il lettore ignora questi tasti mentre scrivi in un campo, selettore o controllo modificabile.

## Risultato previsto

Scegliere una riga della coda apre quel file audio e, al termine delle tracce, la riproduzione percorre una volta l’ordine esistente. La coda non rinomina, riordina o modifica gli elementi archiviati.

## Risoluzione dei problemi

Se **Up next** manca, torna alla cartella e apri una traccia quando nella stessa cartella sono presenti più file audio supportati. Un elenco filtrato o incompleto può produrre una coda di un solo elemento.

Se i comandi per la traccia successiva o precedente non rispondono, verifica se sei già all’estremità corrispondente. Se la riproduzione non riesce, il lettore mostra **“Questa app non può decodificare questo formato audio. Scarica il file per riprodurlo con un’altra app.”**

## Guide correlate

- [Usare le anteprime multimediali](/files/media-preview-controls)
- [Gestire la coda audio](/files/audio-queue)
