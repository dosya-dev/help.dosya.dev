---
{
  "articleId": "hc-request-uploader-replace-rejected",
  "locale": "it",
  "revision": 1,
  "title": "Sostituisci un elemento rifiutato in una richiesta di file",
  "summary": "Rimuovi un elemento rifiutato prima del caricamento, aggiungi un file conforme che verrà caricato automaticamente e riprova i trasferimenti non riusciti senza reinviare i file già ricevuti.",
  "category": "sharing",
  "articleSlug": "request-uploader-replace-rejected",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente rispetto al comportamento del codice corrente il 2026-10-14; la distribuzione in produzione non è stata verificata. Fonti: src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts. Correzione circoscritta sul caricamento automatico verificata sul codice il 2026-10-22 rispetto a src/pages/upload-request/[token].astro (percorsi addFiles, start, render, annullamento e ricevuta), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts e test mirati delle richieste pubbliche. Le aggiunte accettate iniziano automaticamente, le righe attive mostrano percentuale e byte, l’annullamento rimuove le righe attive e Cancel all elimina quelle in attesa. Schermate storiche di preparazione e disponibilità e mappe del flusso esaminate visivamente; riferimenti obsoleti rimossi e immagini conservate riferite solo allo stato esaminato corrispondente. La data lastReviewed dell’intero articolo è invariata. Nessuna richiesta o caricamento eseguito in produzione.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "sostituire file rifiutato richiesta",
    "flusso caricamento richiesta di file",
    "assistenza dosya",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "aead5931afa83ad169765d9aebe62b67878a021b8311a04d1f49e5852cf72876"
}
---
Un file rifiutato non è mai stato caricato. Leggi il motivo, rimuovi la riga e aggiungi un file corretto; usa **Riprova** solo per un file che ha superato il controllo iniziale ma il cui trasferimento non è riuscito.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: leggi il rifiuto, rimuovi la riga non inviata, aggiungi un sostituto corretto e riprova solo un errore di trasferimento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Adatta il recupero allo stato dell’elenco: sostituisci un file rifiutato localmente o riprova una riga il cui trasferimento è già iniziato. <a class="workflow-map-full" href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Leggi il testo rosso sotto l’elemento. I messaggi del controllo iniziale includono **This file is empty**, **There is no slot left on this request**, il testo sull’estensione mancante o non consentita e il confronto esatto della dimensione per file.
2. Se la riga è rifiutata prima del caricamento, usa l’icona di rimozione. Gli elementi rifiutati non consumano posti nella richiesta né inviano byte, quindi rimuoverne uno non elimina nulla da dosya.
3. Prepara un sostituto che corregga la causa indicata: aggiungi un’estensione accettata, esporta contenuto non vuoto, riduci la dimensione del singolo file o chiedi al mittente di aumentare il limite di una richiesta piena.
4. Controlla il sostituto prima di aggiungerlo con il selettore di file o cartelle, trascinamento, appunti o comandi foto/fotocamera del dispositivo mobile. Un sostituto accettato inizia a caricarsi automaticamente. Non c’è un pulsante Upload separato. Verifica che la sua riga non mostri più **cannot be sent**, poi segui l’avanzamento.
5. Attendi la spunta di successo e la ricevuta del sostituto. I file completati in precedenza restano sopra il separatore con data e non tornano nella coda attiva.
6. Per una riga indicata come non riuscita dopo l’inizio del trasferimento, controlla la ricevuta e gli invii precedenti al ritorno prima di scegliere **Riprova** se l’esito è incerto. Nella stessa pagina ancora aperta, i nuovi tentativi per file grandi riusano la sessione ma riprovano ogni parte da 10 MiB dalla parte 1. Il server conferma i numeri di parte già registrati senza un altro caricamento nell’object storage. **Discard _filename_** tenta di interrompere la sessione e liberare il posto; né la rimozione locale né la risposta di interruzione garantiscono il recupero immediato del posto. Consulta la guida al caricamento per le sessioni completate e i casi di accesso scaduto.

## Risultato previsto

Il file non valido resta nel browser, il file sostitutivo viene caricato una volta e i file caricati in precedenza restano nell’elenco dei file ricevuti.

Un errore 403 sospende le righe rimanenti e apre **Your access timed out**; inserisci di nuovo la password della richiesta per continuare.
Se la connessione si interrompe durante il caricamento di un file piccolo, può apparire il messaggio **The connection dropped. Nothing was saved.** Il messaggio del client non prova che il server non abbia salvato nulla prima che la risposta andasse persa. Quando torni, controlla gli invii e chiedi al mittente di verificare la destinazione prima di riprovare se l’esito è incerto.

## Guide correlate

- [Carica in una richiesta](/sharing/request-upload)
- [Risolvi i problemi di una richiesta](/sharing/troubleshoot-file-request)
