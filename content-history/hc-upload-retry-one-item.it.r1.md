---
{
  "articleId": "hc-upload-retry-one-item",
  "locale": "it",
  "revision": 1,
  "title": "Ritentare un singolo caricamento non riuscito",
  "summary": "Riprova una riga non riuscita finché i suoi dati restano in scheda, oppure scegli di nuovo file con stesso nome e dimensione dopo il ricaricamento, senza toccare quelli completati.",
  "category": "uploading",
  "articleSlug": "upload-retry-one-item",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-15; il comportamento in produzione non è stato provato per questa revisione. Verificato rispetto a: apps/web/src/pages/uploads.tsx; apps/web/src/components/uploads/upload-dock.tsx; apps/web/src/lib/upload-runner.ts; apps/web/src/stores/uploads.ts; apps/api/src/pages/api/upload/init.ts.",
  "related": [
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "caricamento ritentare un elemento",
    "dettagli recupero caricamento",
    "guida di dosya",
    "caricamento file"
  ],
  "sourceRevision": 5,
  "sourceHash": "ccbe6972e79352dc91a464f40d7d929b7235b0d2f6f1b10b98b976ab048cac17"
}
---
Usa **Riprova** sulla riga di un elemento **Errore** mentre la scheda corrente conserva ancora i dati del file. Rimette in coda solo quella riga, lascia invariate quelle completate e cancella l'errore precedente durante il nuovo tentativo. **Riprova i caricamenti con errori** è un'azione collettiva separata.

Dopo un ricaricamento, una riga **Errore** esistente mantiene lo stato ma non ha più i dati del file, quindi Retry sulla riga è disattivato. **Riprova i caricamenti con errori** elabora tutte le righe Error: quelle senza dati diventano **Interrotto**, mentre quelle ancora con dati vengono rimesse in coda. Solo allora appare **Riprendi** per ogni riga interrotta. Una sessione multipart conserva le parti tracciate dal server; un caricamento PUT singolo riparte da zero.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: esame dell'errore, correzione, Retry all failed dopo il ricaricamento che porta le righe senza dati a Interrupted e verifica di Resume su una riga." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Correggi prima la causa; dopo il ricaricamento usa <strong>Retry all failed</strong> per passare da Error a Interrupted, poi <strong>Resume</strong> solo sulla riga desiderata. <a class="workflow-map-full" href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Espandi **Coda dei caricamenti** e leggi il messaggio completo della riga non riuscita prima di decidere se un altro tentativo può riuscire.
2. Correggi la causa indicata: ripristina la connessione, libera spazio, cambia il file con un'estensione consentita, sblocca la destinazione o ottieni il permesso necessario.
3. Se la riga offre ancora **Riprova**, premi una volta il suo comando; è l'unico percorso che isola una riga Error prima del ricaricamento.
4. Se Retry è disattivato dopo il ricaricamento, scegli **Riprova i caricamenti con errori** sapendo che riguarda tutte le righe Error. Quelle senza dati diventano **Interrotto**; poi scegli **Riprendi** sulla riga desiderata e scegli il file locale con lo stesso nome e la stessa dimensione in byte.
5. Rifiuta un file simile che attiva **Il file non corrisponde: il nome o il peso è diverso.** Osserva la riga ripresa passare da **In coda** all'avanzamento percentuale, mentre quelle completate restano **Completato**.
6. Quando la riga raggiunge **Completato**, scegli **Apri file** o **Apri la cartella** e confronta nome e dimensione mostrata nella destinazione con la sorgente.

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="Coda dei caricamenti dosya con recovery-example.txt in Error dopo Network error e azione Retry accanto alla riga." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Il comando <strong>Retry</strong> accanto al file non riuscito isola un singolo tentativo di recupero. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Retry sulla riga rimette in coda solo l'errore scelto. Dopo il ricaricamento, l'azione collettiva può rimettere in coda tutte le righe non riuscite ancora con dati e lascia tutte quelle senza dati in Interrupted; Resume agisce poi su una riga scelta. Un tentativo riuscito raggiunge **Completato** senza riavviare trasferimenti già completati.

Il client attende automaticamente tre secondi e ritenta un rifiuto per concorrenza dello spazio di lavoro fino a cinque volte prima di mostrarlo come errore. Non premere ripetutamente Retry durante questa attesa in coda. Annullare o rimuovere la riga è diverso: l'annullamento ferma le richieste attive e segna la riga **Annullato**, mentre la rimozione cancella solo la voce dalla coda. Un tentativo con lo stesso nome può comunque diventare una nuova versione se ora esiste un elemento attivo omonimo nella destinazione.

## Guide correlate

- [Risolvere un caricamento non riuscito](/troubleshooting/failed-upload)
- [Annullare un caricamento in sicurezza](/uploading/cancel-upload)
