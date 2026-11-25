---
{
  "articleId": "hc-notifications-open-correct-workspace",
  "locale": "it",
  "revision": 1,
  "title": "Aprire una notifica nello spazio di lavoro corretto",
  "summary": "Apri una notifica in sicurezza quando esistono più spazi di lavoro, verifica il contesto attivo e risolvi i problemi se appartenenza o visibilità della risorsa sono cambiate.",
  "category": "account",
  "articleSlug": "notifications-open-correct-workspace",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminato localmente il 2026-10-14 rispetto a apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/workspaceStore.ts, apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/api/src/lib/notifications/query.ts e ai test di cambio dello spazio di lavoro. Nessuna risorsa in produzione è stata aperta.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "notifiche aprire spazio di lavoro corretto",
    "diagnostica invio notifiche",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "16aec278f836ce00da611c570bb7df492def43999a4629fad2bf58f85f2a8891"
}
---
La cronologia delle notifiche appartiene all’account, mentre file, team, condivisioni e permessi appartengono ai singoli spazi di lavoro. Verifica il contesto prima di agire quando i nomi si ripetono.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp" alt="Procedura per la risorsa della notifica: verifica identità dell’account, spazio di lavoro attivo, appartenenza attuale e percorso mobile supportato." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Anche le notifiche dell’intero account richiedono il contesto corretto dello spazio di lavoro prima di aprire una risorsa. <a href="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Controlla l’email collegata in Impostazioni o Profilo prima di aprire la notifica.
2. Leggi titolo e testo della notifica per trovare il nome di uno spazio di lavoro o di una risorsa. La casella non è filtrata in base allo spazio mostrato nell’intestazione.
3. Tocca il nome dello spazio di lavoro e scegli la voce prevista sotto **I tuoi spazi di lavoro**. Il telefono mostra **Cambio spazio di lavoro…** per due secondi mentre le query si aggiornano.
4. Torna alla notifica e apri l’azione supportata o la destinazione della riga.
5. Confronta il nome del file, del team o della condivisione con lo spazio scelto prima di modificare, scaricare o rimuovere un avviso specifico della risorsa.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identità del profilo dosya per collegare una notifica dell’account all’appartenenza allo spazio di lavoro." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Identità e contesto dello spazio di lavoro devono entrambi corrispondere prima di agire su una risorsa collegata. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

La mappatura dei percorsi mobile converte `/files/:id` nella schermata del file e supporta File, Condivisioni, Team, Spazi di lavoro, Profilo, Notifiche e la radice del Vault. Il percorso non concede accesso. Le API di destinazione verificano appartenenza attuale, confinamento alla cartella, blocchi, regole degli elementi nascosti e permessi del ruolo.

Scegliere lo stesso spazio di lavoro non produce effetti né mostra una schermata di transizione. Se non è salvato uno spazio attivo, l’app mostra e salva la prima appartenenza restituita; può essere quella sbagliata per una notifica da un altro spazio, quindi controlla il nome.

## Risultato previsto

La risorsa si apre nell’account e nello spazio di lavoro desiderati oppure l’accesso è rifiutato senza esporre contenuti di uno spazio a cui l’utente non può accedere.

## Risoluzione dei problemi

**La notifica apre un elenco di file diverso.** Controlla l’intestazione dello spazio di lavoro: le righe della casella dell’account possono riferirsi a un’altra appartenenza.

**Lo spazio di lavoro manca.** L’appartenenza potrebbe essere terminata o l’account attuale potrebbe essere sbagliato. Esamina **I miei spazi di lavoro** prima di richiedere un nuovo invito.

**Il percorso si apre ma l’elemento non è disponibile.** Potrebbe essere stato spostato, cestinato, nascosto, bloccato o eliminato definitivamente dopo la notifica. Chiedi a un proprietario attuale dello spazio di lavoro di verificarne lo stato.

## Guide correlate

- [Esaminare le impostazioni per notifiche tra spazi di lavoro](/account/notification-preferences)
- [Risolvere una discordanza dello spazio di lavoro della notifica](/troubleshooting/notifications)
