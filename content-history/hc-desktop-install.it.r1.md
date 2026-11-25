---
{
  "articleId": "hc-desktop-install",
  "locale": "it",
  "revision": 1,
  "title": "Installare l’app desktop e accedere",
  "summary": "Scarica l’app desktop per il tuo sistema operativo, accedi all’account esistente e controlla lo spazio di lavoro prima di configurare la sincronizzazione delle cartelle.",
  "category": "desktop",
  "articleSlug": "install-and-sign-in",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificati accesso e scelta dello spazio di lavoro nell’app desktop macOS 3.1.1 compilata localmente, con un’API reale isolata, il 2026-10-10. Esaminati screenshot reali di accesso e spazio di lavoro. Controllate le istruzioni ufficiali di download; installazioni Windows, Linux e store e accesso in produzione non eseguiti. Aspetto e testo ripetuto esaminati rispetto alle istruzioni e allo screenshot esistenti; migrazione: apps/help/scripts/rewrite-task-copy.mjs. Nessuna modifica al prodotto o alle immagini.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-modes",
    "hc-sessions"
  ],
  "keywords": [
    "app desktop",
    "installa",
    "scarica",
    "installazione macOS",
    "installazione Windows",
    "installazione Linux",
    "accedi",
    "spazio di lavoro"
  ],
  "sourceRevision": 2,
  "sourceHash": "c80287e49905ad97ac3203ffc5dff9a05ad5c215f7f0e97da59f96efeedb4cf9"
}
---
Scarica dosya dalla [pagina ufficiale di download desktop](https://dosya.dev/desktop/#downloads), installa il pacchetto per il tuo sistema operativo e accedi con il tuo account dosya. Dopo l’accesso, controlla il selettore degli spazi di lavoro in cima alla barra laterale prima di caricare file o aggiungere una cartella di sincronizzazione.

## Prima di iniziare

- Tieni a disposizione un account dosya e il metodo di accesso abituale. Se è attiva l’autenticazione a due fattori, prepara l’app di autenticazione o l’altro fattore richiesto.
- Controlla i requisiti correnti nella pagina di download. Versioni dei programmi di installazione, sistemi supportati e disponibilità negli store possono cambiare; usa le opzioni mostrate.
- Scegli una piccola cartella di esempio per la prima sincronizzazione. Installazione e accesso non associano automaticamente tutte le cartelle del computer.
- Se l’organizzazione controlla l’installazione del software, usa la sua procedura approvata.

## Procedura: scarica e installa

1. **Apri la sezione ufficiale di download.** Vai a [Get the app](https://dosya.dev/desktop/#downloads). La pagina sceglie un sistema operativo in base al browser; usa **Windows**, **macOS** o **Linux** se la scelta è errata.
2. **Scegli il pacchetto per questo computer.** Usa l’opzione di download o store mostrata per il sistema. Controlla architettura e requisiti invece di basarti solo sul nome del file.
3. **Installa l’app.** Su Windows, esegui il programma scaricato e segui le istruzioni. Su macOS, apri l’immagine disco, copia l’app in Applicazioni e aprila da lì. Su Linux, segui le istruzioni della pagina: un’AppImage richiede il permesso di esecuzione, un pacchetto Debian usa il programma di installazione del sistema. Un’installazione da store segue le istruzioni dello store.
4. **Controlla un avviso inatteso dell’installazione.** Verifica la provenienza e confronta il checksum SHA-512 seguendo **Checksum and requirements** nella pagina. Se la verifica fallisce, scarica una nuova copia dalla pagina ufficiale e smetti di usare il pacchetto non corrispondente.
5. **Apri dosya.** Segui le schermate introduttive o scegli **Salta l’introduzione** per arrivare all’accesso.

## Procedura: accedi e controlla lo spazio di lavoro

1. **Usa l’account esistente.** In **Bentornato**, inserisci **Email** e **Password**, poi scegli **Accedi**. Se usi un fornitore, scegli il pulsante **Continua con Google**, **Continua con GitHub** o **Continua con Apple** corrispondente e completa la procedura nel browser.
2. **Completa eventuali verifiche aggiuntive.** Segui la richiesta di autenticazione a due fattori se appare. Non creare un altro account per aggirare un fattore mancante; usa il metodo di recupero configurato o contatta l’assistenza.
3. **Controlla l’account.** Dopo l’accesso, nome ed email compaiono in fondo alla barra laterale. Verifica che appartengano all’account di cui vuoi usare i file.
4. **Controlla lo spazio di lavoro di destinazione.** Apri il nome in cima alla barra laterale per scegliere lo spazio desiderato. Uno spazio del team può avere permessi e limiti di spazio diversi da quello personale.
5. **Scegli la prossima attività.** Usa **File** per esplorare, **Carica** per un trasferimento manuale o **Sincronizzazione** per associare una cartella locale. Segui la guida alla sincronizzazione prima di aggiungere una cartella di lavoro importante.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sign-in-2026-10-10.webp">
    <img src="/screenshots/desktop-sign-in-2026-10-10.webp" alt="Schermata di accesso desktop con campi Email e Password, pulsante Sign in e opzioni di accesso tramite fornitore." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Il pulsante <strong>Sign in</strong> è sotto Email e Password. I pulsanti dei fornitori sono più in basso nella stessa schermata. <a href="/screenshots/desktop-sign-in-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-workspace-2026-10-10.webp">
    <img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Panoramica desktop dopo l’accesso con lo spazio Help guide samples in alto a sinistra e l’account di esempio in basso a sinistra." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Controlla lo <strong>spazio di lavoro in alto a sinistra</strong> e l’<strong>account in basso a sinistra</strong> prima di avviare un trasferimento. La barra laterale contiene Files, Upload e Sync. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Risultato previsto

Si apre la panoramica, la barra laterale mostra l’account corretto e il selettore degli spazi di lavoro mostra la destinazione desiderata. Apri **File** e verifica di riconoscere le cartelle. Se l’account è nuovo, è normale che l’elenco dei file sia vuoto.

Un accesso riuscito è il punto di partenza per la sincronizzazione. Aggiungi e verifica separatamente una coppia di cartelle; questi passaggi non selezionano alcuna cartella locale.

## Limitazioni

Gli screenshot mostrano l’app macOS corrente con un account di esempio temporaneo. Finestre di installazione e richieste di permesso variano tra piattaforme e origini. Per questa guida non sono stati provati l’accesso tramite fornitore e i programmi di installazione di tutti i sistemi operativi.

L’app richiede accesso alla rete per accedere all’account e usare il cloud. I trasferimenti di sincronizzazione dipendono anche dall’accesso allo spazio scelto e dallo spazio disponibile. La sincronizzazione desktop ordinaria e **Vault** sono procedure separate; scegliere una cartella di sincronizzazione non la rende una cartella Vault.

## Risoluzione dei problemi

**Il download è per il sistema sbagliato.** Scegli la piattaforma corretta in Get the app e verifica i requisiti di architettura prima di scaricare di nuovo.

**L’accesso viene rifiutato.** Verifica email e metodo abituale. Usa **Password dimenticata?** per un account con password. Se usi un fornitore, prova il suo pulsante. Segui le istruzioni a due fattori mostrate, se applicabili.

**L’accesso segnala un errore di connessione.** Verifica che il computer sia online e che VPN, proxy o firewall consentano le connessioni dosya. Controlla lo [stato del servizio](https://status.dosya.dev/) e riprova quando torna la connessione.

**La panoramica mostra file sbagliati.** Controlla email dell’account e selettore degli spazi di lavoro. Se manca uno spazio del team, chiedi al proprietario di verificare la tua appartenenza e i permessi.

**La procedura nel browser del fornitore termina ma l’app resta disconnessa.** Torna a dosya, verifica se il browser ha proposto di riaprire l’app e riprova dal pulsante di accesso. Condividi errore mostrato e sistema operativo con l’[assistenza](https://dosya.dev/contact/), senza password, codici di verifica o token di sessione.

## Domande frequenti

### Serve un nuovo account per desktop?

No. Usa lo stesso account che usi nell’app web.

### L’accesso carica le cartelle del computer?

No. Scegli i file da caricare manualmente o crea una coppia per una cartella locale specifica.

### Posso passare dai file personali a quelli del team e viceversa?

Usa il selettore degli spazi di lavoro. Ricontrollalo prima di configurare ogni coppia.

## Guide correlate

- [Configurare la sincronizzazione desktop](/desktop/sync-folder)
- [Scegliere la modalità di sincronizzazione desktop](/desktop/sync-modes)
- [Esaminare le sessioni attive](/account/sessions)
