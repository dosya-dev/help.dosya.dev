---
{
  "articleId": "hc-notifications-preference-save-error",
  "locale": "it",
  "revision": 1,
  "title": "Correggere una preferenza di notifica che non si salva",
  "summary": "Rispondi a “Impossibile salvare” riprovando una singola impostazione di notifica, verificando la sessione attiva e confermando il valore con una nuova lettura dal server.",
  "category": "account",
  "articleSlug": "notifications-preference-save-error",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice esaminato localmente il 2026-10-14 rispetto a apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/api.ts, apps/api/src/pages/api/me/notifications.ts, apps/api/src/lib/notifications/groups.ts e ai test sugli errori delle preferenze. Nessuna impostazione di account in produzione è stata modificata.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "errore salvataggio preferenze notifiche",
    "impostazioni invio notifiche",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "77a62530a5016bb41ca937a9c0a8b3674a6e2ee3c2a77aa54edc65008c557cb3"
}
---
Una preferenza di notifica viene salvata solo dopo il successo della PUT autenticata. L’errore generico esatto su mobile è **Impossibile salvare. Riprova.**; il titolo dell’avviso web è **Impossibile salvare**.

<figure class="help-screenshot"><a href="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp" alt="Procedura per errore di salvataggio notifiche: caricamento iniziale, aggiornamento parziale autenticato, ripristino, nuova lettura e registrazione push." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>L’impostazione confermata dal server è il valore che resta dopo aver riaperto la pagina. <a href="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Verifica l’account collegato e riapri le impostazioni delle notifiche. Se la pagina mostra **Impossibile caricare le impostazioni delle notifiche.**, scegli **Riprova** prima di apportare modifiche.
2. Cambia un interruttore. Non usare una chiave API: `/api/me/notifications` richiede una sessione perché cambia il comportamento dell’account, non l’accesso ai file.
3. Se il valore torna indietro, ripristina la connessione e verifica che la sessione non sia scaduta. Poi riprova una volta lo stesso interruttore.
4. Esci dalla schermata e riaprila. GET restituisce lo stato effettivo del server per tutti i 14 gruppi, le opzioni di attivazione annidate e i tre canali.
5. Per un errore push, verifica separatamente il permesso del sistema operativo e il supporto del dispositivo fisico. Un errore di registrazione nativa può verificarsi dopo che il canale dell’account è già stato salvato.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Impostazioni di notifica nel profilo dosya per verificare una preferenza confermata dal server dopo un nuovo tentativo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riapri l’impostazione dell’account collegato dopo aver risolto il salvataggio non riuscito. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

L’endpoint ignora le chiavi sconosciute. Raggruppa le righe valide di preferenze e canali e registra un evento di controllo per l’aggiornamento del profilo. Le righe non presenti usano i valori predefiniti documentati: il valore ricaricato può quindi essere predefinito anziché una riga nel database, ma è comunque il comportamento usato per l’invio.

## Risultato previsto

L’interruttore conserva il valore dopo aver ricaricato le impostazioni e controlla le notifiche idonee successive. Il salvataggio non modifica file, condivisioni, ruoli dello spazio di lavoro o righe già presenti nelle notifiche.

## Risoluzione dei problemi

**La schermata resta sull’errore di caricamento.** Accedi di nuovo o controlla la connessione all’API, poi premi **Riprova**. La modifica non è disponibile finché non arriva l’elenco dal server.

**Il messaggio contiene un errore specifico del server.** Risolvi prima quella condizione; su mobile viene mostrato un `Error.message` invece dell’errore generico.

**Solo Push continua a non funzionare.** Il valore salvato non basta senza un token della piattaforma. Correggi il permesso del sistema operativo e cambia di nuovo Push su una build configurata su un dispositivo fisico.

## Guide correlate

- [Modificare le preferenze delle notifiche da zero](/account/notification-preferences)
- [Esaminare le notifiche di sicurezza](/account/security-notifications)
