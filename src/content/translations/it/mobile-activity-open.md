---
{
  "articleId": "hc-mobile-activity-open",
  "locale": "it",
  "revision": 1,
  "title": "Aprire l’attività dello spazio di lavoro su mobile",
  "summary": "Apri il registro di controllo dello spazio di lavoro su mobile se autorizzato, esamina i dettagli degli eventi e le pagine da 30 righe e scopri i filtri sulla privacy.",
  "category": "account",
  "articleSlug": "mobile-activity-open",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-14 con apps/mobile/app/activity.tsx, apps/mobile/src/activity/ActivityEntry.tsx, apps/mobile/src/activity/api.ts, apps/api/src/pages/api/activity.ts e apps/api/src/lib/paging.ts. Non è stato consultato alcuno spazio di lavoro o registro di controllo in produzione.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "aprire attività mobile",
    "attività e notifiche mobile",
    "assistenza dosya",
    "archiviazione cloud sicura"
  ],
  "sourceRevision": 5,
  "sourceHash": "d3d0b094fd3d8630494108b20aeda258e889a232ffe9d2fc786e1f2e412bd302"
}
---
Usa **Attività** per sapere chi ha eseguito un’azione nello spazio di lavoro, su quale risorsa e quando. Il feed riguarda l’intero spazio di lavoro e richiede `view_activity`; non è un registro personale del dispositivo.

<figure class="help-screenshot"><a href="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp" alt="Flusso Attività su mobile: scelta dello spazio di lavoro, pagine di eventi e dettagli di controllo espansi." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Apri un evento nella stessa vista per esaminare i campi che il ruolo corrente è autorizzato a ricevere. <a href="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Controlla il nome dello spazio di lavoro nell’intestazione dell’app mobile. Se non è quello giusto, apri il selettore e scegli lo spazio desiderato prima di continuare.
2. Apri **Impostazioni → Attività**. L’intestazione mostra inizialmente **Caricamento…**, poi il totale come **1 attività** o **N attività**.
3. Nella riga trovi autore, descrizione dell’azione, risorsa, tempo relativo ed eventuali indicatori, come un esito diverso da “successo”, origine mobile/CLI, coppia di nomi prima e dopo la rinomina, email, numero di file o identità “per conto di”.
4. Tocca la riga per espanderla nella stessa vista. Le etichette dei dettagli disponibili sono **Quando**, **Luogo**, **Dispositivo**, **Sorgente**, **Risultato**, **Risorsa**, **Account** e **Sessione**. **Quando** include la data e l’ora locali assolute e il tempo relativo.
5. Scegli **Carica precedenti** per ottenere la pagina successiva. L’app mobile richiede **30 righe di controllo per pagina**; il server accetta da 10 a 100 righe, ma questa schermata usa il valore predefinito.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Disponibilità dell’app mobile dosya, che mostra righe espandibili del registro dello spazio di lavoro." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il client mobile pubblicato offre Attività dalle Impostazioni ai membri autorizzati. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Proprietari e amministratori possono ricevere dettagli forensi sugli altri membri. Gli altri ruoli con accesso all’attività vedono tutti i propri campi, ma l’API rimuove IP sorgente, dispositivo/user agent, posizione, sessione, ID richiesta e metadati non approvati relativi agli altri membri. Vengono rimossi anche i nomi di file o cartelle che chi consulta non può aprire. Queste tutele della privacy operano sul server, non solo nell’interfaccia del telefono.

## Risultato previsto

L’evento autorizzato più recente appare per primo. Espandendo una riga puoi vedere solo i dettagli che questo account può ricevere. In uno spazio di lavoro inutilizzato appare **Non è successo ancora nulla qui.**

## Risoluzione dei problemi

**Compare “Not a member.”** Lo spazio di lavoro potrebbe essere stato rimosso, la tua appartenenza potrebbe essere terminata o il tuo account potrebbe essere limitato a una cartella. Scegli un altro spazio di lavoro valido o chiedi al proprietario di verificare l’appartenenza.

**Manca il nome di una risorsa o un campo forense.** Può essere intenzionale. I nomi delle risorse nascoste, bloccate o non raggiungibili vengono rimossi e chi non è proprietario o amministratore non riceve il contesto sensibile delle richieste degli altri membri.

**Il caricamento delle pagine si è fermato con un errore.** L’elenco conserva le pagine già caricate. Ripristina la connessione e premi **Riprova** sotto **Impossibile caricare di più. Riprova.**

## Guide correlate

- [Verificare l’accesso mobile prima di consultare il registro](/account/mobile-permissions)
- [Individuare le notifiche mancanti legate all’attività](/troubleshooting/notifications)
