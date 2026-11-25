---
{
  "articleId": "hc-desktop-sync-check-storage",
  "locale": "it",
  "revision": 1,
  "title": "Controllare lo spazio prima della sincronizzazione desktop",
  "summary": "Controlla la capacità cloud, gli avvisi sui conteggi nelle cartelle grandi e lo spazio per i download prima di avviare una coppia di sincronizzazione che richiede molto spazio.",
  "category": "desktop",
  "articleSlug": "desktop-sync-check-storage",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente rispetto a apps/desktop/src/renderer/pages/DashboardPage.tsx, apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/main/sync/folder-estimate.ts, apps/desktop/src/renderer/pages/SyncPage.tsx e apps/desktop/src/main/sync/index.ts. I limiti di quota e disco in produzione non sono stati testati.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "controllo spazio sincronizzazione desktop",
    "pianificazione sincronizzazione desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "6302dacabf2f6e8889eee72f7bb4e0b464bbcd1b3e33327c11c8b67f3bc10671"
}
---
dosya mostra l’utilizzo cloud e il numero di elementi di una cartella grande, ma non calcola una previsione unica di dimensioni locali, spazio libero su disco e capacità residua dello spazio di lavoro. Controlla ogni dato disponibile prima di avviare una coppia grande.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano l’uso cloud nella Dashboard, la stima del solo conteggio in Add sync folder, l’avviso a 50000 file e il controllo del lotto di download più 256 MiB di spazio su disco." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Controlla la capacità cloud e i limiti della stima, poi riserva il totale dei byte dei download pianificati più 256 MiB prima che inizino le scritture. <a class="workflow-map-full" href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di iniziare**

- Scegli lo spazio di lavoro di destinazione e decidi se la coppia carica, scarica o opera in entrambe le direzioni.
- Usa la vista dello spazio di archiviazione del sistema operativo se ti serve il numero attuale di byte liberi sul volume; la procedura di aggiunta della sincronizzazione non lo mostra.

## Procedura

1. Apri **Panoramica** e leggi **Spazio utilizzato**, la sua percentuale e `_used_ of _total_`. Considera anche i byte mostrati nel cestino, perché gli elementi eliminati dello spazio di lavoro occupano ancora capacità cloud.
2. Apri il selettore degli spazi di lavoro per un secondo controllo della capacità. Una riga con dati di archiviazione riporta `_free_ free of _total_`; l’assenza di questa riga secondaria non significa spazio illimitato.
3. In **Sincronizzazione**, scegli **Aggiungi cartella da sincronizzare**, indica le cartelle cloud e locale e prosegui a **Avanzate**. dosya stima il numero di file e cartelle senza calcolarne le dimensioni in byte.
4. Interpreta i limiti della stima: la lettura in ampiezza si ferma dopo cinque secondi o 200.000 elementi, salta directory non leggibili e collegamenti simbolici e segnala il risultato come troncato quando esaurisce il limite previsto.
5. Se la cartella contiene almeno 50.000 file o la stima è troncata, leggi l’avviso su ore di lavoro, memoria e larghezza di banda e attiva **Sincronizza comunque** solo dopo aver controllato la sorgente separatamente.
6. Per un lotto di download pianificato, dosya somma ogni file remoto nuovo o aggiornato prima di scrivere i byte; anche il controllo preliminare del pull somma tutti i file nuovi o modificati nell’istantanea remota. Mantieni liberi il totale combinato più 256 MiB, altrimenti la coppia registra `Low disk space: _free_ MB free, need ~_required_ MB. Free up space to continue syncing.`

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Scelta della modalità di sincronizzazione desktop per capire se la coppia pianificata consumerà spazio cloud, disco locale o entrambi." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>La direzione di sincronizzazione scelta determina quale capacità conta e se si applica il controllo dello spazio locale per i download di dosya. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La coppia parte solo dopo l’eventuale conferma per cartelle grandi e lo spazio di lavoro di destinazione ha capacità cloud visibile sufficiente per i caricamenti previsti. Per il solo caricamento non è previsto un controllo dello spazio locale libero.

Il controllo viene eseguito una volta per l’intero insieme di download pianificati o per l’istantanea del pull, prima di scrivere quei byte. Se `statfs` non è disponibile, come su alcune unità di rete, dosya consente il tentativo: resta quindi necessario monitorare il disco esternamente.

## Guide correlate

- [Modalità di sincronizzazione](/desktop/sync-modes)
- [Configurare una cartella sincronizzata](/desktop/sync-folder)
