---
{
  "articleId": "hc-notifications-load-older",
  "locale": "it",
  "revision": 1,
  "title": "Caricare le notifiche dosya meno recenti",
  "summary": "Aggiungi la pagina successiva di 30 elementi tramite cursore, scopri quando scompare il comando per caricarne altri e risolvi l’assenza di vecchie notifiche nell’account.",
  "category": "account",
  "articleSlug": "notifications-load-older",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/notifications.tsx, apps/web/src/api/notifications.ts, apps/web/src/lib/notifications.ts, apps/api/src/pages/api/notifications/index.ts e apps/api/src/lib/notifications/query.ts. La verifica della paginazione non ha chiamato l’API di produzione né segnato o rimosso notifiche di utenti.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "caricare notifiche meno recenti",
    "posta in arrivo notifiche",
    "Guida di dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "c1beea49de8a79e2da3651744321b4bd11417ecbe60cb2b8276c646761d89a7d"
}
---
La pagina completa delle notifiche recupera 30 elementi alla volta. **Carica altro** richiede le voci create rigorosamente prima dell’ultima data e ora della pagina corrente, unisce notifiche personali e generali dalla più recente e aggiunge la pagina restituita a quelle già visibili.

<figure class="help-screenshot"><a href="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp" alt="Sequenza di paginazione dall’ultima notifica visibile al caricamento e all’aggiunta di una pagina meno recente." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La richiesta della pagina meno recente mantiene l’elenco corrente mentre segue il cursore del server. <a href="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Prima di iniziare

Apri `/notifications` per l’account corretto con cui hai effettuato l’accesso. L’elenco comprende le notifiche idonee dell’account tra gli spazi di lavoro; cambiare spazio attivo non crea una cronologia separata. Nessun piano o permesso dello spazio di lavoro controlla questa pagina dell’account.

Il server omette gli elementi rimossi, le notifiche personali scadute e le voci nascoste dalla preferenza del canale **Nell’app**. Anche le comunicazioni generali rispettano il gruppo di eventi disattivato pertinente. Questi filtri possono ridurre la cronologia disponibile rispetto al previsto.

## Passaggi

1. Scegli la campanella con l’etichetta **Notifiche**, poi scegli **Vedi tutto**.
2. Attendi il completamento della pagina iniziale. Gli elementi idonei più recenti appaiono per primi sotto **Oggi** e **Prima**, in base alla mezzanotte locale del browser.
3. Scorri sotto l’elenco corrente e scegli **Carica altro**.
4. Durante la richiesta, verifica che il pulsante indichi **Caricamento…** e sia disattivato.
5. Attendi che le voci meno recenti vengano aggiunte sotto quelle esistenti.
6. Ripeti finché il comando non scompare. La pagina lo rimuove quando il server non restituisce un cursore successivo.

Il client web non offre un selettore della dimensione della pagina. Anche se l’API accetta un limite fino a 50, questa schermata richiede sempre il gruppo predefinito di 30. Caricare un’altra pagina è un’operazione di sola lettura: non segna gli elementi come letti né li rimuove.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identità dosya autenticata usata per verificare l’account proprietario della cronologia meno recente." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La cronologia delle notifiche segue l’utente autenticato, quindi verifica l’account se le voci attese appartengono a un altro. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Se manca la pagina successiva

Se **Carica altro** è assente, il risultato corrente non ha un cursore successivo. Se attendevi un elemento più vecchio, verifica prima se è stato rimosso, è scaduto, è bloccato da **Nell’app** o disattivato dal gruppo. Se il pulsante torna allo stato iniziale dopo un errore di connessione senza aggiungere nulla, ripristina la rete e sceglilo di nuovo; la pagina corrente resta visibile. Ricaricare ricomincia dalle 30 voci più recenti.

Il confronto del cursore usa data e ora e richiede record rigorosamente precedenti all’ultimo elemento restituito. Se la paginazione continua a saltare o ripetere una notifica identificabile, annota ora e titolo mostrati prima di contattare l’assistenza.

## Risultato previsto

Ogni selezione riuscita aggiunge una pagina cronologica meno recente sotto le notifiche attuali senza cambiarne lo stato di lettura. Dopo il risultato idoneo più vecchio, **Carica altro** non viene più mostrato.

## Guide correlate

- [Aprire la posta in arrivo delle notifiche dosya](/account/notifications-open-inbox)
- [Impostare le preferenze delle notifiche](/account/notification-preferences)
- [Risolvere i problemi delle notifiche](/troubleshooting/notifications)
