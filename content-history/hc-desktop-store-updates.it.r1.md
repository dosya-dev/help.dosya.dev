---
{
  "articleId": "hc-desktop-store-updates",
  "locale": "it",
  "revision": 1,
  "title": "Installare un aggiornamento da un app store",
  "summary": "Aggiorna le installazioni Microsoft Store, Mac App Store o Snap tramite il rispettivo store, poi verifica la versione di dosya installata e lo stato della sincronizzazione.",
  "category": "desktop",
  "articleSlug": "desktop-store-updates",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/renderer/lib/store-surfaces.ts, apps/desktop/src/main/distribution.ts e apps/desktop/src/main/updater.ts. Esaminati i controlli dello store, il rilevamento del canale e la gestione degli aggiornamenti. Non sono stati aperti store di produzione né eseguite azioni in produzione.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "aggiornamenti desktop store",
    "ciclo di vita app desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 8,
  "sourceHash": "1643431a3d5223586f8f3813074cd8fe7a1b3ca04c4d5115e0b5412805df6aff"
}
---
Le installazioni Microsoft Store, Mac App Store e Snap sono gestite dallo store. In queste versioni dosya disattiva l’aggiornamento tramite download diretto, per evitare che due sistemi cerchino di sostituire la stessa installazione contemporaneamente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" alt="Procedura di aggiornamento desktop gestita dallo store per installazioni Microsoft Store, Mac App Store e Snap." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa l’azione dello store mostrata in Info dosya, poi torna a verificare la versione installata. <a class="workflow-map-full" href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Apri **Info dosya** e leggi **Canale** e **Versione** per verificare la versione installata. Le versioni Microsoft Store e Mac App Store mostrano un’azione per aprire la pagina degli aggiornamenti del rispettivo store; Snap non offre un’azione nell’app.
- Salva il lavoro aperto e attendi che i trasferimenti attivi finiscano prima di applicare un aggiornamento dello store.
- La distribuzione tramite store non richiede un piano dosya o un ruolo specifico nello spazio di lavoro. L’account dello store del sistema operativo, le regole dell’amministratore e i permessi del gestore dei pacchetti determinano se l’installazione è consentita.
- Non scaricare un programma di installazione diretto sopra la copia dello store. Le versioni dello store nascondono i controlli per l’aggiornamento diretto in **Profilo → Informazioni**.

## Procedura

1. In **Info dosya**, annota **Versione** e **Canale** visualizzati.
2. Per Microsoft Store, scegli **Open Microsoft Store**. dosya apre la pagina degli aggiornamenti dello store; cerca lì gli aggiornamenti e installa quello di dosya.
3. Per Mac App Store, scegli **Open Mac App Store**. dosya apre la pagina degli aggiornamenti dell’App Store; installa la versione disponibile di dosya con l’Apple ID proprietario dell’app.
4. Per Snap Store non c’è un pulsante per aprire lo store. Snapd aggiorna gli snap installati secondo una propria pianificazione. Per richiedere subito l’aggiornamento, esegui **snap refresh dosya** in un terminale con i permessi richiesti dal computer.
5. Attendi il completamento dell’operazione dello store o del comando snap, poi chiudi completamente e riapri dosya se la piattaforma non lo ha riavviato.
6. Riapri **Info dosya** e confronta il valore di **Versione** con quello annotato prima dell’aggiornamento.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Spazio di lavoro desktop dosya riaperto per verificare la versione fornita dallo store e la ripresa delle attività sui file." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Verifica la nuova versione in dosya e assicurati che lo spazio di lavoro e i trasferimenti previsti funzionino correttamente. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa gestisce lo store

Una versione dello store riporta internamente **store-managed**. I gestori di verifica degli aggiornamenti automatici, installazione e visualizzazione del file non eseguono operazioni e il sistema di aggiornamento non contatta il feed degli eseguibili di dosya. Le versioni Microsoft Store e Mac App Store possono aprire le pagine di aggiornamento; Snap usa snapd e non offre una pagina cliccabile.

Lo store controlla dimensione del download, tempi di distribuzione, richieste di approvazione, disponibilità del ripristino e l’eventuale blocco della versione da parte di un’organizzazione. dosya può mostrare la versione installata, ma non può accelerare una distribuzione ritardata dallo store.

## Risoluzione dei problemi

- Se la versione installata non è disponibile dopo l’operazione dello store, riavvia completamente dosya e controlla di nuovo **Info dosya** prima di presumere che l’installazione non sia riuscita.
- Se Microsoft Store o Mac App Store si apre senza un aggiornamento di dosya, aggiorna l’elenco degli aggiornamenti e verifica che lo stesso account dello store abbia installato l’app. Una distribuzione graduale potrebbe non essere ancora disponibile per quel dispositivo.
- Se **snap refresh dosya** segnala permessi insufficienti, eseguilo tramite la procedura amministrativa approvata per il computer. Non sostituire lo snap con un’AppImage, a meno che tu non voglia cambiare canale di distribuzione.
- Se la pagina mostra i controlli di download diretto, l’installazione è stata rilevata come **direct**. Usa la guida agli aggiornamenti diretti invece della procedura dello store.
- Se la versione cambia ma la sincronizzazione resta ferma, riapri lo spazio di lavoro interessato e diagnostica la sincronizzazione separatamente; l’installazione dallo store non modifica i file nel cloud.

## Risultato previsto

Lo store responsabile sostituisce il pacchetto dell’applicazione e Info dosya mostra la versione installata. I dati cloud esistenti restano nell’account. Il ripristino dell’aggiornamento segue le regole dello store. Conserva il lavoro locale non sincronizzato prima di sostituire il pacchetto.

## Guide correlate

- [Installare l’app desktop](/desktop/install-and-sign-in)
- [Diagnosticare la sincronizzazione desktop](/desktop/sync-issues)
