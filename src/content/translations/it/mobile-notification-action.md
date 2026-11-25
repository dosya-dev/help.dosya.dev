---
{
  "articleId": "hc-mobile-notification-action",
  "locale": "it",
  "revision": 1,
  "title": "Aprire un elemento da una notifica mobile",
  "summary": "Usa un’azione disponibile in una notifica mobile, scopri quali destinazioni web sono accessibili anche da mobile e cosa fare se un’azione non è disponibile.",
  "category": "account",
  "articleSlug": "mobile-notification-action",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato nel codice locale il 2026-10-14 in apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/mobile/src/notifications/inbox.ts, apps/mobile/src/notifications/remote.ts e nei test dei percorsi delle azioni. Non è stata eseguita alcuna azione di notifica in produzione.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "azione notifica mobile",
    "attività e notifiche mobile",
    "assistenza dosya",
    "archiviazione cloud sicura"
  ],
  "sourceRevision": 5,
  "sourceHash": "150f0fb7094998f5dc14414f5e5ec7ce94b768cfa21413fbb624cac15720955c"
}
---
Una notifica mobile può contenere fino a due azioni definite dal catalogo. dosya mostra un’azione solo quando la sua gestione e la sua destinazione sono implementate in modo sicuro nell’app mobile.

<figure class="help-screenshot"><a href="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp" alt="Flusso delle azioni di notifica mobile: navigazione supportata, stato di lettura, rimozione e ritorno alle notifiche." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vengono presentate solo le azioni con un percorso mobile implementato. <a href="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri la campanella nell’intestazione dello spazio di lavoro e trova la notifica. L’elenco appartiene all’account connesso, anche se nell’intestazione è mostrato anche uno spazio di lavoro attivo.
2. Leggi titolo, testo, autore e tempo trascorso prima di usare un’azione. Le azioni consentono di aprire una destinazione o rimuovere una notifica; non modificano direttamente i file, non prorogano i link e non revocano le sessioni.
3. Tocca l’etichetta dell’azione visibile. Un’azione che apre una destinazione segna la notifica come letta e apre la destinazione mobile associata. Un’azione di rimozione elimina la riga dall’elenco di questo account.
4. Verifica la destinazione e l’appartenenza allo spazio di lavoro prima di modificare la risorsa collegata.

L’app mobile supporta le destinazioni esatte per un singolo elemento `/files/:id`, File, Condivisioni, Team, Spazi di lavoro, Profilo, Notifiche e la radice del Vault. Non apre pagine disponibili solo sul web, destinazioni HTTPS, spazi Vault annidati o percorsi senza corrispondenza. Le azioni di navigazione non supportate sono nascoste per evitare di aprire una schermata vuota.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Riferimento alla disponibilità mobile dosya per le azioni sulle notifiche implementate dal client nativo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le azioni web non supportate non compaiono nella riga della notifica mobile. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Quando tocchi la riga della notifica, questa viene segnata come letta. Se il link non ha una corrispondenza mobile, la riga resta nell’elenco e non si apre alcuna destinazione. Se tocchi una notifica push di sistema senza una destinazione mobile o con una destinazione non supportata, si apre **Notifiche**, così puoi leggere il messaggio.

## Risultato previsto

Un’azione supportata apre una sola volta la schermata mobile corrispondente e il punto che indica la notifica non letta scompare. La rimozione nasconde solo la notifica; non annulla l’evento né elimina file, link, richiesta o appartenenza associati.

## Risoluzione dei problemi

**Manca un pulsante di azione.** Il percorso del server potrebbe non avere un equivalente mobile. Apri l’app web per destinazioni solo web di fatturazione, manutenzione o impostazioni dettagliate.

**La risorsa non si apre.** Le notifiche possono restare anche dopo la perdita dell’accesso. Il file potrebbe essere nel cestino, la condivisione revocata o l’appartenenza allo spazio di lavoro cambiata. Verifica di nuovo l’account e i permessi della risorsa invece di toccare ripetutamente la riga.

**Una notifica push ha aperto solo l’elenco delle notifiche.** È il comportamento previsto per valori `link_path` non supportati. Leggi l’avviso, poi usa la versione web o desktop pertinente se il percorso mobile manca.

## Guide correlate

- [Verificare l’accesso per le azioni delle notifiche mobile](/account/mobile-permissions)
- [Risolvere problemi di azioni o avvisi di notifica](/troubleshooting/notifications)
