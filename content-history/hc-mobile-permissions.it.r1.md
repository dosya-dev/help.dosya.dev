---
{
  "articleId": "hc-mobile-permissions",
  "locale": "it",
  "revision": 1,
  "title": "Gestire i permessi per foto e notifiche su mobile",
  "summary": "Imposta l’accesso alle foto completo, limitato o negato e controlla le notifiche su iPhone o Android senza modificare i file già salvati in dosya.",
  "category": "account",
  "articleSlug": "mobile-permissions",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Revisione del 2026-10-14 da apps/mobile/src/onboarding/permissions.ts, apps/mobile/src/onboarding/steps/PhotoAccessStep.tsx, apps/mobile/src/onboarding/steps/PermissionDeniedStep.tsx, apps/mobile/src/backup/scanner.ts, apps/mobile/app/(tabs)/backup.tsx, apps/mobile/app/notification-settings.tsx e apps/mobile/src/notifications/push.ts. Nessuna richiesta di permesso è stata testata su hardware fisico o con il servizio push di produzione. Controllo mirato dell’etichetta del canale il 2026-10-23: apps/mobile/src/notifications/groups.ts:7 usa common.label.inApp (In-app) per l’interruttore di consegna nell’elenco notifiche. Nessuna affermazione sulla consegna è cambiata.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-limited-photo-access",
    "hc-notification-preferences"
  ],
  "keywords": [
    "permessi dosya mobile",
    "accesso foto iPhone",
    "foto selezionate Android",
    "permesso copia di sicurezza foto cloud",
    "impostazioni notifiche push"
  ],
  "sourceRevision": 7,
  "sourceHash": "a9c0d64a2851e57aa8cc76be8b2f62427466565ab4cced8e35d17bc70c0fc67a"
}
---
Il sistema operativo del telefono decide se dosya può leggere le foto e mostrare notifiche. dosya applica poi i propri filtri della copia di sicurezza e le preferenze di notifica nell’ambito consentito. Nessuno dei due permessi dipende dal ruolo nello spazio di lavoro o da un piano a pagamento.

L’accesso alle foto può essere completo, limitato o negato: nel primo caso dosya vede tutta la libreria, nel secondo solo gli elementi scelti e nel terzo non può eseguire una scansione. iOS chiama l’accesso parziale **Limited**; Android 14 mostra **Select photos** e comunica a dosya lo stesso stato limitato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" alt="Flusso dei permessi: ambito delle foto, registrazione delle notifiche e ritorno a dosya per la verifica." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scegli un ambito nel sistema operativo, torna alla schermata dosya pertinente e verifica un’azione sicura. <a class="workflow-map-full" href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

### Impostare l’accesso alle foto

1. Apri dosya e scegli **Copia di sicurezza**.
2. Se non hai ancora deciso l’accesso, tocca l’azione di configurazione della copia di sicurezza e leggi **Attiva la copia di sicurezza delle foto**. Tocca **Continua** per aprire l’unica richiesta del sistema operativo usata nella configurazione iniziale.
3. Scegli l’accesso completo alla libreria per una copertura ampia della copia di sicurezza, l’accesso selezionato o limitato per un ambito più ristretto controllato dal sistema, oppure nega la richiesta se non vuoi che dosya legga la libreria.
4. Se l’accesso è negato, usa **Apri Impostazioni** nella schermata **Accesso alle foto disattivato**. Su iPhone segui **Settings → dosya.dev → Photos → Full Access**. Su Android segui **Settings → Apps → dosya.dev → Permissions → Photos and videos**.
5. Torna a **Copia di sicurezza**. dosya ricontrolla il permesso ogni volta che la scheda torna in primo piano.
6. Se l’elenco delle situazioni da verificare mostra **Accesso limitato alle foto** e **Solo foto selezionate. Tocca per consentire l’accesso completo in Impostazioni.**, toccalo per modificare l’ambito nel sistema.
7. Controlla **Impostazioni della copia → Cosa includere**. Il permesso di accesso alle foto rende disponibili gli elementi da esaminare; **Foto**, **Video**, **Cartelle**, **Inizia da** e **Ignora i file grandi** determinano comunque cosa dosya mette in coda.

