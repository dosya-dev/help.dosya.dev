---
{
  "articleId": "hc-mobile-notifications-inbox",
  "locale": "it",
  "revision": 1,
  "title": "Aprire le notifiche sul telefono",
  "summary": "Leggi e gestisci le notifiche dell’intero account sul telefono: pagine da 30 elementi, stato di lettura, rimozione, destinazioni e ripristino della connessione.",
  "category": "account",
  "articleSlug": "mobile-notifications-inbox",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/api.ts, apps/mobile/src/notifications/inbox.ts, apps/mobile/src/notifications/NotificationBell.tsx, apps/api/src/pages/api/notifications/index.ts e ai test delle richieste di notifiche. Non sono stati letti dati della posta in produzione.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "posta notifiche mobile",
    "attività e notifiche mobile",
    "assistenza dosya",
    "archiviazione cloud sicura"
  ],
  "sourceRevision": 5,
  "sourceHash": "fa2e5ae6e77cdb4306b835a064390c0f7fd0eba11d507f1e20b19f9bda60979b"
}
---
La posta sul telefono riunisce le notifiche personali e le comunicazioni attive dell’account, a partire dalle più recenti. Include l’intero account: cambiare spazio di lavoro attivo non filtra le voci.

<figure class="help-screenshot"><a href="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp" alt="Notifiche sul telefono: indicatori delle notifiche non lette, sezioni Today ed Earlier, pagine da 30 elementi, lettura e rimozione." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La posta riunisce le notifiche correnti dell’account, a partire dalle più recenti. <a href="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Tocca la campanella accanto alla ricerca dello spazio di lavoro. L’indicatore delle notifiche non lette mostra il numero esatto fino a 99 e **99+** oltre tale soglia; il riepilogo si aggiorna quando l’app torna in primo piano ed è considerato aggiornato per **30 secondi**.
2. In **Notifiche**, leggi le voci sotto **Oggi** e **Prima**, raggruppate in base alla mezzanotte locale del dispositivo. Il tempo trascorso appare come appena ora, minuti, ore o giorni.
3. Tocca una voce per segnarla come letta e aprire una destinazione supportata. Il punto colorato indica che non è letta.
4. Usa il pulsante di chiusura di una voce per rimuoverla. La rimozione nasconde l’avviso per questo account; non modifica la risorsa indicata nel messaggio.
5. Se restano voci non lette, scegli **Segna tutte lette** nell’intestazione. Lo stato di lettura cambia, ma le voci restano nella posta.
6. Scorri verso la fine per caricare automaticamente le pagine precedenti. L’app richiede **30 elementi** alla volta; il server limita la richiesta a **50** e usa l’ora di creazione della pagina precedente come cursore.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Riferimento alla disponibilità su dispositivi mobili delle notifiche dosya per l’intero account." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa una versione aggiornata del client per ottenere i comportamenti di paginazione, stato di lettura e apertura delle destinazioni descritti qui. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

L’API unisce le notifiche personali e le comunicazioni generali prima di applicare il limite della pagina. Non appaiono avvisi personali scaduti, voci rimosse, comunicazioni disattivate e contenuti esclusi da **Nell’app**. Sul telefono, le pagine vengono deduplicate per ID della notifica e riordinate.

## Risultato previsto

L’elenco mostra i messaggi consentiti e non rimossi dell’account corrente, dal più recente al meno recente. Se non viene restituita alcuna voce, la schermata mostra **Sei in pari.**

## Risoluzione dei problemi

**Segna tutte lette: le notifiche tornano non lette.** Il telefono applica subito la modifica. Se il salvataggio sul server non riesce, ripristina o ricarica lo stato e mostra **Impossibile segnare tutto come letto**; riconnettiti e riprova una volta.

**Un elemento rimosso ricompare.** La rimozione viene applicata subito. Se la richiesta non va a buon fine, la modifica locale viene annullata e l’elenco viene ricaricato dal server.

**La campanella non mostra l’indicatore durante un errore.** Se il riepilogo non si carica, la campanella funziona senza mostrare un conteggio inventato. Apri la posta quando torna la connessione.

## Guide correlate

- [Verificare l’autorizzazione alle notifiche su questo telefono](/account/mobile-permissions)
- [Risolvere i problemi di notifiche mancanti sul telefono](/troubleshooting/notifications)
