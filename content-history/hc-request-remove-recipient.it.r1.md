---
{
  "articleId": "hc-request-remove-recipient",
  "locale": "it",
  "revision": 1,
  "title": "Rimuovi un destinatario da una richiesta di file",
  "summary": "Rimuovi un destinatario in sicurezza, scopri perché il link pubblico può ancora funzionare e conserva i file già caricati da quell’indirizzo.",
  "category": "sharing",
  "articleSlug": "request-remove-recipient",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/web/src/pages/file-requests.tsx; apps/desktop/src/renderer/pages/FileRequestsPage.tsx; apps/mobile/app/file-requests/[id].tsx; apps/api/src/pages/api/file-requests/[id]/recipients.ts; e apps/api/src/lib/repo/repo-d1/requests.ts. Il comportamento in produzione non è stato verificato.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "rimuovere destinatario richiesta",
    "gestire richiesta di file",
    "assistenza dosya",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "d80e8ed525533da0acee50664d4af0a5d2c2e3da53571238954b1c1341732bd6"
}
---
Rimuovere un indirizzo email elimina il record del destinatario e invalida il token di identità personalizzato. Non chiude la richiesta di file, non cancella i caricamenti completati da quella persona e non rende privato l’URL pubblico della richiesta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" alt="Mappa di rimozione, in modalità chiara e scura: controlla l’indirizzo, spiega il funzionamento del link, elimina la riga e verifica i file conservati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Controlla la conseguenza sull’accesso prima di eliminare la riga del destinatario, soprattutto quando la stessa richiesta pubblica accetta ancora caricamenti anonimi. <a class="workflow-map-full" href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Valuta se la rimozione è sufficiente

Rimuovi un destinatario quando vuoi eliminare un indirizzo dal monitoraggio degli inviti o impedire che il suo token personalizzato identifichi i caricamenti. Il vecchio invito contiene ancora l’URL pubblico della richiesta, che può essere aperto finché la richiesta è attiva. Senza un token destinatario riconosciuto, chi visita il link può caricare file in modo anonimo, rispettando la password e le regole sui file in vigore.

Per fermare tutti i nuovi invii, revoca la richiesta. Per lasciarla disponibile agli altri aggiungendo un segreto condiviso, imposta o cambia la password. Rimuovere una sola riga non garantisce che la persona non possa accedere a un link pubblico copiato altrove.

Puoi rimuovere i destinatari da web, desktop e mobile. L’app mobile mostra **Rimuovi destinatario?** e spiega che i file già caricati restano disponibili. Su web e desktop il cestino rimuove la riga senza mostrare la stessa schermata di conferma, quindi verifica prima l’indirizzo email.

## Passaggi

1. Apri la richiesta interessata e scegli **Destinatari**.
2. Confronta l’indirizzo email completo e controlla se lo stato è **In attesa** o **Caricato**. Se la persona ha caricato file, individua gli invii prima di rimuovere la riga.
3. Decidi se la richiesta pubblica deve restare attiva. Se nessuno deve aggiungere file, revocala invece di limitarti a rimuovere il destinatario.
4. Su mobile scegli la rimozione e conferma in **Rimuovi destinatario?**. Sul web o desktop scegli il cestino accanto all’indirizzo; la modifica è immediata.
5. Aggiorna il pannello dei destinatari e verifica che l’indirizzo email non sia più presente.
6. Controlla **Caricamenti** per assicurarti che i file precedenti siano ancora disponibili. La rimozione del destinatario non li elimina.
7. Se necessario, prova il vecchio invito personalizzato in un browser privato. Non dovrebbe più identificare quel destinatario, anche se la richiesta pubblica può ancora aprirsi se è attiva.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Elenco dei destinatari con email, stato in attesa o caricato e comando di eliminazione sulla riga." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Usa indirizzo e stato nel pannello per evitare di rimuovere l’identità sbagliata; la rimozione sul web non aggiunge un passaggio di conferma separato. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Permessi ed effetti permanenti

Per eseguire l’azione devi avere **View all shares**, oppure **View own shares** per una richiesta che hai creato; devi anche avere accesso all’ambito della cartella della richiesta. I proprietari e gli amministratori gestiscono normalmente tutte le richieste, i membri le proprie e i lettori nessuna. La rimozione dei destinatari non prevede una restrizione separata in base al piano.

L’eliminazione della riga del destinatario non può essere annullata. Aggiungere di nuovo lo stesso indirizzo crea una riga con un nuovo token personalizzato; non ripristina il vecchio token, l’orario di invio o lo stato di caricamento. dosya non notifica l’indirizzo rimosso.

I file già accettati restano nello spazio di archiviazione dello spazio di lavoro e conservano i record di caricamento. Eliminare un destinatario è quindi diverso dall’eliminare o ritirare un file. Restano invariati anche il titolo, il messaggio, la destinazione, la scadenza, la password, la regola sulle estensioni, la dimensione massima e il numero di posti rimanenti della richiesta.

## Risultato previsto

L’indirizzo scompare dal monitoraggio dei destinatari e il suo vecchio token non fornisce più un’identità verificata. I caricamenti precedenti restano nello spazio di lavoro e la richiesta pubblica continua ad accettare gli invii consentiti fino alla scadenza o alla revoca.

## Risoluzione dei problemi

**La persona rimossa può ancora aprire il link.** È normale se la richiesta pubblica è attiva. Revoca la richiesta per chiuderla per tutti, oppure imposta una password e condividi il nuovo segreto solo con chi deve caricare file.

**La riga riappare o la rimozione non è disponibile.** Ricarica la richiesta e verifica lo spazio di lavoro attivo. Devi avere i permessi per gestire le tue condivisioni o tutte le condivisioni e accedere all’ambito della cartella della richiesta.

**Hai rimosso l’indirizzo sbagliato.** Aggiungi di nuovo l’indirizzo email. Il nuovo destinatario riceve un nuovo URL personalizzato e parte con un nuovo stato; il token eliminato non può essere recuperato.

**I file sembrano mancanti dopo la rimozione.** L’eliminazione del destinatario non cancella i file. Controlla **Caricamenti** della richiesta, la cartella di destinazione originale, la visibilità degli elementi nascosti e il cestino. Un file eliminato separatamente può trovarsi nel cestino, ma la rimozione del destinatario non vi sposta i file.

## Guide correlate

- [Crea una richiesta di file](/sharing/file-request)
- [Gestisci una richiesta di file](/sharing/manage-file-request)
