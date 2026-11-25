---
{
  "articleId": "hc-notifications-fix-reverting-preferences",
  "locale": "it",
  "revision": 1,
  "title": "Correggere le preferenze di notifica che tornano indietro",
  "summary": "Correggi un interruttore di notifica che torna indietro controllando salvataggi ottimistici, errori di sessione e rete, registrazione del dispositivo e valore confermato dal server.",
  "category": "account",
  "articleSlug": "notifications-fix-reverting-preferences",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente il 2026-10-14 con apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/api.ts, apps/web/src/pages/profile/notifications.tsx, apps/api/src/pages/api/me/notifications.ts e i test dell’endpoint delle preferenze. Nessun interruttore in produzione è stato modificato.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "correggere preferenze notifiche che tornano indietro",
    "diagnostica invio notifiche",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "31f5c7f74720598140b479bad7b4c691ee2877edb087f15c8e10c947748a756a"
}
---
Gli interruttori delle notifiche si spostano subito, poi dosya salva una chiave sul server. Se la richiesta non riesce, il client ripristina il valore precedente invece di mostrare la modifica come salvata.

<figure class="help-screenshot"><a href="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp" alt="Ripristino preferenza: interruttore immediato, ritorno al valore precedente dopo salvataggio fallito e nuova lettura dal server." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ricarica dopo una modifica per distinguere una preferenza salvata da uno stato visivo temporaneo. <a href="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Verifica l’email dell’account e apri le impostazioni delle notifiche con una connessione stabile.
2. Cambia un solo gruppo o canale. L’app mobile usa una sovrapposizione ottimistica; anche il web sposta l’interruttore prima della risposta PUT.
3. Controlla se appare **Impossibile salvare. Riprova.** su mobile o l’avviso web **Impossibile salvare** con l’errore del server.
4. Se non appare alcun errore, esci e riapri le impostazioni per richiedere un nuovo GET da `/api/me/notifications`.
5. Per Push, controlla anche il permesso del dispositivo. Il canale sul server viene salvato prima della registrazione mobile. Un rifiuto del sistema operativo ritorna normalmente, mostra l’avviso delle impostazioni e aggiorna la query; non ripristina il valore salvato nell’account né rimuove esplicitamente la sovrapposizione ottimistica.
6. Riprova dopo aver ripristinato la sessione autenticata o la rete. Evita di cambiare rapidamente più valori mentre diagnostichi una scrittura non riuscita.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Riferimento al profilo dosya per riaprire le preferenze di notifica dopo un salvataggio ottimistico non riuscito." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Una nuova lettura delle impostazioni dell’account rivela lo stato dell’interruttore conservato dal server. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

L’endpoint accetta mappe parziali e salva solo canali riconosciuti, 14 chiavi di gruppo o opzioni di attivazione `type:` supportate. Una chiave API non può cambiare queste impostazioni dell’account: il percorso richiede l’autenticazione di sessione. I client inviano intenzionalmente una sola chiave modificata per richiesta per evitare di sovrascrivere modifiche da un’altra sessione aperta.

## Risultato previsto

Riaprendo la schermata appare il valore desiderato confermato dal server. Per Push, anche il permesso del sistema operativo e la registrazione del dispositivo corrispondono al canale dell’account.

## Risoluzione dei problemi

**Il valore torna subito indietro.** La chiamata di salvataggio non è riuscita e l’interfaccia ottimistica ha ripristinato il valore. Se serve accedi di nuovo, riconnettiti e ripeti la singola modifica.

**Push risulta attivo dopo il rifiuto del permesso.** Apri le impostazioni del dispositivo, consenti le notifiche, poi disattiva e riattiva Push. Il salvataggio del canale e la registrazione nativa sono operazioni separate.

**Un altro dispositivo ha cambiato l’impostazione.** Aggiorna entrambe le sessioni. Le scritture parziali impediscono a una schermata non aggiornata di inviare intenzionalmente tutta la vecchia mappa, ma prevale l’ultima scrittura riuscita sulla stessa chiave.

## Guide correlate

- [Esaminare il modello delle preferenze dopo il ripristino](/account/notification-preferences)
- [Provare l’invio dopo aver salvato un’impostazione](/troubleshooting/notifications)
