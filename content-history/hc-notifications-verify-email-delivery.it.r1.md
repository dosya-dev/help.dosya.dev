---
{
  "articleId": "hc-notifications-verify-email-delivery",
  "locale": "it",
  "revision": 1,
  "title": "Verificare la consegna delle notifiche email",
  "summary": "Controlla il canale Email di dosya, le regole, la posta e gli avvisi obbligatori per distinguere una disattivazione da un errore di consegna o ritardo del fornitore.",
  "category": "account",
  "articleSlug": "notifications-verify-email-delivery",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente nel codice rispetto a apps/web/src/pages/profile/notifications.tsx, apps/api/src/lib/notifications/notify.ts e apps/api/src/lib/email/notification-template.ts. Non è stata inviata alcuna email in produzione.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "verificare consegna notifiche email",
    "diagnostica consegna notifiche",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "383f2f94a1ed2a1722643bf1d61edab4f6893594bf3c3998dec5fb9cb0808ceb"
}
---
dosya non ha un comando **Send test email**. Invia email solo quando la voce di catalogo dell’evento include email e l’account consente quel canale. Alcuni avvisi di sicurezza e account sono obbligatori: vengono inviati anche se il canale **Email** o il relativo gruppo è disattivato e il piè di pagina indica che non è possibile annullarne l’iscrizione.

<figure class="help-screenshot"><a href="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp" alt="Verifica della consegna email: interruttori Email e gruppi di eventi, casella dosya e ricerca nella posta del destinatario." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La verifica della posta combina i canali di invio e l’idoneità del gruppo con un evento sicuro, la sua riga nell’app e la casella dell’account attuale. <a href="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Apri **Profilo → Notifiche → Canali di invio** e verifica che **Email** sia attivo per la posta ordinaria.
2. Trova il gruppo dell’evento sotto gli interruttori dei canali e attivalo. Un’opzione annidata è efficace solo se il gruppo padre è attivo. I gruppi contrassegnati **Sempre attivo** non possono essere disattivati e una nota identifica quelli che contengono alcuni eventi obbligatori.
3. Genera un evento sicuro i cui canali documentati includano email. Non usare come prova email un evento destinato solo alle notifiche push del browser o solo all’app.
4. Controlla la posta dell’indirizzo mostrato in **Profilo → Identità**, poi esamina spam, posta indesiderata, promozioni, quarantena e regole di posta dell’organizzazione. Le email del catalogo usano l’oggetto specifico dell’evento e un formato di notifica dosya.
5. Confronta la notifica nell’app dosya con l’email. Ogni canale viene tentato indipendentemente: una riga può esistere nella casella anche se il fornitore email rifiuta o ritarda il messaggio.
6. Se un avviso di sicurezza obbligatorio manca nell’email ma è presente in dosya, annota ora dell’evento, indirizzo dell’account e titolo della notifica prima di contattare l’assistenza.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Pagina Identity di dosya con l’indirizzo email dell’account che dovrebbe ricevere una notifica abilitata." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Usa l’email mostrata in <strong>Identità</strong> per cercare l’oggetto dell’evento nella posta, nello spam, nella quarantena e nelle regole di posta dell’organizzazione. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

Gli interruttori si salvano subito. Se il salvataggio non riesce, l’interruttore torna alla posizione precedente e appare **Impossibile salvare** con l’errore del server oppure **Impossibile salvare la preferenza per il canale.**

## Risultato previsto

Un evento abilitato per l’email raggiunge l’indirizzo attuale dell’account quando il canale ordinario e il gruppo sono attivi. Le email obbligatorie di sicurezza o account possono arrivare indipendentemente da queste preferenze e non hanno link di disiscrizione. dosya non mostra una ricevuta di consegna al destinatario: confronta la casella e cerca presso il fornitore email.

## Guide correlate

- [Impostare le preferenze delle notifiche](/account/notification-preferences)
- [Risolvere i problemi delle notifiche](/troubleshooting/notifications)
