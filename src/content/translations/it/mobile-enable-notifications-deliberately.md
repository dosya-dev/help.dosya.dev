---
{
  "articleId": "hc-mobile-enable-notifications-deliberately",
  "locale": "it",
  "revision": 1,
  "title": "Attivare le notifiche sul dispositivo mobile in modo consapevole",
  "summary": "Attiva le notifiche push per l’account e il dispositivo fisico desiderati, allinea le impostazioni di dosya e del sistema e verifica la ricezione senza cambiare altri canali.",
  "category": "account",
  "articleSlug": "mobile-enable-notifications-deliberately",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 usando apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts, apps/mobile/src/notifications/remote.ts, apps/mobile/app/_layout.tsx e i test push. Non sono state attivate richieste del sistema né push in produzione.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "attivare notifiche sul dispositivo mobile consapevolmente",
    "configurazione mobile e dettagli sui permessi",
    "assistenza dosya",
    "archiviazione cloud sicura"
  ],
  "sourceRevision": 5,
  "sourceHash": "31753e553f3c0853ec8c3ea2d22829b356ec3c8f7604abb5a00b4de051eb6ef1"
}
---
Le notifiche sul dispositivo mobile richiedono due scelte indipendenti: il canale dosya **Notifiche push** per l’account e il permesso di notifica iOS o Android per questa app installata.

<figure class="help-screenshot"><a href="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp" alt="Configurazione delle notifiche mobile, dal canale dell’account al permesso del sistema operativo e a un test di ricezione controllato." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La notifica push arriva solo quando la preferenza dell’account, la registrazione del dispositivo e le regole degli avvisi del sistema sono coerenti. <a href="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. In **Impostazioni**, verifica l’email dell’account, poi scegli **Notifiche** sotto **Preferenze**.
2. Attendi il caricamento di **Impostazioni notifiche**. Sotto **Consegna**, osserva l’avviso attuale: **Con le notifiche in-app disattivate, non vengono consegnate notifiche di alcun tipo, né tramite email né tramite push.** In realtà il server valuta Email e Push separatamente; questo interruttore nasconde le righe delle notifiche e disattiva solo il canale nell’app.
3. Attiva **Notifiche push**. dosya salva prima il canale dell’account, poi chiede il permesso al sistema e registra il token Expo di questo dispositivo fisico sull’account corrente.
4. Alla richiesta del sistema, consenti le notifiche. Configura banner, suono, schermata di blocco o modalità di concentrazione nelle impostazioni del sistema; dosya non può ignorare queste scelte.
5. Lascia solo i gruppi di eventi desiderati sotto **Di cosa vuoi essere informato**. Usa un evento innocuo di un altro membro di prova, se disponibile, poi controlla la campanella e l’avviso sul dispositivo.

L’impostazione non dipende dal piano o dal ruolo nello spazio di lavoro. Vale per tutto l’account, ma un file o una pagina del team collegati a una notifica richiedono comunque l’appartenenza allo spazio di lavoro. I simulatori non ricevono push e restituiscono **Push: serve un dispositivo fisico.** Una build senza identità del progetto EAS restituisce **Push non configurato per questa build (manca l’ID progetto EAS).**

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Disponibilità di dosya su dispositivi mobili per il permesso push e la registrazione del dispositivo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Per le notifiche push remote sui dispositivi mobili è necessaria un’installazione supportata su un dispositivo fisico. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Quando dosya è in primo piano, la notifica push del server chiede al sistema di mostrare un banner e una voce nell’elenco delle notifiche con suono, senza impostare un badge sull’app. Android usa il canale **Notifiche** ad alta importanza. Le modalità di concentrazione, le impostazioni audio dell’app, i controlli della batteria o un permesso negato possono comunque impedire la visualizzazione.

## Risultato previsto

L’interruttore Push resta attivo dopo aver ricaricato le impostazioni, il dispositivo fisico è registrato sull’account corrente e un evento idoneo può apparire sia nell’elenco sia come notifica del sistema.

## Risoluzione dei problemi

**L’app mostra “Abilita le notifiche per dosya.dev nelle impostazioni.”** La preferenza dell’account potrebbe essere già salvata, ma il permesso del sistema è stato negato. Apri le impostazioni del dispositivo, consenti le notifiche di dosya, torna nell’app e disattiva e riattiva **Notifiche push** per registrare di nuovo il dispositivo.

**Non appare alcuna richiesta.** La richiesta appare per ogni installazione. Se il sistema non consente più di chiedere il permesso, cambialo nelle impostazioni del dispositivo. La registrazione automatica all’accesso segue una regola di richiesta unica e non ti interrompe ripetutamente.

**Un altro account riceve le notifiche push di questo telefono.** L’accesso associa un token esistente all’account corrente; l’uscita esplicita tenta di rimuovere la registrazione prima di cancellare i token. Esci, accedi di nuovo e verifica la scheda dell’account se l’instradamento sembra non aggiornato.

## Guide correlate

- [Scegliere la distribuzione dell’app supportata](/account/mobile-install)
- [Controllare il permesso di notifica del telefono](/account/mobile-permissions)
