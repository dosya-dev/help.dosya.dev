---
{
  "articleId": "hc-notifications-open-resource",
  "locale": "it",
  "revision": 1,
  "title": "Aprire la risorsa collegata a una notifica",
  "summary": "Segui le destinazioni supportate delle notifiche su mobile, scopri come funzionano lettura e azioni nascoste e risolvi i problemi con risorse rimosse o inaccessibili.",
  "category": "account",
  "articleSlug": "notifications-open-resource",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente il 2026-10-14 con apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/mobile/src/notifications/remote.ts, apps/api/src/lib/notifications/logic.ts e i test delle azioni delle notifiche. Non è stato aperto alcun link o risorsa in produzione.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "notifiche aprire risorsa",
    "casella delle notifiche",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "2c6c1bd3e4117cfa76153ab71bebe81a7575bb3b07495d8a99d3d6818be99825"
}
---
Un link in una notifica è un riferimento, non concede accesso. L’app mobile verifica la mappatura del percorso e la destinazione controlla di nuovo l’autorizzazione attuale di account e spazio di lavoro.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp" alt="Gestione dei link nelle notifiche mobile: stato di lettura, mappatura sicura del percorso, autorizzazione e ripiego per destinazioni non supportate." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Aprire una notifica non concede mai un accesso che l’API della risorsa rifiuterebbe. <a href="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Apri **Notifiche** e leggi autore, testo e ora della riga interessata.
2. Tocca la riga. dosya la segna subito come letta localmente e invia l’aggiornamento in background.
3. Per i percorsi supportati verifica la destinazione: un file, la radice di File, Condivisioni, Team, Spazi di lavoro, Profilo, Notifiche o la radice del Vault.
4. Se la riga contiene un’azione esplicita, usala solo dopo averne letto l’etichetta. Possono esserci fino a due azioni del catalogo; su mobile le destinazioni di navigazione non supportate vengono omesse.
5. Torna alla casella e verifica che il punto di non letto sia sparito. Usa l’icona di chiusura solo se vuoi anche rimuovere la notifica.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Area account dosya da cui aprire la casella delle notifiche e seguire un percorso supportato verso una risorsa." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La casella mantiene un messaggio leggibile quando l’app mobile non può implementarne la destinazione. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

Le destinazioni interne devono iniziare con un `/`; i link relativi al protocollo `//` vengono rifiutati. Il catalogo del server può consentire HTTPS per messaggi web o di sistema, ma l’app mobile non mappa percorsi esterni e ripiega sulla casella se tocchi una notifica push con meta esterna. Una riga con percorso non mappabile è comunque segnata come letta ma resta in posizione.

Le richieste di lettura e rimozione sono ottimistiche. Se falliscono, il telefono elimina la sovrapposizione locale e ricarica lo stato del server. Nessuna delle due modifica il file, il link di condivisione, la richiesta, la fattura o l’iscrizione sottostante.

## Risultato previsto

Un link valido e supportato apre la risorsa attuale autorizzata e rimuove lo stato di non letto. Le destinazioni non supportate o non più valide vengono bloccate senza navigare verso uno schema non attendibile.

## Risoluzione dei problemi

**Non accade nulla toccando la riga.** Probabilmente il link non ha un equivalente mobile. Usa web o desktop per quella notifica oppure apri manualmente l’area correlata.

**La schermata del file nega l’accesso.** L’evento può rimanere dopo l’eliminazione di un file o una modifica dei permessi. Verifica l’appartenenza allo spazio di lavoro e lo stato attuale della risorsa.

**Il punto di non letto riappare.** La richiesta di lettura in background non è riuscita. Ripristina la connessione e tocca di nuovo la riga; prevale lo stato del server.

## Guide correlate

- [Gestire gli argomenti delle notifiche sulle risorse](/account/notification-preferences)
- [Recuperare la destinazione di una notifica](/troubleshooting/notifications)
