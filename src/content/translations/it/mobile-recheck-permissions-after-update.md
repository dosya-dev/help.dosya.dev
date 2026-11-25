---
{
  "articleId": "hc-mobile-recheck-permissions-after-update",
  "locale": "it",
  "revision": 1,
  "title": "Ricontrollare i permessi dell’app dopo un aggiornamento di sistema",
  "summary": "Ricontrolla i permessi per foto e notifiche dopo un aggiornamento del dispositivo, aggiorna le schermate interessate e distingui un rifiuto del sistema dalle impostazioni dosya.",
  "category": "account",
  "articleSlug": "mobile-recheck-permissions-after-update",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-14 con apps/mobile/app/(tabs)/backup.tsx, apps/mobile/src/backup/scanner.ts, apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts, apps/mobile/app/_layout.tsx e i test dei permessi. Nessuna impostazione del dispositivo né stato di produzione è stato modificato.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "ricontrollare permessi mobile dopo aggiornamento",
    "configurazione mobile e dettagli permessi",
    "assistenza dosya",
    "archiviazione cloud sicura"
  ],
  "sourceRevision": 5,
  "sourceHash": "72b904931d276fbdf65cd49ee4869600b2e363fedcf38496563b8fc4683623fa"
}
---
Un aggiornamento dell’app o del sistema non concede nuovi accessi automaticamente. Se la copia di sicurezza o le push cambiano dopo l’aggiornamento, ricontrolla la schermata e le impostazioni del dispositivo.

<figure class="help-screenshot"><a href="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp" alt="Verifica dei permessi dell’app dopo l’aggiornamento: accesso alle foto, recapito delle notifiche e canale di distribuzione Android." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Riapri ogni funzione affinché dosya rilegga lo stato del sistema operativo dopo un aggiornamento. <a href="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Impostazioni** in dosya e annota la **Versione** mostrata in basso. Le build Android dirette possono mostrare anche **È disponibile la versione X**; quelle dello store si aggiornano tramite lo store.
2. Apri **Copia di sicurezza**. La schermata rilegge il permesso per le foto ogni volta che torna in primo piano. **Accesso alle foto** indica che non c’è un permesso utilizzabile; **Accesso limitato alle foto** indica che si possono scansionare solo i contenuti selezionati.
3. Se necessario, tocca la riga corrispondente tra le situazioni da verificare. L’accesso limitato apre le impostazioni del sistema; la prima richiesta di permesso parte dal percorso esplicativo di dosya.
4. Torna alla copia di sicurezza e attendi l’aggiornamento dei conteggi di copertura. La revoca del permesso può rendere indisponibile il totale della libreria senza eliminare le copie nel cloud.
5. Apri **Impostazioni → Notifiche** e controlla **Nell’app** e **Notifiche push**. Confrontali con il permesso di notifica del sistema e, su Android, con il canale **Notifiche**.
6. Disattiva e riattiva Push solo se la registrazione va ripristinata. L’operazione tenta di rimuovere e ripristinare la registrazione del dispositivo corrente e può mostrare la richiesta del sistema se è ancora possibile richiederla.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Pagina sulla disponibilità dell’app dosya per verificare la piattaforma installata e il canale di aggiornamento." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il ripristino dei permessi inizia verificando quale build supportata è installata. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

L’accesso alle foto può essere completo, limitato a elementi selezionati o negato. Il permesso per le notifiche push riguarda il dispositivo, mentre il canale di recapito dosya è salvato per l’account connesso. Reinstallare l’app reimposta le richieste di permesso e la configurazione locale, ma può anche rimuovere token, cache, caricamenti in coda e impostazioni della copia di sicurezza dal telefono.

## Risultato previsto

La copia di sicurezza indica con precisione a quali foto ha accesso e le notifiche push riflettono sia l’interruttore dell’account sia l’autorizzazione del sistema. Questa verifica non modifica i file già nel cloud né le notifiche registrate in precedenza.

## Risoluzione dei problemi

**Tornando dalle impostazioni appare il vecchio stato delle foto.** Esci e riapri la scheda della copia di sicurezza per aggiornarla. Se il sistema indica ancora un accesso limitato, aggiungi lì le foto mancanti o scegli l’accesso completo.

**Le notifiche push restano silenziose.** Controlla prima l’elenco delle notifiche. Se la voce esiste, verifica la modalità concentrazione, avvisi e suoni, l’importanza del canale Android, il dispositivo fisico e la registrazione. Se non esiste, controlla Nell’app e il gruppo di eventi.

**L’aggiornamento proviene da un altro canale Android.** Le build Play e dirette hanno firme incompatibili. Non installare una sull’altra; cambia canale solo dopo aver completato i caricamenti e accettato la perdita dei dati locali dovuta alla disinstallazione.

## Guide correlate

- [Verificare la versione mobile corrente](/account/mobile-install)
- [Ricontrollare tutti i permessi dopo l’aggiornamento](/account/mobile-permissions)
