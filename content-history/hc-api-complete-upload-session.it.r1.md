---
{
  "articleId": "hc-api-complete-upload-session",
  "locale": "it",
  "revision": 1,
  "title": "Completa e verifica un caricamento API",
  "summary": "Carica ogni segmento multipart, completa la sessione una volta, recupera una risposta persa tramite lo stato e verifica in sicurezza il record del file restituito.",
  "category": "developers",
  "articleSlug": "api-complete-upload-session",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/api/src/pages/api/upload/[sessionId]/complete.ts, apps/api/src/pages/api/upload/[sessionId]/status.ts, apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts, apps/api/src/lib/upload/stale-multiparts.ts e apps/api/src/pages/api/billing/cron.ts. Stato produzione: il flusso di completamento rivisto non è ancora stato ricontrollato sul servizio attivo.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "completare sessione di caricamento API",
    "sessioni di caricamento API REST",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "5d2c18d1e0ec1d6cd4a7b2f4bfd9d54f4696d0c8cab27bc4484864716ccc500e"
}
---
Il completamento multipart trasforma le parti caricate in un record di file. Si applica solo se la creazione della sessione ha restituito un oggetto `resumable` non nullo; un piccolo caricamento con una sola PUT termina invece sull'URL di caricamento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano il controllo dei numeri delle parti caricate, l'invio del completamento multipart, il recupero di una ricevuta persa tramite lo stato e la verifica dell'ID file e dei byte restituiti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano il controllo dei numeri delle parti caricate, l'invio del completamento multipart, il recupero di una ricevuta persa tramite lo stato e la verifica dell'ID file e dei byte restituiti. <a class="workflow-map-full" href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima del completamento

Carica le parti su `PUT /api/upload/:sessionId/part/:partNumber`. I numeri delle parti iniziano da 1 e non possono superare `total_parts`. Prepara ogni corpo, tranne l'ultimo, con l'esatta dimensione `part_size` restituita; l'ultimo non deve essere vuoto e può essere più corto. La dimensione attuale è 10 MiB e nessun corpo può superare tale limite. Ripetere un numero di parte già accettato restituisce `already_uploaded:true` con l'ETag archiviato invece di inviare di nuovo i byte.

`GET /api/upload/:sessionId/status` riporta `status`, `size_bytes`, `part_size`, `total_parts`, `bytes_uploaded`, l'array numerico `uploaded_parts` e `has_multipart`. Il suo `file_id` rimane nullo fino al completamento riuscito.

## Passaggi

1. Recupera lo stato della sessione e confronta `uploaded_parts` con ogni numero da 1 a `total_parts`.
2. Reinvia solo le parti mancanti, rispettando la dimensione esatta `part_size` delle parti non finali e accettando `already_uploaded:true` come conferma del successo di un tentativo precedente.
3. Chiama `POST /api/upload/:sessionId/complete` senza corpo JSON dopo che tutte le parti richieste sono presenti.
4. Salva dalla risposta HTTP 201 `file.id`, `size_bytes` effettivo, `version`, `etag`, nome, estensione, tipo MIME, regione e ora di creazione.
5. Se perdi la risposta di completamento, richiedi lo stato prima di riprovare; `status:"complete"` e il suo `file_id` non nullo permettono di recuperare l'esito.
6. Esegui `GET /api/files/:fileId` con una credenziale abilitata alla lettura o verifica il risultato in dosya, poi confronta destinazione, nome file e numero effettivo di byte.

## Risposte al completamento

Un completamento multipart riuscito restituisce `content_hash:null` e `hash_verified:false`. Quel valore booleano significa che le parti assemblate non sono state confrontate con un digest del client; non indica una mancata corrispondenza del checksum.

dosya rifiuta una sessione sconosciuta con `Upload session not found`. Restituisce `No multipart upload in progress - upload at least one part first` se non esiste un multipart nello spazio di archiviazione e `Only X of Y parts uploaded. Upload remaining parts before completing.` per un insieme incompleto. Un completamento ripetuto restituisce 409 `Upload session is already complete`. Una richiesta di acquisizione scaduta può rispondere `Upload session is no longer active - start the upload again`.

Una sessione multipart in attesa, in caricamento o fallita diventa idonea alla pulizia dopo 24 ore senza attività; non è garantito un momento preciso per la rimozione. Una successiva inizializzazione può programmare la pulizia e il processo orario di fatturazione esegue un ciclo limitato per le sessioni basate su D1. Quelle basate su Durable Object dipendono dalla successiva attività dei membri; il ciclo di vita dello storage interrompe le sessioni multipart non completate sette giorni dopo l'avvio come tutela aggiuntiva.

Per gli spazi di lavoro basati su D1, il processo di fatturazione rimuove le righe delle sessioni completate e fallite dopo sette giorni: il recupero di una risposta persa tramite lo stato è quindi limitato a tale periodo. Il percorso di pulizia citato non stabilisce lo stesso periodo di conservazione per le sessioni basate su Durable Object; recupera subito una ricevuta persa finché la route di stato trova la sessione. Le righe in attesa hanno una soglia separata di 600 secondi nei percorsi di pulizia e uno slot di trasferimento della credenziale non rinnovato si ripristina dopo 15 minuti. Il completamento libera lo slot. La scrittura finale nello storage e nel database non può essere annullata tramite la sessione; la rimozione successiva usa il normale flusso di cestino e cancellazione definitiva dei file.

Un file attivo con lo stesso nome può essere adottato come nuova versione. Usa un nome di destinazione univoco se serve un file separato.

## Risultato previsto

Una risposta HTTP 201 identifica il file completato e riporta i byte conteggiati dalle parti caricate. Una successiva richiesta di stato restituisce `status:"complete"` e lo stesso identificatore del file.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per “Completa e verifica un caricamento API”: pagina REST API dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Completa e verifica un caricamento API”: pagina REST API dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Guide correlate

- [Carica tramite API](/developers/api-upload-file)
- [Guida rapida all'API REST](/developers/rest-api-quickstart)
