---
{
  "articleId": "hc-notifications-always-on",
  "locale": "it",
  "revision": 1,
  "title": "Capire le notifiche dosya sempre attive",
  "summary": "Identifica i tipi di notifica obbligatori, scopri quali interruttori di gruppo e canale ignorano e verifica perché le email obbligatorie possono comunque arrivare.",
  "category": "account",
  "articleSlug": "notifications-always-on",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminato localmente il 2026-10-14 rispetto a apps/api/src/lib/notifications/logic.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/catalog.ts, apps/api/src/lib/notifications/prefs.ts, apps/mobile/app/notification-settings.tsx e ai test della logica delle notifiche. Nessuna preferenza in produzione è stata modificata.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "notifiche sempre attive",
    "impostazioni invio notifiche",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "96f5f29d01ed8af2699ecef4816e287318df2b3f818d6d8981b193f29acf340c"
}
---
Alcune voci del catalogo notifiche sono obbligatorie perché dosya deve conservare prova dell’invio di informazioni critiche su account, sicurezza, fatturazione o moderazione. L’API delle impostazioni identifica i gruppi che le contengono.

<figure class="help-screenshot"><a href="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp" alt="Procedura nelle impostazioni delle notifiche per riconoscere gruppi interamente o parzialmente obbligatori e il comportamento dei canali." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le note sulle notifiche sempre attive identificano i messaggi che possono ignorare la disattivazione di un gruppo, comprese le email obbligatorie. <a href="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Apri **Impostazioni → Notifiche** su mobile o **Profilo → Notifiche** sul web.
2. Leggi la nota di ogni gruppo. Un gruppo composto interamente da voci obbligatorie mostra **Sempre attivo** invece di un interruttore. Un gruppo misto indica **Some messages in this group are always sent and cannot be switched off.**
3. Regola separatamente gruppi o canali facoltativi. Una voce obbligatoria ignora l’interruttore del proprio gruppo.
4. Mantieni un indirizzo email valido nell’account per la posta obbligatoria. Le email obbligatorie ignorano l’interruttore del canale Email e riguardano, per esempio, modifiche della password, pagamenti non riusciti, eliminazione programmata dell’account o rimozione di contenuti.
5. Per l’invio push e nell’app, gli interruttori dei canali si applicano anche alle voci obbligatorie. Disattivare questi canali può sopprimerne la copia, mentre le email obbligatorie restano recapitabili.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Riferimento al profilo account dosya per le impostazioni delle notifiche e i controlli dei messaggi obbligatori." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Lo stato sempre attivo proviene dal catalogo del server per l’account collegato. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

La regola “sempre attiva” si applica ai tipi di notifica, non a ogni messaggio di un gruppo. Team, condivisione e integrazioni possono contenere voci obbligatorie insieme a quelle facoltative: un gruppo disattivato può quindi produrre ancora le sole voci obbligatorie. Il server restituisce questo profilo dinamicamente; i client non mantengono un elenco fisso proprio.

## Risultato previsto

Le impostazioni distinguono i gruppi interamente obbligatori, parzialmente obbligatori e facoltativi. I messaggi facoltativi seguono le scelte di gruppo e canale, mentre le email obbligatorie possono arrivare indipendentemente dall’interruttore generale Email.

## Risoluzione dei problemi

**È arrivato un messaggio da un gruppo disattivato.** Controlla l’oggetto e la nota del gruppo. Potrebbe essere un tipo obbligatorio che ignora intenzionalmente il filtro del gruppo.

**Una notifica push obbligatoria non è arrivata.** Il carattere obbligatorio non prevale su Push disattivato, rifiuto del sistema operativo o dispositivo non registrato. Leggi la casella o l’email e correggi a parte la registrazione.

**Non c’è un interruttore accanto a un gruppo.** **Sempre attivo** è lo stato del controllo per un gruppo interamente obbligatorio; non è un errore di caricamento.

## Guide correlate

- [Configurare gli argomenti facoltativi accanto agli avvisi obbligatori](/account/notification-preferences)
- [Esaminare le notifiche di sicurezza](/account/security-notifications)
