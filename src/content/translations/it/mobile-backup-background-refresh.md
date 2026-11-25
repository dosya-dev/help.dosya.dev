---
{
  "articleId": "hc-mobile-backup-background-refresh",
  "locale": "it",
  "revision": 1,
  "title": "Ripristina la copia di sicurezza mobile in background",
  "summary": "Ripristina la copia cloud automatica se dosya non procede in background controllando impostazioni, regole di rete, alimentazione e caricamenti iPhone a schermo bloccato.",
  "category": "files",
  "articleSlug": "mobile-backup-background-refresh",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificati nel codice locale corrente regole della copia automatica, registrazione delle attività in background, trasporto iOS a schermo bloccato, messaggi di stato e avvisi il 2026-10-14.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "copia di sicurezza mobile in background",
    "copia di sicurezza cloud automatica",
    "caricamento foto in background",
    "copia di sicurezza iPhone bloccato",
    "copia di sicurezza Android in background"
  ],
  "sourceRevision": 2,
  "sourceHash": "d7a8aebd4f48d5eb71e9fa4a187e359686b0bed3ec6f1a92f81e7c1c7f1b6ff0"
}
---
La copia di sicurezza mobile automatica viene eseguita quando hai effettuato l’accesso a dosya, **Copia di sicurezza automatica** è attiva e il dispositivo rispetta le regole di rete e alimentazione scelte. Il sistema operativo decide quando eseguire le attività in background, quindi l’avanzamento può avvenire a intervalli invece che subito dopo ogni foto.

<figure class="help-screenshot"><a href="/screenshots/mobile-background-backup-map-2026-10-14.webp"><img src="/screenshots/mobile-background-backup-map-2026-10-14.webp" alt="Mappa delle impostazioni per copia automatica, rete, alimentazione e schermo bloccato su iPhone." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mappa dell’interfaccia: la copia automatica dipende dalle regole di rete e alimentazione scelte; iPhone aggiunge Carica a schermo bloccato. <a href="/screenshots/mobile-background-backup-map-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

1. Apri dosya e scegli **Copia di sicurezza**.
2. Controlla lo stato intorno all’anello di avanzamento e gli elementi nella sezione che richiede attenzione.
3. Se vedi **In attesa del Wi-Fi**, connettiti al Wi-Fi oppure apri **Impostazioni → Impostazioni della copia** e disattiva **Solo Wi-Fi**.
4. Se lo stato indica l’attesa del caricabatterie, collega l’alimentazione o disattiva **Solo durante la ricarica**.
5. Se appare **Copia in pausa**, tocca quella riga o il pulsante della copia. Un avvio manuale annulla la pausa salvata e riprova gli elementi in coda.
6. Verifica che **Cosa includere** comprenda almeno una cartella del dispositivo e i tipi di foto o video desiderati.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Pagina mobile di dosya sulla copia automatica delle foto e sulla disponibilità da mobile." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La copia di sicurezza mobile dosya è progettata per proseguire dopo la configurazione; la pagina Copia di sicurezza resta il riferimento per pause e avanzamento. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Ripristina la copia in background

Apri **Impostazioni → Impostazioni della copia** e verifica:

- **Copia di sicurezza automatica** è attiva.
- **Solo Wi-Fi** corrisponde alla rete che stai usando.
- **Solo durante la ricarica** corrisponde allo stato di alimentazione del telefono.
- Su iPhone, **Carica a schermo bloccato** è attivo se vuoi che il servizio di trasferimento nativo in background gestisca i caricamenti preparati mentre il telefono è bloccato.

Su iPhone, lascia dosya tra le app recenti e collega il telefono all’alimentazione se la prima copia di sicurezza è di grandi dimensioni. Quando sono attivi processi nativi in background, la pagina segnala il caricamento in background. La chiusura forzata può impedire all’app di essere eseguita normalmente in background.

Su entrambe le piattaforme, controlla le impostazioni del sistema operativo per dosya se l’attività in background è stata limitata. Consenti le attività e accesso ai dati in background e rimuovi le restrizioni della batteria che sospendono esplicitamente dosya. I nomi dei controlli variano in base al produttore e alla versione del sistema operativo.

## Esegui una prova controllata

1. Aggiungi una nuova foto non riservata a una cartella inclusa.
2. Apri dosya, torna a **Copia di sicurezza** e tocca una volta il pulsante della copia di sicurezza.
3. Attendi che inizi la scansione o il caricamento dell’elemento, poi esci da dosya senza chiuderlo forzatamente.
4. Riapri l’app e controlla il conteggio della copertura e l’attività più recente.

La prova riesce quando il nuovo elemento è contrassegnato come caricato e resta disponibile nello spazio di lavoro dosya attivo. Se funziona solo mentre l’app è visibile, ricontrolla i permessi di background del sistema operativo e l’interruttore iPhone **Carica a schermo bloccato**.

## Risoluzione dei problemi

La batteria scarica può impedire l’avvio automatico. Anche la perdita della connessione, il limite di archiviazione dello spazio di lavoro, la revoca dell’appartenenza o la mancanza del permesso di caricamento possono interrompere la copia. dosya mostra le pause dovute a errori gravi nella pagina Copia di sicurezza e può inviare una notifica **Copia di sicurezza in pausa**. Apri la notifica, correggi la causa indicata e riprova una volta manualmente.

## Risultato previsto

Un nuovo elemento di prova si carica dopo che l’app lascia il primo piano; la pagina Copia di sicurezza non mostra più pause per regole o errori gravi.

## Limiti e dettagli importanti

Il sistema operativo controlla i tempi esatti in background. dosya può preparare e registrare attività in background, ma non può promettere un’esecuzione immediata dopo ogni nuova foto.

## Guide correlate

- [Riprovare gli elementi della copia non riusciti](/files/mobile-backup-retry-failed)
- [Risolvere i problemi della copia in background](/troubleshooting/mobile-background-backup)
