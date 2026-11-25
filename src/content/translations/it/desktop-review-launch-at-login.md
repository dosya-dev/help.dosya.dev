---
{
  "articleId": "hc-desktop-review-launch-at-login",
  "locale": "it",
  "revision": 1,
  "title": "Verificare l’avvio all’accesso",
  "summary": "Controlla l’impostazione di avvio all’accesso nelle versioni desktop supportate, prova un accesso e verifica un’impostazione assente o rifiutata.",
  "category": "desktop",
  "articleSlug": "desktop-review-launch-at-login",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminati il supporto all’avvio e la gestione dello stato applicato in `apps/desktop/src/main/login-item.ts`, `ipc.ts`, `window-show.ts` e nei relativi test il 2026-10-14. Non è stato eseguito un ciclo di accesso in produzione.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "verifica avvio desktop all’accesso",
    "dettagli ciclo di vita app desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "21108d4aa1eddff11edddbfa541c56f4546f707149419af700cc349949ada9cf"
}
---
Controlla **Avvia all’accesso** se dosya si avvia inaspettatamente, non si avvia o sembra ignorare l’impostazione salvata. La preferenza appartiene all’account utente del sistema operativo. Non dipende dallo spazio di lavoro dosya attivo, dall’abbonamento o dal ruolo nello spazio.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp" alt="Procedura per leggere l’interruttore Launch at login, provare l’accesso al sistema operativo e confrontare il risultato applicato." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Controlla interruttore, distribuzione e risultato dell’avvio con un’unica prova di accesso controllata, prima di cambiare altre impostazioni desktop. <a href="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Prima di iniziare

- Apri **Sincronizzazione → Impostazioni** e cerca la sezione **App desktop**.
- Annota la distribuzione installata e la versione del sistema operativo. La versione del Mac App Store supporta questo interruttore su macOS 13 o successivo; lo nasconde su macOS 12 e quando non riesce a leggere una versione di sistema supportata.
- Completa o metti in pausa i trasferimenti importanti prima di disconnetterti dal computer. La disconnessione interrompe le operazioni in corso.
- Chiudi le finestre duplicate di dosya e verifica se un’altra voce di avvio creata manualmente nel sistema operativo avvia anch’essa l’app.

## Procedura

1. Leggi **Avvia all’accesso** e la relativa descrizione, **Avvia dosya automaticamente quando accedi**. L’interruttore mostra lo stato dell’elemento di accesso applicato dal sistema operativo, non solo quello di un file di preferenze locale.
2. Cambia una volta l’impostazione, attendi che il controllo si stabilizzi, quindi esci dalle impostazioni e riaprile. L’app chiede al sistema operativo di aggiornare l’elemento di accesso e rilegge lo stato applicato. Se il sistema rifiuta la registrazione, l’interruttore può restare disattivato.
3. Esegui una vera disconnessione dal sistema operativo e un successivo accesso. Chiudere e riaprire dosya non è una prova dell’elemento di accesso.
4. Su macOS o Windows, attendi alcuni secondi che l’app in background si inizializzi, poi apri dosya dalla sua icona nell’area di notifica o nella barra dei menu. Gli avvii all’accesso sono volutamente nascosti: macOS riporta `wasOpenedAsHidden`, mentre Windows registra l’argomento `--hidden`. La finestra principale non dovrebbe sottrarre il focus.
5. Su Linux e nelle distribuzioni esterne all’Apple Store, la registrazione usa il normale meccanismo di supporto di Electron. Il codice desktop rileva esplicitamente l’avvio nascosto su macOS e Windows: su Linux verifica quindi se dosya si avvia, senza presumere un comportamento identico nell’area di notifica.
6. Torna a **Sincronizzazione → Impostazioni**. Verifica che l’interruttore corrisponda ancora al risultato desiderato e controlla in **Panoramica** le coppie previste.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Panoramica desktop di dosya dopo una prova di avvio all’accesso, per verificare app e spazio di lavoro della sincronizzazione." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Dopo l’accesso al sistema operativo, apri l’app in background e verifica lo spazio di lavoro e gli stati delle coppie previsti. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Risultato previsto

Quando l’opzione è attiva su una versione supportata, dosya si registra una volta per l’account corrente del sistema operativo e si avvia all’accesso successivo. Su macOS o Windows l’avvio all’accesso resta nascosto finché non apri l’app dall’area di notifica o dalla barra dei menu. Disattivare l’interruttore rimuove l’avvio richiesto; non disconnette da dosya, non rimuove le coppie di sincronizzazione e non elimina file.

## Risoluzione dei problemi

**L’interruttore non è presente.** La versione Mac App Store in sandbox lo nasconde su macOS 12 o se la versione del sistema non è leggibile. Aggiorna macOS alla versione 13 o successiva, oppure avvia dosya manualmente. I permessi dello spazio di lavoro non fanno apparire il controllo.

**L’interruttore torna disattivato.** L’app mostra lo stato accettato dal sistema operativo. Controlla gli elementi di accesso e i criteri di sicurezza del sistema, poi riprova una volta. Non occorre reinstallare prima di aver escluso un rifiuto del sistema operativo.

**Sembrano avviarsi due copie.** Rimuovi collegamenti separati, attività pianificate o elementi di accesso aggiunti manualmente, quindi usa solo l’interruttore nell’app per la registrazione. Il controllo dello stato su Windows riconosce anche una vecchia voce di accesso dell’eseguibile, che può spiegare una configurazione precedente.

**dosya si è avviato senza mostrare una finestra su macOS o Windows.** È lo stato nascosto previsto per l’avvio all’accesso. Usa l’icona nell’area di notifica o nella barra dei menu, poi controlla gli errori nella panoramica della sincronizzazione.

## Guide correlate

- [Installare l’app desktop e accedere](/desktop/install-and-sign-in)
- [Verificare gli aggiornamenti desktop](/desktop/desktop-check-updates)
