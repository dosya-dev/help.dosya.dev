---
{
  "articleId": "hc-unlock-file",
  "locale": "it",
  "revision": 1,
  "title": "Sbloccare un file protetto",
  "summary": "Apri un file cloud bloccato con la password attuale, gestisci il blocco dopo cinque tentativi e scopri come funziona l’accesso personale di un’ora.",
  "category": "files",
  "articleSlug": "unlock-file",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente esaminato il 2026-10-14 rispetto a apps/web/src/pages/files.tsx, apps/web/src/components/file-detail-panel.tsx, apps/api/src/pages/api/files/[id]/unlock.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/repo/repo-d1/files.ts, apps/api/src/lib/download-guard.ts e apps/api/src/pages/api/files/[id]/lock.ts. Verificati la richiesta e gli errori esatti, il limite per singolo isolate di cinque richieste in 900 secondi, il blocco persistente di 900 secondi al quinto errore, il token per utente di 3.600 secondi, la sostituzione dei token precedenti, i controlli su elementi nascosti e ambito della cartella e la distinzione tra accesso temporaneo e rimozione del blocco. Solo esame del codice locale; nessuna credenziale di produzione inserita.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "sbloccare file",
    "protezione file e cartelle",
    "guida dosya",
    "spazio di archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "b51f124f9ded1a9261e0b30cde5ddf78a0913bfe639e9dcd7cdcb49796fee5cf"
}
---
Aprire un file protetto da password crea un accesso temporaneo per il tuo account; non rimuove né indebolisce il blocco salvato. Il file deve anche essere visibile, rientrare nell’ambito della cartella assegnata e consentito dalla tua appartenenza allo spazio di lavoro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/unlock-file-workflow-map-2026-10-14.webp" alt="Procedura di sblocco con apertura della riga bloccata, richiesta della password, stati di errore e token di accesso personale di un’ora." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Apri il file previsto, invia una volta la password attuale e verifica che il visualizzatore o il pannello dei dettagli si apra con il tuo accesso temporaneo. <a class="workflow-map-full" href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Trova il file in **File** e fai clic sulla riga, sul nome o sull’azione del visualizzatore. Un file protetto da **Password** apre la finestra **Il file è bloccato** invece di mostrare l’anteprima o i dettagli.
2. Controlla il nome del file in **Inserisci la password per accedere a _nome file_**. Così eviti di inviare una password valida a un file dal nome simile in un’altra cartella.
3. Inserisci la password attuale in **Inserisci password**, poi scegli **Sblocca**. Una richiesta API vuota o composta solo da spazi viene rifiutata con `Password is required`.
4. Dopo la riuscita, prosegui verso la vista richiesta. dosya emette un token per utente e file valido 3.600 secondi, sostituendo ogni token precedente per lo stesso account e file.
5. Ricontrolla le operazioni sensibili prima di eseguirle. Lo sblocco temporaneo supera il controllo della password, ma download, modifica, condivisione, spostamento ed eliminazione restano soggetti alle proprie regole di ruolo, modalità di blocco e cartelle superiori.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Finestra di protezione dosya che distingue l’accesso Password dalle modalità Unlocked e View only." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’accesso temporaneo con password lascia il file in modalità **Password**; solo l’azione separata delle impostazioni di blocco può scegliere **Unlocked** e rimuovere la protezione. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il client web ricorda il token emesso nella sessione corrente della pagina File. Un aggiornamento o una nuova sessione del browser possono mostrare di nuovo la richiesta anche prima dello scadere dell’ora sul server, perché il client non possiede più la stringa del token. Alla scadenza, anche la successiva richiesta protetta richiede di nuovo la password. Gli altri membri non ricevono il tuo accesso.

Una password errata restituisce `Incorrect password` e cancella il campo. Prima di controllare lo stato salvato del file, un isolate Worker ammette al massimo cinque richieste per lo stesso file e IP in 900 secondi. Questo limite locale risponde con `Too many requests`, HTTP 429 e un’intestazione `Retry-After`; il suo contatore non è condiviso con altri isolate.

Le password errate incrementano separatamente un contatore persistente per file, indipendente dagli indirizzi IP e dal tempo trascorso. La quinta password errata imposta un blocco di 900 secondi restituendo ancora `Incorrect password`; le richieste successive che raggiungono questo controllo ricevono `Too many attempts, try again later.` Una password corretta, la sua sostituzione o la rimozione del blocco azzerano il contatore salvato.

`This file is not locked with a password` indica che la modalità è cambiata prima dell’invio. `File not found` può anche proteggere un file nascosto o un elemento fuori dall’ambito di un membro limitato a una cartella. `Access denied` indica che manca l’appartenenza allo spazio di lavoro. Un problema di connessione appare come **Impossibile raggiungere il server. Controlla la connessione e riprova.** e mantiene il valore inserito, così puoi riprovare quando torna la connessione.

Non confondere la voce del menu della riga **Sblocca** con questa richiesta di accesso. Per chi dispone di **Blocca file e cartelle**, quel menu apre le impostazioni di blocco e permette di scegliere **Sblocca** senza chiedere la password esistente. Rimuovere la modalità riguarda tutti i membri e fa rivalutare i controlli di condivisione e sincronizzazione; inserire la password riguarda solo la sessione temporanea del membro che la richiede.

## Risultato previsto

La vista richiesta si apre per il tuo account, la modalità resta **Password** e gli altri membri continuano a vedere il blocco. L’accesso termina dopo un’ora o quando il client perde il token, a seconda di quale evento si verifichi per primo.

## Guide correlate

- [Bloccare e nascondere file](/files/lock-and-hide)
- [Criteri dello spazio di lavoro](/workspaces/policies)
