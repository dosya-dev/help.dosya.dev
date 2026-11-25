---
{
  "articleId": "hc-notifications-review-by-day",
  "locale": "it",
  "revision": 1,
  "title": "Leggere le notifiche raggruppate per giorno",
  "summary": "Usa Oggi, Prima, i tempi relativi, i punti delle notifiche non lette e Carica altro per esaminare le notifiche pagina per pagina nell’ordine in cui l’account le ha ricevute.",
  "category": "account",
  "articleSlug": "notifications-review-by-day",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente nel codice rispetto a apps/web/src/pages/notifications.tsx, apps/web/src/lib/notifications.ts e apps/api/src/pages/api/notifications/index.ts. I dati della casella di produzione non sono stati esaminati.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "notifiche raggruppate per giorno",
    "casella delle notifiche",
    "assistenza dosya",
    "archiviazione cloud sicura"
  ],
  "sourceRevision": 5,
  "sourceHash": "0e6d1bd98f6b6df0e0b31e501a99f11aba2b49c1f8a828b91bba58666a42982b"
}
---
La casella delle notifiche unisce gli avvisi personali alle comunicazioni generali attive e ordina l’elenco dal più recente. La prima richiesta restituisce 30 elementi; il servizio ne accetta al massimo 50 per pagina, mentre il client web usa **Carica altro** per richiederne altri 30.

<figure class="help-screenshot"><a href="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp" alt="Schema della casella delle notifiche con menu della campana, gruppi Today ed Earlier, punto non letto, azione Dismiss e paginazione Load more." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La sequenza distingue i gruppi basati sull’ora di creazione dall’ora di consegna, poi segue il cursore di Carica altro, che carica 30 elementi alla volta, verso le notifiche precedenti. <a href="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Apri la campana e scegli la vista completa **Notifiche**.
2. Leggi prima **Oggi**. Il limite è la mezzanotte nel fuso orario locale del browser: una notifica può quindi cambiare gruppo se cambiano l’orologio o il fuso orario del dispositivo.
3. Usa **Prima** per tutti gli elementi più vecchi già caricati. L’interfaccia non crea gruppi separati per ieri o per data di calendario.
4. Interpreta il tempo mostrato in piccolo come tempo trascorso: **Proprio ora**, minuti come 8m, ore come 3h o giorni interi come 2d.
5. Un punto verde indica un elemento non letto. Se apri un elemento con una destinazione, questo viene segnato come letto e si apre il relativo percorso. **Chiudi** lo rimuove dalla casella visibile; rimuoverlo è diverso dal leggerlo.
6. Se ti serve una cronologia più vecchia, seleziona **Carica altro** finché il pulsante non scompare. Gli elementi scaduti, rimossi o nascosti perché il canale **Nell’app** è disattivato non vengono restituiti.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Schermata dell’identità dell’account dosya per verificare quale account attivo possiede la cronologia delle notifiche esaminata." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Verifica l’account attivo in **Profilo** prima di confrontare i suoi gruppi di notifiche **Oggi** e **Prima**. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

Le due intestazioni indicano quando è stata creata la riga della notifica, non quando è arrivata un’email o è apparso un banner push. I canali sono indipendenti e possono recapitare le notifiche in momenti diversi.

## Risultato previsto

Le notifiche caricate appaiono in ordine decrescente di creazione sotto **Oggi** o **Prima**. La pagina successiva si aggiunge in fondo all’elenco senza cambiare la regola dei giorni e **Carica altro** scompare quando il server non restituisce più un cursore. Se non ci sono notifiche idonee, la casella mostra **Ancora nessuna notifica.**

## Guide correlate

- [Impostare le preferenze delle notifiche](/account/notification-preferences)
- [Risolvere i problemi delle notifiche](/troubleshooting/notifications)
