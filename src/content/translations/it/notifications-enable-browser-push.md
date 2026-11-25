---
{
  "articleId": "hc-notifications-enable-browser-push",
  "locale": "it",
  "revision": 1,
  "title": "Attivare le notifiche push del browser",
  "summary": "Concedi il permesso del browser, registra una sottoscrizione push web sicura, configura i canali dosya e risolvi i casi di permesso negato o mancato supporto.",
  "category": "account",
  "articleSlug": "notifications-enable-browser-push",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato il 2026-10-14 usando apps/web/src/pages/profile/notifications.tsx, apps/web/src/lib/web-push.ts, apps/web/public/sw.js, apps/api/src/pages/api/notifications/push/subscribe.ts, apps/api/src/lib/notifications/push.ts e apps/api/src/lib/notifications/logic.ts. Non è stato richiesto il permesso al browser né creata una sottoscrizione push o effettuato un invio in produzione.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "attivare notifiche push del browser",
    "impostazioni di invio delle notifiche",
    "guida dosya",
    "archiviazione cloud sicura"
  ],
  "sourceRevision": 5,
  "sourceHash": "10d114bf7b91ece70fa4aee9f0aca4787bc9cea11f977077a8c3d4a3b5616030"
}
---
Le notifiche push del browser richiedono due autorizzazioni indipendenti: il browser deve concedere il permesso e dosya deve registrare quel browser all’account connesso. Per l’invio servono anche l’interruttore generale **Notifiche push del browser**, un gruppo di eventi idoneo e una voce di catalogo che supporti il push.

<figure class="help-screenshot"><a href="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp" alt="Configurazione delle notifiche push del browser: supporto, permesso, registrazione in dosya e invio degli eventi." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Il solo permesso non basta: anche la registrazione e i controlli di invio dosya devono rimanere attivi. <a href="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Requisiti

Usa l’app web dopo aver effettuato l’accesso, in un browser che esponga sia un service worker sia **PushManager**. In condizioni normali i service worker richiedono un contesto sicuro. Piano dell’account e ruolo nello spazio di lavoro non influiscono sulla registrazione.

Se il browser ha già bloccato le notifiche per dosya, la richiesta di permesso potrebbe non ricomparire. Cambia prima il permesso del sito nelle impostazioni del browser, poi torna all’app web.

## Passaggi

1. Apri **Profilo → Notifiche** nel browser e nell’account che devono ricevere gli avvisi.
2. In **Canali di invio**, attiva **Notifiche push del browser**. Questo interruttore controlla l’invio ma non crea da solo una sottoscrizione nel browser.
3. Scegli **Attiva le notifiche del browser**.
4. Nella richiesta del browser scegli **Consenti**.
5. Attendi che dosya ottenga la chiave dell’applicazione, crei una sottoscrizione push visibile all’utente e registri l’indirizzo del servizio al tuo account.
6. Verifica la notifica di conferma **Notifiche del browser attivate**.
7. Mantieni attivo il gruppo di eventi necessario e genera un evento innocuo la cui voce di catalogo supporti il push.

La registrazione salva indirizzo del servizio, chiavi di cifratura e fino ai primi 80 caratteri dello user agent del browser come nome del dispositivo. Registrare di nuovo lo stesso indirizzo del servizio per lo stesso account aggiorna le chiavi e annulla un’eventuale revoca precedente. Un indirizzo del servizio già appartenente a un altro account viene rifiutato, non riassegnato.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identità dell’account dosya per verificare che l’indirizzo del servizio push del browser sia registrato all’utente desiderato." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Gli indirizzi del servizio push appartengono a un utente: esci da un account non desiderato prima di concedere il permesso. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Errori di permesso e invio

- **Permesso negato** con “Consenti le notifiche nelle impostazioni del browser” indica che il risultato del permesso non era `granted`.
- **Non supportato** con “Questo browser non può ricevere notifiche push web” indica che manca il supporto a service worker o PushManager.
- Un server senza chiave push pubblica configurata restituisce **Push not configured**. La registrazione può fallire anche per campi mancanti, host dell’indirizzo del servizio non supportato o indirizzo del servizio legato a un altro account.

dosya invia i messaggi push web con un tempo di vita di 60 secondi. L’invio è senza garanzia: l’app può essere chiusa, ma un servizio push o un dispositivo offline può perdere questa breve finestra. Una risposta 404 o 410 del fornitore push provoca la revoca automatica della sottoscrizione salvata; attivarla di nuovo crea o aggiorna la registrazione attiva.

Scegliere una notifica del sistema operativo la chiude, porta in primo piano la prima finestra dosya esistente e apre il percorso dell’evento, oppure apre una nuova finestra. Se non è indicato un percorso, apre `/notifications`.

Disattivare **Notifiche push del browser** interrompe l’invio idoneo senza revocare il permesso del browser né annullare la sottoscrizione dell’indirizzo del servizio. Per rimuovere il permesso del sito usa le impostazioni del browser; puoi concederlo di nuovo.

## Risultato previsto

Il browser concede l’accesso alle notifiche, dosya conferma la registrazione e un evento di prova idoneo al push produce una notifica del sistema operativo per questo account. Se la scegli, si apre la destinazione salvata o, in sua assenza, la posta in arrivo delle notifiche.

## Guide correlate

- [Impostare le preferenze di notifica](/account/notification-preferences)
- [Scegliere i gruppi di eventi da notificare](/account/notifications-event-groups)
- [Controllare le notifiche di sicurezza](/account/security-notifications)
