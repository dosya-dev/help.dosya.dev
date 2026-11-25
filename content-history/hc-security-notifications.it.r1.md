---
{
  "articleId": "hc-security-notifications",
  "locale": "it",
  "revision": 1,
  "title": "Controllare le notifiche di sicurezza",
  "summary": "Interpreta gli avvisi di sicurezza obbligatori dosya, confronta dispositivo e posizione e rispondi alle modifiche di password, sessioni, 2FA o codici di recupero.",
  "category": "account",
  "articleSlug": "security-notifications",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente rispetto a apps/api/src/lib/auth-login.ts, apps/api/src/lib/notifications/failed-attempts.ts, apps/api/src/lib/notifications/catalog.ts, apps/api/src/lib/notifications/security-login.ts e apps/api/src/lib/notifications/notify.ts. Non sono stati attivati eventi di sicurezza in produzione.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "notifiche di sicurezza",
    "privacy e accesso account",
    "guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe5546a51a4a2bed968b76031e10b1f9bfcbcb945e142b7b3cc892094f0e336d"
}
---
Gli avvisi di sicurezza riguardano accessi da nuovi dispositivi, soglie di tentativi falliti, modifiche a password ed email, cambiamenti dell'autenticazione a due fattori, rigenerazione dei codici di recupero e revoca delle sessioni. La maggior parte è obbligatoria: l'email viene inviata anche se le preferenze di notifica sono disattivate. La revoca di una singola sessione è l'eccezione: usa notifiche nell'app e push, senza email.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/security-notifications-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi: Notifications e Profile verso Security, confronto dei dati, percorsi per attività riconosciuta o sospetta e aggiornamento o riapertura." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schede confrontano dispositivo, ora e posizione prima di distinguere attività riconosciuta e sospetta e controllare il risultato salvato. <a class="workflow-map-full" href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri la notifica e confronta titolo e ora esatti con un'azione che hai eseguito. L'email per un nuovo dispositivo include città, paese, indirizzo IP, browser, sistema operativo e data e ora precise.
2. Considera la posizione come contesto, non come prova. VPN, operatori mobili, gateway aziendali e database IP possono far apparire un accesso legittimo in un altro luogo.
3. Per **New sign-in from …**, usa **Review sessions**. Se non lo riconosci, usa **Cambia password** e poi controlla l'elenco delle sessioni rimanenti.
4. Un avviso di tentativi falliti viene emesso al superamento di una soglia di blocco dell'accesso. La prima soglia della password è di 5 errori per lo stesso account e IP mentre il relativo contatore di un'ora è attivo; blocca la coppia per 15 minuti. L'avviso riporta l'intervallo misurato dei tentativi dalla cronologia di controllo, usando **15 minuti** solo se la ricerca non può fornire un'ora iniziale. Il messaggio dice che nessuno ha avuto accesso; attiva la 2FA se i tentativi non erano tuoi.
5. Gli avvisi di modifica della password indicano che tutte le altre sessioni attive sono terminate. Quelli di modifica dell'email distinguono una richiesta da una modifica completata; l'avviso completato dice che il vecchio indirizzo non consente più l'accesso.
6. Per un'attivazione o disattivazione inattesa della 2FA, rigenerazione dei codici di recupero o revoca di sessione, contatta l'assistenza dopo aver messo in sicurezza password e sessione corrente.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Pagina Profile Identity con voci della barra laterale Password and 2FA, Sessions e Notifications accanto ai dati dell'account attivo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot mostra le destinazioni di sicurezza nella navigazione a sinistra accanto a nome dell'account, email verificata e informazioni sull'iscrizione. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Un avviso obbligatorio può apparire anche nell'app e tramite push secondo la voce del catalogo, ma questi canali funzionano senza garanzia di consegna. L'email di sicurezza è il canale che le preferenze non possono disattivare.

## Risultato previsto

Un'azione riconosciuta corrisponde a dispositivo, ora e modifica dell'account indicati nell'avviso. Per un evento non riconosciuto si impostano una nuova password, si revocano le altre credenziali, si controlla lo stato della 2FA e, se necessario, si contatta l'assistenza. Le email di sicurezza obbligatorie non hanno un comando di disiscrizione e spiegano perché sono state inviate; la normale revoca di una singola sessione resta visibile tramite i canali abilitati diversi dall'email.

## Guide correlate

- [Modificare profilo e impostazioni dell'account](/account/profile-settings)
- [Controllare le sessioni attive](/account/sessions)
