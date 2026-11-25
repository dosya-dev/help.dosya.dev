---
{
  "articleId": "hc-desktop-launch-login",
  "locale": "it",
  "revision": 1,
  "title": "Avviare dosya automaticamente dopo l’accesso",
  "summary": "Abilita dosya all’accesso al sistema operativo, verifica l’avvio nascosto su macOS o Windows e mantieni pronte le coppie di sincronizzazione senza riaprire l’app a mano.",
  "category": "desktop",
  "articleSlug": "desktop-launch-login",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminati dicitura dell’impostazione e registrazione dell’elemento di accesso in `apps/desktop/src/renderer/pages/SyncPage.tsx`, `main/ipc.ts` e `main/window-show.ts` il 2026-10-14. L’avvio in produzione non è stato provato.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "avvio desktop accesso",
    "ciclo di vita app desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "c57b16ce234b0f25f132364e4d4ecd3a1653c7035cc7d4bdbf2a9f018e560bb2"
}
---
Abilita **Avvia all’accesso** se il computer deve avviare dosya automaticamente dopo l’accesso dell’utente al sistema operativo. Su macOS e Windows l’avvio automatico è intenzionalmente nascosto, così la sincronizzazione può iniziare senza portare la finestra principale davanti alle altre app.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" alt="Mappa desktop per abilitare Launch at login e verificare l’avvio nascosto di dosya dopo un nuovo accesso." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Abilita l’elemento di accesso del sistema operativo nelle impostazioni dosya, prova un accesso e controlla Sync Overview. <a class="workflow-map-full" href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Prima di iniziare

- Accedi all’app desktop dosya e verifica che le coppie di sincronizzazione correnti siano quelle da eseguire su questo computer.
- Usa l’account del sistema operativo che richiede l’avvio. L’impostazione riguarda l’utente del computer, non lo spazio di lavoro dosya.
- La versione Mac App Store richiede macOS 13 o successivo. Le versioni macOS scaricate direttamente e quelle fuori dallo store Apple usano il normale helper di accesso.
- Salva il lavoro aperto prima di uscire per la verifica. Se i file sono in corso di modifica, valuta di mettere prima in pausa la sincronizzazione.

## Procedura

1. Apri **Sincronizzazione** nella barra laterale desktop, scegli **Impostazioni** e scorri fino a **App desktop**.
2. Attiva **Avvia all’accesso**. La descrizione sottostante indica **Avvia dosya automaticamente quando accedi**. L’interruttore si applica subito; il pulsante separato **Salva impostazioni** controlla valori di sincronizzazione come la concorrenza e non serve premerlo per registrare l’avvio.
3. Esci dalle impostazioni e riaprile. Verifica che l’interruttore sia ancora attivo. L’app rilegge lo stato dal sistema operativo, quindi se è spento la registrazione non è stata applicata.
4. Esci dalla sessione corrente del sistema operativo e accedi di nuovo. Su macOS e Windows non aspettarti l’apertura della finestra principale: l’elemento di accesso usa l’avvio nascosto.
5. Apri l’icona nell’area di notifica o barra dei menu e richiama dosya. Vai a **Sincronizzazione → Panoramica** e verifica che ogni coppia mostri lo stato previsto. **Sincronizzato**, **Sincronizzazione in corso**, **In pausa**, **Offline**, **In attesa**, **Richiede attenzione** e **Permesso richiesto** sono esiti distinti; l’avvio automatico non annulla pause o errori.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Spazio desktop dosya dopo l’avvio all’accesso, con la navigazione per aprire Sync Overview e controllare lo stato delle coppie." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Dopo l’accesso apri l’app nascosta in background e verifica lo spazio di lavoro desiderato prima di affidarti alla sincronizzazione automatica. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Risultato previsto

dosya si avvia una volta dopo l’accesso al sistema operativo. Su macOS o Windows rimane nell’area di notifica o barra dei menu finché non viene aperta. Le coppie attive esistenti diventano disponibili al motore di sincronizzazione, secondo modalità, permessi, preferenza batteria, rete ed eventuale pausa salvata. L’avvio automatico non crea coppie né sposta file da solo.

Disattivare **Avvia all’accesso** in seguito cambia solo i futuri accessi al computer. Non termina il processo corrente, non disabilita una coppia salvata, non revoca la sessione dosya né rimuove contenuti locali o cloud.

## Risoluzione dei problemi

**Avvia all’accesso non compare.** La versione Mac App Store non può registrare il servizio richiesto su macOS 12 e nasconde l’interruttore. Aggiorna il computer a macOS 13 o successivo oppure apri dosya manualmente dopo l’accesso.

**L’interruttore non resta attivo.** Il sistema operativo non ha indicato l’elemento di accesso come attivo. Controlla le impostazioni delle app di avvio o degli elementi di accesso e le regole del dispositivo, poi ripeti l’azione nell’app.

**La sincronizzazione resta in pausa dopo l’avvio.** Una pausa globale manuale persiste. Usa **Riprendi tutto**. Una sospensione temporizzata di 30 minuti, 1 ora, 4 ore o 8 ore riprende alla scadenza salvata; l’avvio non la annulla.

**L’app si apre in primo piano dopo l’accesso.** Nei percorsi macOS e Windows supportati, l’avvio all’accesso usa un segnale nascosto. Verifica che dosya sia stato avviato dall’elemento registrato e non da un’altra scorciatoia o programma di avvio.

## Guide correlate

- [Installare l’app desktop](/desktop/install-and-sign-in)
- [Diagnosticare la sincronizzazione desktop](/desktop/sync-issues)
