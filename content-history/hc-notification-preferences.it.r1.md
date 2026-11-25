---
{
  "articleId": "hc-notification-preferences",
  "locale": "it",
  "revision": 1,
  "title": "Impostare le preferenze di notifica",
  "summary": "Gestisci gruppi di notifiche e canali di invio dell’account, comprendi gli avvisi sempre attivi e verifica che ogni interruttore venga salvato per l’account.",
  "category": "account",
  "articleSlug": "notification-preferences",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Fonti verificate il 2026-10-14 rispetto a apps/web/src/pages/profile/notifications.tsx, apps/api/src/pages/api/me/notifications.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/logic.ts e apps/api/src/lib/notifications/query.ts. La revisione usa evidenze del repository locale; nessuna preferenza di produzione è stata modificata e nessuna notifica inviata.",
  "related": [
    "hc-email-notifications",
    "hc-contact-support"
  ],
  "keywords": [
    "impostazioni notifiche",
    "avvisi",
    "notifiche account",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "28b37716399e7179e9785f49dcef277857abc5876f0337a4f329685d3e0738ba"
}
---
Le impostazioni di notifica appartengono al tuo account dosya e coprono gli eventi di tutti i suoi spazi di lavoro. Non richiedono un piano a pagamento né un ruolo nello spazio di lavoro. Tre interruttori stabiliscono i canali generali di invio; quattordici gruppi decidono quali eventi supportati possono attraversarli.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" alt="Procedura delle notifiche dell’account con controlli dei canali, interruttori dei gruppi di eventi e un evento di prova salvato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa la riga dei canali per scegliere un metodo di invio, poi limita gli avvisi dell’account con i gruppi di eventi sottostanti. <a class="workflow-map-full" href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di cambiare le impostazioni

Apri `/profile/notifications` dopo aver effettuato l’accesso all’account da aggiornare. Attendi che l’elenco dei gruppi sia caricato prima di usare un interruttore. La pagina non ha un pulsante **Salva**: ogni interruttore salva subito la propria preferenza nell’account.

I controlli **Canali di invio** funzionano così:

- **Nell’app** controlla se le voci personali e generali idonee compaiono nella campanella e nella posta in arrivo delle notifiche.
- **Email** è l’interruttore generale delle email per l’account. Le email obbligatorie possono comunque essere inviate perché il servizio le considera sempre necessarie.
- **Notifiche push del browser** controlla l’invio ai browser web registrati. Disattivarlo non elimina la sottoscrizione push già presente nel browser.

Un evento deve anche essere consentito dalla sua voce nel catalogo e dal gruppo. **Sempre attivo** significa che l’intero gruppo non può essere disattivato. La nota “Some messages in this group are always sent and cannot be switched off.” indica che gli eventi ordinari seguono l’interruttore, mentre quelli obbligatori ignorano la scelta del gruppo. Le regole dei canali valgono comunque per messaggi obbligatori nell’app e push; le email obbligatorie sono l’eccezione documentata.

## Passaggi

1. Vai a **Profilo → Notifiche** e controlla l’identità dell’account nell’area del profilo.
2. In **Canali di invio**, lascia attivi solo i metodi su cui vuoi ricevere eventi idonei.
3. Controlla i gruppi di eventi. Disattiva un gruppo se non vuoi ricevere i suoi eventi facoltativi.
4. Se **File activity** è attivo, imposta separatamente le opzioni interne **Uploads to your workspace** e **Daily activity summary**; sono disattivate finché non le abiliti.
5. Dopo ogni clic, attendi il completamento della richiesta. Se il salvataggio riesce, l’interruttore resta nella posizione scelta.
6. Ricarica la pagina e verifica che il server restituisca gli stati scelti.
7. Crea un evento innocuo coperto da un gruppo attivo, per esempio un commento di prova su un file non riservato, e controlla solo i canali supportati da quell’evento.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Pannello dell’identità nel profilo dosya per verificare l’account a cui appartengono le preferenze di notifica." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Verifica l’identità connessa prima di modificare preferenze che seguono l’account in tutti i suoi spazi di lavoro. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Se un interruttore torna indietro

L’interfaccia si aggiorna subito, prima della conferma. Se il server rifiuta il salvataggio di un gruppo, l’interruttore torna al valore precedente e mostra **Impossibile salvare** insieme all’errore del server o a “Impossibile salvare la preferenza per le notifiche.” Un cambio di canale non riuscito usa lo stesso titolo con “Impossibile salvare la preferenza per il canale.” Ripristina la connessione, riprova quel singolo interruttore e ricarica per verificare il valore sul server.

Cambiare queste impostazioni non elimina la cronologia delle notifiche né revoca il permesso del browser. Puoi annullare ogni scelta dalla stessa pagina.

## Risultato previsto

Ricaricando **Profilo → Notifiche** vedi gli stati salvati di canali e gruppi. Un evento di prova idoneo raggiunge solo i metodi consentiti e attivi; la pagina continua a indicare i messaggi obbligatori che non possono essere disattivati a livello di gruppo.

## Guide correlate

- [Gestire le notifiche email](/account/email-notifications)
- [Attivare le notifiche push del browser](/account/notifications-enable-browser-push)
- [Contattare l’assistenza](/troubleshooting/contact-support)
