---
{
  "articleId": "hc-suspicious-activity",
  "locale": "it",
  "revision": 1,
  "title": "Rispondere ad attività sospette nell’account",
  "summary": "Contieni un accesso o una modifica sconosciuti proteggendo l’email, cambiando la password, revocando sessioni e chiavi, controllando l’attività e contattando l’assistenza.",
  "category": "account",
  "articleSlug": "suspicious-activity",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificati il 2026-10-12 controlli correnti di password, sessioni, chiavi API, attività dello spazio di lavoro e assistenza privata rispetto all’app locale attuale e ai test automatici pertinenti. È una procedura di contenimento, non una garanzia di completezza forense. Aspetto e testo ripetuto verificati rispetto alle istruzioni e allo screenshot della guida; migrazione: apps/help/scripts/rewrite-task-copy.mjs. Nessuna modifica al comportamento o alle immagini. Correzione circoscritta verificata sul codice il 2026-10-23 rispetto a apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts e src/pages/contact.astro. Precisate, dove applicabili, propagazione della cache e conservazione delle credenziali collegate al richiedente; allineate le istruzioni sulla revoca web e sul contatto senza accesso e distinta la finestra TOTP di tre intervalli dalla tolleranza allo scarto dell’orologio. La data di revisione dell’intero articolo e le immagini mantengono l’ambito originale. Nessuna azione su account di produzione.",
  "related": [
    "hc-sessions",
    "hc-api-key",
    "hc-workspace-activity",
    "hc-contact-support"
  ],
  "keywords": [
    "attività sospetta",
    "account compromesso",
    "dispositivo perso",
    "revocare sessione",
    "ruotare chiave API",
    "incidente sicurezza"
  ],
  "sourceRevision": 3,
  "sourceHash": "e1097eb6903dc69f2f57cdeeeab9931bdc7ffcc2d459b334d2db03c0e0cdcd11"
}
---
Se un accesso, messaggio di reimpostazione password, azione API o modifica allo spazio di lavoro non ti è familiare, proteggi l’account da un dispositivo attendibile. Conserva dettagli utili senza ritardare il contenimento o esporre segreti.

## Prima di iniziare

- Usa un dispositivo attendibile e proteggi l’account email collegato a dosya.
- Annota ora, azione visibile e spazio di lavoro o risorsa interessati. Non copiare password, codici monouso, codici di recupero, segreti delle chiavi API o link privati.
- Se non riesci ad accedere, usa prima le guide di recupero della password e del secondo fattore.

## Passaggi: contenere l’accesso all’account

1. Cambia la password dosya da **Profilo → Password e 2FA**. Se sei escluso, richiedi una reimpostazione della password.
2. Verifica che l’autenticazione a due fattori sia attiva e sostituisci i codici di recupero se potrebbero essere stati esposti.
3. Apri **Profilo → Sessioni** e individua **Attuale**. La pagina web non ha un comando di revoca individuale; usa **Revoca tutte le altre sessioni** per terminare le altre credenziali conservando quella richiedente e le credenziali locali a essa collegate direttamente. Dopo il completamento dell’invalidazione della cache, aggiorna l’elenco e, se disponi di un altro dispositivo controllato, verifica lì il rifiuto con una nuova richiesta autenticata.
4. Apri **Profilo → Chiavi API**. Revoca prima le chiavi sconosciute o potenzialmente esposte, incluse quelle conservate su un dispositivo perso. Crea accessi sostitutivi solo per le integrazioni ancora attendibili; le cache di autorizzazione API possono mantenere brevemente il vecchio accesso durante l’invalidazione.
5. Controlla integrazioni e app IA collegate. Disconnetti quelle sconosciute.
6. Per ogni spazio di lavoro importante, apri **Attività** e filtra per ora, membro e azione pertinenti.
7. Controlla membri, link di invito, link di condivisione e richieste di file per accessi inattesi.
8. Contatta l’assistenza privata con evidenze oscurate se origine o impatto non sono chiari.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Elenco delle sessioni attive dosya con dispositivi attuali e altri dispositivi connessi e controlli per esaminare l’accesso." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Controlla prima i dispositivi connessi e revoca le sessioni che non riconosci. La revoca delle sessioni non sostituisce la rotazione delle chiavi API. <a href="/screenshots/sessions-review-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Elenco delle chiavi API dosya con credenziali nominate e controlli per esaminare e revocare l’accesso programmatico." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Controlla separatamente le chiavi API. Revoca e sostituisci ogni credenziale che potrebbe essere stata copiata dal dispositivo o servizio interessato. <a href="/screenshots/api-key-listed-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Dopo il completamento dell’invalidazione della cache, sessioni e credenziali revocate non autorizzano più nuove richieste. Gli accessi con password richiedono quella cambiata e un eventuale secondo fattore configurato continua ad applicarsi. I metodi di accesso OAuth collegati restano separati. Attività dello spazio di lavoro e stato attuale delle risorse offrono una vista limitata delle azioni registrate da includere nella richiesta di assistenza.

## Limiti dell’indagine

- La revoca delle sessioni non revoca le chiavi API e quella delle chiavi API non termina le sessioni del browser.
- Cambiare la password non annulla modifiche già completate a file, link, membri o impostazioni.
- Il registro attività conserva eventi e metadati supportati; non esamina il contenuto dei file né garantisce una ricostruzione forense completa.
- La posizione geografica IP può riflettere una VPN, un proxy, un operatore o un gateway aziendale.
- Le chiavi e lo stato di sblocco del Vault hanno limiti separati di recupero e distruzione.
- Non pubblicare mai evidenze dell’incidente che contengano URL privati, indirizzi IP o identificativi dell’account.

## Risoluzione dei problemi

**Non riesco ad accedere all’account.** Proteggi la casella email, reimposta la password e usa un codice di recupero salvato se è attiva la 2FA con app di autenticazione.

**Ho perso un dispositivo.** Da un dispositivo attendibile, revoca le altre sessioni e le chiavi potenzialmente esposte conservate sul dispositivo perso, disconnetti integrazioni sconosciute e controlla le attività recenti dello spazio di lavoro. Verifica che la credenziale revocata sia assente dall’elenco aggiornato; non è necessario provare il dispositivo perso.

**Si è aggiunto un membro sconosciuto.** Revoca i link di invito attivi, rimuovi il membro, controlla le modifiche a ruoli e cartelle e conserva le date e ore delle attività.

**File o impostazioni sono cambiati.** Usa la procedura appropriata di ripristino o amministrazione. Il registro attività non annulla da solo le modifiche.

**L’assistenza richiede evidenze.** Fornisci ora approssimativa, email dell’account, nome dello spazio di lavoro, azione, risultato ed eventuali ID di richiesta o sessione tramite [assistenza privata](https://app.dosya.dev/support). Tieni tutti i segreti fuori dalla richiesta.

## Guide correlate

- [Controllare le sessioni attive](/account/sessions)
- [Gestire le chiavi API](/developers/api-key)
- [Leggere attività e dettagli di controllo dello spazio di lavoro](/workspaces/activity)
- [Contattare l’assistenza con informazioni utili](/troubleshooting/contact-support)