### Impostare l’accesso alle notifiche

1. Apri **Impostazioni → Notifiche** in dosya.
2. Sotto **Consegna**, attiva **Notifiche push**. Su un telefono fisico, dosya chiede il permesso al sistema quando può ancora mostrare la richiesta, poi registra il token push del dispositivo sull’account attivo.
3. Se l’app mostra **Abilita le notifiche per dosya.dev nelle impostazioni.**, apri le impostazioni del sistema operativo e consenti le notifiche. Quando il sistema non permette più all’app di richiedere il permesso, l’interruttore dosya non può mostrare un’altra richiesta di sistema.
4. Imposta **Nell’app** per la campanella e l’elenco delle notifiche dosya. Email e push hanno interruttori di consegna e regole dei gruppi di eventi separati, quindi ciascun canale può continuare con **Nell’app** disattivato.
5. Sotto **Di cosa vuoi essere informato**, attiva i gruppi di eventi dosya che vuoi ricevere. Disattivare un gruppo principale di notifiche disattiva anche gli interruttori dei gruppi subordinati.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Schede delle piattaforme mobile che identificano le app iPhone e Android, i cui permessi sono gestiti dai rispettivi sistemi operativi." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Le diciture dei permessi variano per piattaforma; dosya legge lo stato risultante consentito, limitato o negato. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La scheda **Copia di sicurezza** conta solo i contenuti multimediali visibili in base al permesso di sistema e applica poi i filtri dosya al conteggio. Se le push sono consentite, **Notifiche push** resta attivo e il dispositivo fisico è registrato sull’account connesso. Negare uno dei due permessi non modifica i file già nel cloud.

## Cosa cambia e cosa resta

- Revocare l’accesso alle foto impedisce alle nuove scansioni di leggere la libreria; non rimuove le copie già caricate in uno spazio di lavoro.
- L’accesso limitato può far sembrare mancante una foto anche se **Foto** e la sua cartella sul dispositivo sono attivati nelle impostazioni della copia di sicurezza.
- Durante la prima sessione dopo l’accesso, l’app può chiedere una volta il permesso per le notifiche. Le sessioni successive riutilizzano la scelta già effettuata invece di chiedere a ogni avvio.
- La registrazione push non è supportata su un simulatore e mostra **Push: serve un dispositivo fisico.** Una build senza ID progetto EAS mostra **Push non configurato per questa build (manca l’ID progetto EAS).**
- Disattivare **Notifiche push** rimuove il token di quel telefono dal server usato per la consegna. Non disattiva i gruppi di notifiche stessi.
- Il permesso per i contatti viene richiesto separatamente dalla schermata Contatti; la configurazione iniziale delle foto non lo richiede.

## Risoluzione dei problemi

**La copia di sicurezza indica che l’accesso foto è disattivato.** Riapri dosya nelle impostazioni del sistema e verifica che la modifica sia salvata. Esci e torna a **Copia di sicurezza** per ripetere il controllo al ritorno in primo piano.

**Vengono contate solo alcune immagini.** Controlla **Accesso limitato alle foto** o la modalità foto selezionate di Android prima di cambiare i filtri dosya. L’app non può elencare gli elementi non accessibili nel sistema.

**L’interruttore push è attivo ma non arriva alcun avviso.** Verifica che il gruppo di eventi pertinente sia attivo, che il dispositivo sia ancora registrato e che il sistema consenta le notifiche. La registrazione push richiede un dispositivo fisico e Internet; **Nell’app** riguarda la campanella e l’elenco, non la consegna push.

**Il sistema operativo non mostra più una richiesta.** Usa il percorso manuale nelle impostazioni. dosya non ripete continuamente una richiesta di permesso che la piattaforma ha indicato come non più disponibile.

## Guide correlate

- [Configurare la copia di sicurezza delle foto mobile](/files/mobile-photo-backup)
- [Ampliare l’accesso limitato alle foto](/files/mobile-backup-limited-photo-access)
- [Scegliere le preferenze di notifica](/account/notification-preferences)
