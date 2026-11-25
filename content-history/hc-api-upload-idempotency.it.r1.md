---
{
  "articleId": "hc-api-upload-idempotency",
  "locale": "it",
  "revision": 1,
  "title": "Usa le chiavi di idempotenza per i caricamenti API",
  "summary": "Proteggi i caricamenti in una richiesta con una chiave di idempotenza UUID v4, distingui le ripetizioni dalle operazioni in corso e rifiuta riutilizzi accidentali per byte diversi.",
  "category": "developers",
  "articleSlug": "api-upload-idempotency",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/api/src/pages/api/upload/file.ts, apps/api/src/lib/upload/idempotency.ts e apps/api/src/lib/upload/idempotency.unit.test.ts. Non sono stati creati caricamenti in produzione.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "idempotenza caricamento API",
    "sessioni di caricamento API REST",
    "assistenza dosya",
    "API per archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "dae4684e1ca9732a7e7890fdcd4af5d04df88fb91eeb2a021c10693462530d53"
}
---
L'idempotenza di dosya si applica alla route `PUT /api/upload/file` per il caricamento con una sola richiesta. Invia un valore UUID v4 in `X-Dosya-Idempotency-Key`; le route di sessione multipart prevedono la ripresa per numero di parte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano il collegamento di una chiave UUID v4, la conservazione della prima ricevuta 201, il riconoscimento di una ripetizione identica e l'arresto al riutilizzo della chiave." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma mostra il collegamento di una chiave UUID v4, la conservazione della prima ricevuta 201, il riconoscimento di una ripetizione identica e l'arresto al riutilizzo della chiave. <a class="workflow-map-full" href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Genera un nuovo UUID v4 per un singolo caricamento logico e conservalo con il processo fino alla verifica del risultato.
- Mantieni invariati spazio di lavoro, cartella, nome file originale e `Content-Length` nei tentativi: questi valori formano l'impronta della richiesta.
- Prima di abilitare i tentativi automatici, verifica che il corpo della richiesta possa essere inviato di nuovo.

## Passaggi

1. Crea un UUID v4 come `3fa85f64-5717-4562-b3fc-2c963f66afa6` e associalo al percorso locale di origine e alla destinazione prevista.
2. Invia `PUT /api/upload/file?file_name=report.pdf&folder_id=folder_id` con `Content-Length` esatto, chiave bearer, corpo e `X-Dosya-Idempotency-Key`.
3. Quando ricevi la risposta HTTP 201, conserva la ricevuta del file restituita. Il server conserva il record di idempotenza completato per 86.400 secondi, quindi un tentativo corrispondente può recuperare la risposta.
4. Dopo un errore di trasporto dall'esito incerto, ripeti la richiesta identica con la stessa chiave. HTTP 200 con `X-Dosya-Idempotent-Replay: true` significa che dosya ha restituito il risultato precedente senza creare un secondo file.
5. Se ricevi HTTP 409 con `Retry-After: 5`, un'altra richiesta corrispondente è ancora in corso. Attendi e riprova; la titolarità di un'operazione in corso abbandonata può essere assunta da un altro processo dopo 600 secondi.
6. Se ricevi 409 con codice `idempotency_key_reused`, fermati. La chiave era associata a spazio di lavoro, cartella, nome file originale o lunghezza dichiarata diversi; genera una nuova chiave solo per un caricamento logico davvero nuovo.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Panoramica per sviluppatori dosya con accessi ad API e SDK per usare chiavi di idempotenza nei caricamenti API." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica per sviluppatori fornisce i punti di accesso ad API e SDK citati in “Usa le chiavi di idempotenza per i caricamenti API”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il primo caricamento accettato restituisce 201. Una ripetizione identica restituisce lo stesso risultato logico con stato 200 e intestazione di ripetizione, mentre una richiesta con un'impronta diversa viene rifiutata senza creare dati dall'esito incerto.

## Risoluzione dei problemi

**Il corpo non può essere inviato di nuovo.** Salvalo in un file temporaneo prima di inviare la richiesta oppure disabilita i tentativi automatici.

**La risposta è 409 senza il codice di riutilizzo.** Rispetta `Retry-After: 5`; non creare una nuova chiave mentre l'operazione originale potrebbe ancora terminare.

**I byte del file sono cambiati ma la lunghezza no.** Usa `X-Dosya-Sha256` per verificare l'integrità e una nuova chiave di idempotenza per il nuovo caricamento logico.

## Guide correlate

- [Carica tramite API](/developers/api-upload-file)
- [Guida rapida all'API REST](/developers/rest-api-quickstart)
