---
{
  "articleId": "hc-desktop-check-updates",
  "locale": "it",
  "revision": 1,
  "title": "Verificare gli aggiornamenti dell’app desktop",
  "summary": "Verifica gli aggiornamenti della versione desktop scaricata direttamente, segui gli stati del download e installa in sicurezza su Windows, macOS e Linux senza perdere lavoro.",
  "category": "desktop",
  "articleSlug": "desktop-check-updates",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificati localmente apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/updater.ts, apps/desktop/src/main/update-install.ts e apps/desktop/src/main/update-install.test.ts. Esaminati comandi e stati correnti, controllo del lavoro non salvato prima dell’uscita, apertura manuale della posizione dell’AppImage su Linux, controlli all’avvio e ogni quattro ore e protezione dai riavvii ripetuti. Feed e programmi di installazione in produzione non sono stati avviati; nessuna azione in produzione.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "verificare aggiornamenti desktop",
    "ciclo di vita app desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 8,
  "sourceHash": "bca5e253f1b46da2512843e88eb7b1432ea507c076f5ac2472d9520e3b9b77ab"
}
---
Una versione dosya scaricata direttamente controlla il feed degli aggiornamenti automaticamente e su richiesta. Avvia un controllo manuale in **Profilo → Informazioni**. Le versioni degli store nascondono i comandi di aggiornamento diretto e si aggiornano tramite lo store.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" alt="Flusso di aggiornamento desktop scaricato direttamente: Check for updates, download, riavvio e verifica della versione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Segui lo stato dell’aggiornamento e installa solo quando i trasferimenti attivi raggiungono un punto sicuro. <a class="workflow-map-full" href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Apri **Profilo → Informazioni**. Verifica il nome dell’app e **Versione {version}** corrente prima di cercare un aggiornamento.
- Salva il lavoro nell’editor e lascia terminare caricamenti, download e modifiche di sincronizzazione prima di riavviare. L’aggiornamento è disponibile per gli utenti che hanno effettuato l’accesso, indipendentemente dal piano e non richiede un ruolo nello spazio di lavoro.
- La procedura riguarda le versioni scaricate direttamente su Windows, macOS e Linux. Le versioni degli store nascondono i comandi nell’app; consulta la guida al canale per Microsoft Store, Mac App Store o Snap.
- Mantieni l’accesso di rete a **api.dosya.dev**. L’app pacchettizzata programma un controllo del feed 5 secondi dopo ogni avvio. Fuori dalla protezione dai riavvii ripetuti, controlla anche ogni 4 ore mentre è in esecuzione.

## Procedura

1. In **Profilo → Informazioni**, scegli **Cerca aggiornamenti**. Lo stato diventa **Verifica…**.
2. Se è disponibile un aggiornamento, lo stato mostra **Download in corso: {percent}%**. Attendi il completamento del download.
3. Su Windows o macOS, verifica di aver salvato il lavoro nell’editor, poi scegli **Installa e riavvia** e segui la conferma sul lavoro non salvato. All’avvio dell’installazione compare **Installazione della versione {version} in corso. dosya si riaprirà tra poco.**; l’app si chiude, installa e si riavvia.
4. Su Linux AppImage, scegli **Mostra file scaricato**. Lo stato spiega che la versione scaricata va installata manualmente. Sostituisci l’AppImage attiva, conserva il permesso di esecuzione e avvia la nuova.
5. Dopo la riapertura, torna a **Profilo → Informazioni** e verifica che **Versione {version}** mostri la versione desiderata. Controlla che le coppie di sincronizzazione siano tornate allo stato previsto.
6. Se lo stato indica **Hai già la versione più recente**, non serve riavviare. Se mostra **Impossibile aggiornare: {message}**, annota il messaggio prima di riprovare.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Spazio di lavoro desktop dosya usato dopo il riavvio per verificare la versione installata e la sincronizzazione ripresa." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Dopo l’installazione, riapri lo stesso spazio di lavoro e verifica versione dell’app e stato della sincronizzazione. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Stati, tempi e protezioni

In **Profilo → Informazioni**, il comando di aggiornamento può mostrare **Cerca aggiornamenti**, **Verifica…**, **Download in corso: {percent}%** o **Installa e riavvia**. L’area di stato riporta **La versione {version} è pronta per l’installazione**, **Hai già la versione più recente** o **Impossibile aggiornare: {message}**. Linux mostra **Mostra file scaricato** e spiega che l’installazione è manuale. Questa pagina non offre un elenco della cronologia delle versioni.

Prima del riavvio su Windows o macOS, l’app controlla il lavoro non salvato nell’editor. La richiesta offre **Continua a modificare** o **Esci comunque**; scegli **Continua a modificare** e salva prima di riprovare. Se una finestra blocca ancora l’installazione, un controllo dopo 15 secondi può forzarne la chiusura. Linux rende disponibile l’AppImage scaricata per la sostituzione manuale invece di usare questa procedura di installazione con riavvio.

La protezione dai riavvii ripetuti esamina gli avvii recenti. Se tre avvii precedenti sono ancora entro 30 secondi, l’avvio successivo disabilita download e installazione automatici e sopprime solo il controllo ricorrente ogni quattro ore; resta il controllo cinque secondi dopo l’avvio. Dopo 60 secondi di funzionamento stabile il registro viene azzerato. È più sicuro diagnosticare manualmente che riavviare ripetutamente una versione con errori.

## Risoluzione dei problemi

- **Impossibile aggiornare: {message}** include il testo dell’errore dell’aggiornamento. Verifica l’accesso di rete al feed, annota il messaggio e riprova una volta.
- Se **Installa e riavvia** non compare, attendi lo stato pronto. Le versioni degli store nascondono i comandi di aggiornamento diretto.
- Su Linux scegli **Mostra file scaricato**, sostituisci l’AppImage attiva, conserva il permesso di esecuzione e avvia il nuovo file prima di eliminare il precedente.
- Per informazioni sulle versioni, usa il link **Note di rilascio** per aprire dosya.dev/changelog.

## Risultato previsto

Una versione scaricata direttamente riporta **Hai già la versione più recente** o scarica l’aggiornamento per la piattaforma installata. Windows e macOS installano e riaprono la nuova versione; Linux rende disponibile l’AppImage per la sostituzione manuale. **Profilo → Informazioni** consente la verifica finale della versione.

## Guide correlate

- [Installare l’app desktop](/desktop/install-and-sign-in)
- [Diagnosticare la sincronizzazione desktop](/desktop/sync-issues)
