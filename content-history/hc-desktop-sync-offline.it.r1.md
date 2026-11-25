---
{
  "articleId": "hc-desktop-sync-offline",
  "locale": "it",
  "revision": 1,
  "title": "Capire lo stato Offline della sincronizzazione desktop",
  "summary": "Comprendi lo stato Offline, il controllo di ripristino ogni 30 secondi e la voce in Attività che conferma la ripresa di una coppia esistente dopo la riconnessione.",
  "category": "desktop",
  "articleSlug": "desktop-sync-offline",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-15 rispetto a apps/desktop/src/main/sync/network-errors.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/tray.ts e apps/desktop/src/main/sync-status-summary.ts; non è stata provocata alcuna interruzione in produzione.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "sincronizzazione desktop offline",
    "sincronizzazione desktop avanzata",
    "aiuto dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "a5fdeed2190ea38e44997286902711a47e64fb85632089d84a9689a82ea04949"
}
---
**Offline** indica che il motore desktop di sincronizzazione non riesce attualmente a raggiungere dosya. La coppia viene conservata, i file locali restano al loro posto e il client cerca di nuovo una sessione utilizzabile senza richiedere una nuova configurazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi per la sincronizzazione desktop Offline: verificare stato e messaggio di attività, ripristinare la connessione, attendere un controllo e verificare la ripresa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Riconnetti la coppia di sincronizzazione esistente e usa attività e risultato del file per confermare il recupero automatico senza ricrearla. <a class="workflow-map-full" href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Apri **Sincronizzazione** e identifica la coppia interessata tramite spazio di lavoro, cartella cloud e radice locale. Può mostrare **Impossibile connettersi a dosya.dev. La sincronizzazione riprenderà automaticamente quando la connessione sarà disponibile.** Il riepilogo nell’area di notifica mostra **Offline** quando tutte le coppie sono disconnesse oppure **N non in linea** se solo alcune sono interessate.

## Procedura

1. Annota il nome della coppia, lo stato attuale **Offline** e la voce più recente in **Attività**.
2. Verifica che il dispositivo abbia accesso a Internet e che firewall, VPN, portale di accesso o proxy non blocchino dosya.
3. Ripristina la connessione desktop senza rimuovere la coppia, cambiare le cartelle o duplicare lo stesso lavoro locale.
4. Riporta dosya online o riattiva il dispositivo per richiedere subito un controllo della sincronizzazione; altrimenti attendi fino a 30 secondi il controllo periodico di ripristino.
5. Attendi che il controllo riuscito della regione dello spazio di lavoro riporti la sincronizzazione desktop al normale ciclo di scansione e verifica periodica.
6. Verifica che una modifica nota in attesa raggiunga l’altro lato e che lo stato attuale della coppia sia ripristinato; la precedente voce di perdita della connessione resta nella cronologia di **Attività**.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Riferimento per lo stato Offline: vista Sync Activity desktop di dosya verificata, con stato del trasferimento e della connessione." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Riferimento per lo stato Offline: vista Sync Activity desktop di dosya verificata, con stato del trasferimento e della connessione. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

La voce in Attività per questa transizione è **Lost the connection to dosya.dev - sync will resume by itself when it is back**. Il ripristino può passare da uno stato inattivo o in sincronizzazione prima di **Sincronizzato**, quindi l’etichetta non deve necessariamente passare direttamente da Offline a Sincronizzato.

## Risultato previsto

La coppia esistente si riconnette e riprende il lavoro in coda o appena rilevato. Nessuna associazione delle cartelle viene ricreata e una modifica nota in attesa fornisce la conferma finale.

Una coppia messa in pausa dall’utente, limitata nella frequenza, bloccata dai permessi o in attesa di conferma mantiene tale condizione invece di passare a Offline. Se la connessione funziona già, risolvi lo stato mostrato.

## Guide correlate

- [Diagnosi sincronizzazione](/desktop/sync-issues)
- [Modalità di sincronizzazione](/desktop/sync-modes)
