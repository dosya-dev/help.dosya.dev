---
{
  "articleId": "hc-notifications-event-groups",
  "locale": "it",
  "revision": 1,
  "title": "Scegliere i gruppi di eventi da notificare",
  "summary": "Configura 14 gruppi di notifiche, due opzioni per eventi frequenti, valori predefiniti dei canali ed eventi obbligatori da una pagina delle impostazioni dell’account.",
  "category": "account",
  "articleSlug": "notifications-event-groups",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato il 2026-10-14 rispetto a apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/prefs.ts, apps/api/src/lib/notifications/logic.ts, apps/api/src/pages/api/me/notifications.ts e apps/web/src/pages/profile/notifications.tsx. Non è stato generato alcun evento in produzione né salvata alcuna preferenza utente.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "gruppi di eventi delle notifiche",
    "impostazioni di invio delle notifiche",
    "guida dosya",
    "archiviazione cloud sicura"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc3a09c2e896ee3d7d07f4e5d8d6f6f3924405ecb38608880bce6ff860eefbef"
}
---
dosya organizza circa 100 tipi di notifica dettagliati in 14 interruttori, così gli eventi correlati dell’account condividono una preferenza. La pagina mostra etichette e valori effettivi attuali del server e ogni clic salva solo la chiave modificata.

<figure class="help-screenshot"><a href="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp" alt="Scelta dei gruppi di eventi con categoria principale, nota obbligatoria e opzioni interne per l’attività sui file." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Gli interruttori dei gruppi controllano eventi correlati; le due opzioni per eventi frequenti di File activity richiedono un consenso separato. <a href="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## I 14 gruppi

- **Security and sign-in**: accessi, tentativi non riusciti e modifiche a password, email e autenticazione a due fattori.
- **Account**: eliminazione di account o spazio di lavoro, trasferimenti di proprietà e impostazioni dello spazio di lavoro.
- **Team and permissions**: inviti, appartenenza, ruoli e modifiche ai permessi.
- **Billing and storage**: pagamenti, piani, rinnovi e limiti di spazio.
- **File activity**: caricamenti, eliminazioni, versioni e blocchi dei file di tua proprietà.
- **Link condivisi**: visualizzazioni, download e scadenza dei link.
- **Richieste di file**: caricamenti ricevuti e scadenze imminenti.
- **Commenti**: nuovi commenti e risposte sui tuoi file.
- **Sync and backup**: errori, dispositivi fermi, conflitti e copia di sicurezza del telefono.
- **Imports and transfers**: importazioni dal cloud, download remoti e problemi di connessione.
- **Integrations and API**: chiavi API, credenziali S3 e stato dei webhook.
- **Support and legal**: risposte alle richieste, copyright e azioni di moderazione.
- **Product updates**: funzionalità, miglioramenti e suggerimenti.
- **Sistema**: manutenzione programmata e problemi del servizio.

Tutti i gruppi sono inizialmente idonei all’invio nell’app. Le email si applicano inizialmente a sicurezza, account, team, fatturazione, richieste, sincronizzazione, assistenza e sistema. Il push si applica inizialmente a sicurezza, fatturazione, sincronizzazione, assistenza e sistema. Il catalogo dell’evento può consentire meno canali e i tre interruttori generali **Canali di invio** possono disattivare un metodo per tutto l’account.

## Opzioni per eventi frequenti

Due tipi in **File activity** restano disattivati finché non li selezioni singolarmente:

- **Uploads to your workspace** invia al massimo un riepilogo per cartella ogni ora quando altre persone aggiungono file.
- **Daily activity summary** invia un messaggio al mattino con il numero di rinomine e spostamenti del giorno precedente.

I relativi interruttori secondari sono disabilitati quando **File activity** è spento. Riattivare il gruppo non abilita automaticamente le due opzioni interne.

## Passaggi

1. Apri **Profilo → Notifiche** e attendi che compaiano i gruppi forniti dal server.
2. Leggi la descrizione e l’eventuale nota in corsivo sugli elementi sempre attivi della categoria da modificare.
3. Cambia l’interruttore del gruppo. L’interfaccia si aggiorna subito mentre una richiesta salva il valore della sola chiave interessata.
4. Per **File activity**, attiva il gruppo prima di scegliere una delle opzioni interne.
5. Ricarica la pagina e verifica i valori effettivi restituiti dall’API dell’account.
6. Genera un evento innocuo nella categoria scelta e verifica che arrivi solo nei canali consentiti e attivi.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Profilo per verificare l’account a cui appartengono le scelte dei gruppi prima di cambiare gli interruttori." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Questi controlli sono preferenze dell’utente, indipendenti dal piano dello spazio di lavoro e dal ruolo del membro. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Messaggi obbligatori e salvataggi non riusciti

**Sempre attivo** sostituisce l’interruttore quando tutte le voci del catalogo nel gruppo sono obbligatorie. Se solo alcune lo sono, le voci facoltative seguono la tua scelta ma la pagina avvisa che alcuni messaggi non possono essere disattivati. Le email obbligatorie vengono inviate anche se il gruppo o il canale Email è spento; i messaggi push e nell’app obbligatori rispettano comunque l’interruttore generale del rispettivo canale.

Se un salvataggio viene rifiutato, dosya ripristina l’interruttore precedente e mostra **Impossibile salvare**. Quando torna la connessione riprova solo la riga interessata. Nessuna modifica alle categorie elimina le notifiche già nella posta in arrivo e ogni preferenza salvata può essere cambiata in seguito.

## Risultato previsto

I valori scelti per il gruppo e le opzioni interne restano salvati dopo l’aggiornamento. Le nuove attività facoltative seguono le regole di gruppo, tipo, catalogo e canale, mentre il comportamento obbligatorio rimane indicato accanto alla categoria interessata.

## Guide correlate

- [Impostare le preferenze di notifica](/account/notification-preferences)
- [Gestire le notifiche email](/account/email-notifications)
- [Controllare le notifiche di sicurezza](/account/security-notifications)
