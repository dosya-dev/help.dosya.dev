---
{
  "articleId": "hc-desktop-sync-local-disk-space",
  "locale": "it",
  "revision": 1,
  "title": "Ripristinare la sincronizzazione desktop con poco spazio su disco",
  "summary": "Riprendi un download bloccato dalla mancanza di spazio: riserva i byte necessari più il margine di 256 MiB di dosya, riprova il trasferimento e verifica il file locale finale.",
  "category": "desktop",
  "articleSlug": "desktop-sync-local-disk-space",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-15 rispetto a apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/remote-client.ts e apps/desktop/src/renderer/pages/SyncPage.tsx; il recupero per spazio insufficiente non è stato ripetuto in produzione.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "spazio disco locale sincronizzazione desktop",
    "dettagli errori sincronizzazione desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 6,
  "sourceHash": "9bc1c8383f32bd0a156f5e470c9a16706a07f423cfe93f73e3704df6b0caab28"
}
---
dosya controlla lo spazio libero prima di scaricare. Il volume di destinazione deve contenere il download più un margine di sicurezza di 256 MiB; un lotto richiede spazio per tutte le operazioni di download sommate prima di iniziare.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: annotare lo spazio richiesto, mettere in pausa la coppia, eliminare dati o spostarli su un altro volume e verificare il file scaricato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo spazio richiesto mostrato include già il margine di 256 MiB di dosya; elimina dati dal volume di destinazione o spostali su un altro volume prima di verificare il download. <a class="workflow-map-full" href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Trova la coppia o il file in **Sincronizzazione**. Il messaggio esatto è **Spazio su disco insufficiente: {freeMB} MB disponibili, ne servono circa {needMB} MB. Libera spazio per continuare la sincronizzazione.** Il controllo vale per i download; il solo caricamento non richiede una copia locale di destinazione.

Durante il download, dosya scrive i dati riprendibili in un file temporaneo nella stessa cartella, il cui nome termina con `.dosya-sync-tmp`, accompagnato da un file `.meta`. Poi rinomina il file completato nella posizione definitiva. dosya elimina gli elementi temporanei abbandonati all’avvio della coppia, ma file finale e dati temporanei richiedono comunque spazio sullo stesso volume di destinazione.

## Procedura

1. Annota il percorso di sincronizzazione, la dimensione del download, i megabyte liberi indicati e quelli approssimativamente richiesti dall’errore desktop.
2. Metti in pausa la coppia interessata, così altre modifiche cloud non aggiungono download mentre liberi spazio.
3. Elimina dati sacrificabili dal volume di destinazione o spostali su un altro volume, lasciando almeno lo spazio richiesto indicato, che include il margine di 256 MiB di dosya.
4. Se non puoi espandere quel volume, scegli **Rimuovi** per la coppia e aggiungi una cartella cloud più piccola o esclusioni più restrittive; la rimozione non elimina i file locali o cloud.
5. Riprendi la coppia e scegli il suo unico controllo **Riprova** per riprovare tutti gli errori elencati, oppure usa **Sincronizza ora** se la coppia non conserva un elenco di file non riusciti.
6. Verifica che il file nel percorso locale finale si apra, abbia la stessa dimensione del file cloud e non sia più rappresentato solo da dati temporanei.

Su alcuni file system di rete il sistema operativo non può comunicare i byte liberi. dosya salta quindi il controllo anticipato dello spazio e la scrittura può comunque fallire in seguito con il messaggio del file system sottostante.

## Risultato previsto

Il download si completa quando la destinazione dispone di spazio sufficiente. Il file finale sostituisce lo stato temporaneo del download, si apre normalmente e il problema di spazio insufficiente scompare.

Se lo spazio diminuisce di nuovo durante un lotto, metti in pausa la coppia e libera più del minimo. Cancellare ripetutamente l’errore senza riservare spazio può lasciare bloccati i download rimanenti.

## Guide correlate

- [Diagnosticare problemi di sincronizzazione](/desktop/sync-issues)
- [Risolvere i conflitti](/desktop/sync-conflicts)
