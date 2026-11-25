---
{
  "articleId": "hc-api-errors-pagination",
  "locale": "it",
  "revision": 1,
  "title": "Gestisci errori e paginazione dell'API REST",
  "summary": "Elabora i risultati per pagina senza saltare file, classifica gli errori dell'API dosya in base allo stato e al corpo e ripeti solo le operazioni sicure.",
  "category": "developers",
  "articleSlug": "api-errors-pagination",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/api/src/middleware.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/paging.ts e src/pages/developer/api.astro. Stato produzione: il flusso rivisto di errori e paginazione non è ancora stato confrontato con risposte del servizio attivo.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API errori paginazione",
    "flussi file API REST",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "1fb18880cb47b46482b7657bc5d8b4260b6a916e90af7443f899ea4d2edab84b"
}
---
Un client affidabile distingue lo stato della paginazione, gli errori di autenticazione, i rifiuti di autorizzazione, i conflitti e i limiti temporanei. dosya non usa un token di continuazione per gli elenchi file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" alt="Quattro pannelli: richiesta della pagina 1, scorrimento fino a total_pages, classificazione degli errori tramite intestazioni e riconciliazione degli ID unici dopo tentativi sicuri." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli: richiesta della pagina 1, scorrimento fino a total_pages, classificazione degli errori tramite intestazioni e riconciliazione degli ID unici dopo tentativi sicuri. <a class="workflow-map-full" href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Modello di risposta

Le risposte JSON corrette includono normalmente `ok:true`. Gli errori usano normalmente `{ "ok":false, "error":"…" }`; quelli strutturati come `folder_locked` possono aggiungere campi. Conserva lo stato HTTP e l'intero corpo dell'errore nei log, senza dati sensibili.

`GET /api/files` usa `page` e `per_page`. L'oggetto `pagination` della risposta fornisce `page`, `per_page`, `total_files` e `total_pages`.

## Passaggi

1. Richiedi la pagina 1 con spazio di lavoro, cartella, filtro, ordinamento e `per_page` stabili, poi mantieni invariati questi valori della query durante l'esecuzione.
2. Elabora ogni file per `id`, salva il numero di pagina corrente e leggi `pagination.total_pages` dalla stessa risposta.
3. Incrementa `page` finché la pagina elaborata non coincide con `total_pages`; non cercare un cursore, una continuazione o un campo `next_page`.
4. Se la risposta non indica successo, registra stato, `error`, `Retry-After` e intestazioni dei limiti senza conservare la chiave bearer.
5. In caso di 429 o di 503 riprovabile, riprova dopo `Retry-After`; ripeti GET, HEAD o un tentativo documentato di parte multipart, ma controlla lo stato prima di ripetere una modifica.
6. Riconcilia gli ID file elaborati alla fine, lasciando visibili gli errori irrisolti invece di segnare l'intera pagina come completata.

## Regole su stato e tempi

Un 401 `Invalid or expired API key` richiede di verificare la credenziale o la scadenza. Un errore temporaneo nella ricerca di autenticazione restituisce invece 503 `Service temporarily unavailable` con `Retry-After: 5`. Un 403 può derivare da ambito, superficie, vincolo allo spazio di lavoro, ruolo, blocco o altra regola di accesso. Un 404 può celare intenzionalmente una risorsa nascosta o limitata. Un 409 segnala un conflitto di stato. Il corpo di un 429 riporta `Too many requests`.

La maggior parte delle risposte API espone `X-RateLimit-Limit`, `X-RateLimit-Remaining` e `X-RateLimit-Reset`. Il polling autenticato dell'elenco file ha un limite utente di 600 al minuto e passa comunque dal controllo IP di 600 ogni 60 secondi. Il traffico REST generale e l'inizializzazione dei caricamenti usano 300 al minuto per utente; un limite inferiore del piano o della chiave può intervenire prima.

Poiché la paginazione dei file usa offset, inserimenti ed eliminazioni durante la scansione possono spostare le pagine successive. Per un'esportazione stabile sospendi le modifiche concorrenti e, se non è possibile, elimina i duplicati per ID file.

## Risultato previsto

Ogni pagina numerata viene elaborata al massimo una volta nell'esecuzione, ogni ID file viene riconciliato e, prima di ripetere le richieste riprovabili, si attende il ritardo indicato dal server. I rifiuti permanenti restano gestibili.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="Riferimento per “Gestisci errori e paginazione dell'API REST”: selettore dei permessi della chiave API dosya con l'accesso concesso a un'integrazione." width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Gestisci errori e paginazione dell'API REST”: selettore dei permessi della chiave API dosya con l'accesso concesso a un'integrazione. <a href="/screenshots/api-key-permission-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Guide correlate

- [Guida rapida all'API REST](/developers/rest-api-quickstart)
- [Ambiti delle chiavi API](/developers/api-key-scopes)
