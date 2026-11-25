---
{
  "articleId": "hc-webdav-remount-safely",
  "locale": "it",
  "revision": 1,
  "title": "Smonta e riconnetti WebDAV in sicurezza",
  "summary": "Completa le scritture WebDAV in corso, smonta il volume dosya dal client o dal sistema operativo e riconnettiti senza duplicare i montaggi o perdere dati.",
  "category": "integrations",
  "articleSlug": "webdav-remount-safely",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/listing-cache.ts e apps/api/src/pages/webdav/[...path].ts. Nessun volume montato dal sistema operativo è stato smontato in produzione.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "rimontaggio sicuro WebDAV",
    "dettagli affidabilità connessione WebDAV",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9fa84c2cd7d1e3a4759cc401794e1d025839795cc2b90cba433606dc59d1802f"
}
---
Smontare il volume mentre un client invia ancora byte con PUT può lasciare l'applicazione locale nell'incertezza sull'esito della scrittura. dosya verifica il Content-Length dichiarato, l'eventuale checksum, la quota, le regole, i blocchi e le precondizioni prima di registrare il file o la versione finale. Attendi quindi la risposta di completamento del client e verifica prima la destinazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: sospendi la sincronizzazione e chiudi i file aperti dal volume, verifica le scritture completate, smonta normalmente e riconnettiti una volta allo spazio di lavoro verificato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: sospendi la sincronizzazione e chiudi i file aperti dal volume, verifica le scritture completate, smonta normalmente e riconnettiti una volta allo spazio di lavoro verificato. <a class="workflow-map-full" href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il rimontaggio cambia la connessione del client, non il contenuto di dosya. Può cancellare lo stato degli elenchi nel client o sostituire un indirizzo, ma non risolve una chiave revocata, un rifiuto legato al ruolo, un vincolo errato allo spazio di lavoro, un blocco dei contenuti o un caricamento non riuscito.

## Passaggi

1. Sospendi i processi di sincronizzazione e non avviare altre operazioni sul volume. Chiudi i documenti aperti direttamente dal volume montato, così le app non effettueranno altri salvataggi in background durante lo smontaggio.
2. Attendi che caricamenti e download non siano più attivi, in attesa, in fase di ripetizione o in conflitto. Prima di continuare, verifica le scritture recenti in dosya **File**, controllando lo spazio di lavoro, la cartella, il nome e la dimensione esatti.
3. Annota l'indirizzo del montaggio con la sua etichetta e l'email dell'account, senza annotare la password della chiave API. Verifica che l'ID `ws_…` appartenga allo spazio di lavoro a cui intendi riconnetterti.
4. Usa la normale azione **Scollega**, **Eject** o **Unmount** del client WebDAV o del sistema operativo. Non forzare la chiusura del client, a meno che la sua procedura di recupero indichi che la connessione è già chiusa.
5. Verifica che il vecchio volume sia scomparso e che nessun processo segnali ancora un trasferimento attivo. Se il sistema operativo indica che il volume è occupato, individua il file o il processo aperto invece di forzare la rimozione.
6. Riconnettiti una sola volta con l'indirizzo verificato e la chiave corrente, apri **All** o la radice vincolata e controlla un file noto e l'elemento scritto di recente. Rimuovi eventuali connessioni salvate duplicate dopo che il montaggio corretto è stabile.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Panoramica WebDAV di dosya con il titolo dell'unità di rete, l'indirizzo di montaggio con etichetta e la fase Browse usata dopo la riconnessione." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Panoramica WebDAV di dosya con il titolo dell'unità di rete, l'indirizzo di montaggio con etichetta e la fase Browse usata dopo la riconnessione. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Se il rimontaggio restituisce 401, rimuovi o sostituisci le credenziali Basic non aggiornate. Un 403 indica restrizioni legate a chiave, condizione, spazio di lavoro, appartenenza, ruolo o vista intelligente. Un 423 deriva da contenuti protetti; una directory non aggiornata può richiedere un aggiornamento e un’attesa fino a 60 secondi per via della cache del server.

Se l'esito di un caricamento era incerto prima dello smontaggio, esamina le versioni e la dimensione in byte prima di caricarlo di nuovo. Ripetere una PUT su un nome esistente può creare una nuova versione corrente, quindi conserva il file sorgente locale finché non conosci lo stato sul server.

## Risultato previsto

Il volume originale è stato disconnesso correttamente e non ha riferimenti attivi. Un solo montaggio verificato è riconnesso allo spazio di lavoro previsto e i file noti e l'eventuale elemento scritto di recente compaiono nei percorsi previsti. Non hai ripetuto inutilmente la scrittura per capire se fosse arrivata a destinazione.

## Guide correlate

- [Connettiti con WebDAV](/integrations/webdav)
- [Risolvi gli errori di blocco e permesso WebDAV](/integrations/webdav-lock-permission-errors)
