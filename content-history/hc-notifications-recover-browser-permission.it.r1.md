---
{
  "articleId": "hc-notifications-recover-browser-permission",
  "locale": "it",
  "revision": 1,
  "title": "Ripristinare le notifiche push del browser dopo un rifiuto",
  "summary": "Ripristina le notifiche push di dosya dopo un rifiuto: cambia il permesso del sito, registra di nuovo il browser e controlla in sicurezza entrambi gli interruttori di invio.",
  "category": "account",
  "articleSlug": "notifications-recover-browser-permission",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente nel codice rispetto a apps/web/src/lib/web-push.ts, apps/web/src/pages/profile/notifications.tsx e apps/api/src/pages/api/notifications/push/subscribe.ts. L’invio in produzione non è stato verificato.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "ripristinare permesso notifiche browser",
    "diagnostica invio notifiche",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "eb67d7cbed329742ea875b1d6c88b65edf359a9bf5542d1c1b1ab44732f7bc26"
}
---
Le notifiche push del browser richiedono tre elementi insieme: supporto del browser per service worker e PushManager, permesso per il sito dosya e canale di invio **Notifiche push del browser** di dosya. Un rifiuto precedente blocca la richiesta di permesso prima che dosya possa creare una sottoscrizione.

<figure class="help-screenshot"><a href="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp" alt="Schema di ripristino delle notifiche push: dal permesso Notifications di app.dosya.dev impostato su Allow alla conferma Browser notifications enabled." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La procedura controlla la regola Notifications del singolo sito, il canale <strong>Notifiche push del browser</strong>, il pulsante <strong>Attiva le notifiche del browser</strong> e la conferma di attivazione. <a href="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Nelle impostazioni del browser per il sito app.dosya.dev, cambia **Notifiche** da **Block** a **Consenti**. Le diciture variano tra browser; usa il permesso del singolo sito, non un’impostazione di sistema per tutti i siti.
2. Ricarica dosya. Apri **Profilo → Notifiche** e lascia attivo **Notifiche push del browser** sotto **Canali di invio**.
3. Scegli **Attiva le notifiche del browser**. Se la registrazione riesce, appare **Notifiche del browser attivate**.
4. Se dosya mostra **Permesso negato — Consenti le notifiche nelle impostazioni del browser**, ricontrolla la regola del sito e ricarica. **Non supportato — Questo browser non può ricevere notifiche push web** indica che mancano le API necessarie; usa invece l’invio via email o nell’app.
5. Genera un evento innocuo che il catalogo delle notifiche invia tramite push, poi tieni disponibili la scheda e le impostazioni di notifica del sistema operativo durante la prova.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Navigazione Profile di dosya con la destinazione Notifications da usare dopo aver cambiato il permesso del sito nel browser." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Apri <strong>Notifiche</strong> dall’area <strong>Profilo</strong> dell’account collegato, poi registra di nuovo il browser dopo aver ricaricato il sito. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

Cambiare l’interruttore del canale dosya non risolve un rifiuto del browser. Viceversa, consentire le notifiche per il sito non attiva un canale dosya che hai disattivato. La riattivazione crea o aggiorna la sottoscrizione del browser per l’account collegato; un endpoint già appartenente a un altro account viene rifiutato.

## Risultato previsto

Il permesso del sito indica **Consenti**, **Notifiche push del browser** resta attivo e **Attiva le notifiche del browser** si completa senza errori. Un successivo evento idoneo alle notifiche push può raggiungere quel browser. L’invio push è effettuato senza garanzia di consegna: se il sistema operativo sopprime il banner, verifica lo stesso evento nella casella delle notifiche dosya.

## Guide correlate

- [Impostare le preferenze delle notifiche](/account/notification-preferences)
- [Risolvere i problemi delle notifiche](/troubleshooting/notifications)
