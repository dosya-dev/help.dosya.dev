---
{
  "articleId": "hc-sdk-errors-retries",
  "locale": "it",
  "revision": 1,
  "title": "Gestire errori e nuovi tentativi negli SDK dosya",
  "summary": "Scopri quali richieste gli SDK JavaScript e Java ripetono al posto tuo, quali tipi di errore generano e come riprendere un caricamento interrotto a metà.",
  "category": "developers",
  "articleSlug": "sdk-errors-retries",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nel repository dosya-js (README.md, src/http.ts, src/errors.ts, src/types/common.ts, src/resources/{upload,remote-downloads}.ts) e in apps/sdk-java/{README.md,CHANGELOG.md}, apps/sdk-java/src/main/java/dev/dosya/sdk/DosyaClientOptions.java ed exception/*.java. Entrambi gli esempi sono stati controllati nei tipi o compilati con dosyadev 0.2.0 e dosya-java 0.3.0. I tempi dei nuovi tentativi con risposte 429 e 5xx reali della produzione non sono stati provati.",
  "related": [
    "hc-sdk-javascript-get-started",
    "hc-sdk-java-get-started",
    "hc-api-rate-limit-handling",
    "hc-api-errors-pagination",
    "hc-api-upload-idempotency"
  ],
  "keywords": [
    "sdk nuovi tentativi",
    "DosyaApiError",
    "DosyaApiException",
    "sdk limite di richieste 429",
    "riprendere caricamento sdk",
    "sdk timeout",
    "gestione errori sdk dosya"
  ],
  "sourceRevision": 1,
  "sourceHash": "5a4c1ae90d7d65d22b1bc7b9c1cf4ae6b59cfbec4761a9e368d596a6df41c391"
}
---
I due SDK ufficiali, `dosyadev` per JavaScript e `dosya-java`, gestiscono i problemi con le stesse regole. Ripetono una richiesta solo quando ripeterla non può cambiare il risultato, e in tutti gli altri casi ti restituiscono un errore tipizzato. Conoscere queste regole ti dice quali problemi deve ancora gestire il tuo codice.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano la regolazione dei nuovi tentativi, la cattura di un errore API, la ripresa di un caricamento interrotto e la registrazione dell’esito." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Una richiesta POST non riuscita non viene mai ripetuta in automatico, quindi un nuovo tentativo non può creare un secondo link di condivisione o webhook. <a class="workflow-map-full" href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa ripetono gli SDK al posto tuo

- **GET, HEAD, PUT e DELETE** vengono ritentate dopo un errore del server (5xx), un timeout o una connessione caduta. L’attesa raddoppia ogni volta, parte da 500 ms con una piccola variazione casuale e non supera mai 30 secondi. Per impostazione predefinita i nuovi tentativi sono tre, quindi al massimo quattro tentativi in tutto.
- **POST e PATCH** vengono ripetute solo dopo un 429 che contiene `Retry-After`. L’API lo invia prima di eseguire qualsiasi operazione, quindi la ripetizione è sicura.
- **Un 429 senza `Retry-After`** indica un limite del servizio, come un tetto giornaliero, e viene generato subito.
- **Un’attesa più lunga del ritardo massimo** non viene eseguita: l’SDK non aspetta e genera subito l’errore con il ritardo indicato, così può decidere il tuo pianificatore di processi.
- **Alcune chiamate non vengono mai ripetute,** come lo spostamento nel cestino, l’eliminazione definitiva, il ripristino e lo spostamento, perché un secondo tentativo potrebbe avere un effetto diverso.
- **I caricamenti** chiedono al server come si è concluso un tentativo non confermato prima di riprovare, così un file non viene salvato due volte.

## Tipi di errore

| JavaScript | Java | Significato |
|---|---|---|
| `DosyaApiError` | `DosyaApiException` | L’API ha risposto con uno stato di errore. |
| `DosyaTimeoutError` | `DosyaTimeoutException` | Un tentativo ha superato il tempo massimo e non restavano altri tentativi. |
| `DosyaNetworkError` | `DosyaNetworkException` | Non è arrivata alcuna risposta. |
| `DosyaUploadError` | `DosyaUploadException` | Un caricamento si è interrotto; contiene l’ID della sessione. |

La ripresa funziona per i file più grandi di 50 MiB, che viaggiano in parti. Salta le parti che il server ha già e rifiuta un file di dimensione diversa dall’originale. Un file più piccolo viene inviato con una sola richiesta, quindi dopo un errore avvii un nuovo caricamento: provare a riprenderlo genera un nuovo errore di caricamento.

Il tipo per il timeout è una sottoclasse del tipo di rete, quindi va catturato per primo. In Java sono tutte eccezioni non controllate ed estendono `DosyaException`. Un errore API espone lo stato HTTP, il messaggio dell’API, un codice leggibile dai programmi quando esiste (per esempio `version_conflict`, `folder_locked` o `quota`) e il ritardo prima di riprovare, in secondi.

```javascript
try {
  await client.upload.file({ workspaceId, fileName: "report.pdf", body });
} catch (err) {
  if (err instanceof DosyaUploadError) {
    // Only a multipart upload (over 50 MiB) can be resumed.
    await client.upload.resume(err.sessionId, body);
  } else if (err instanceof DosyaApiError) {
    console.error(err.status, err.code, err.errorMessage, err.retryAfter);
  } else if (err instanceof DosyaTimeoutError) {
    console.error("timed out after", err.timeoutMs, "ms");
  } else if (err instanceof DosyaNetworkError) {
    console.error("no response", err.cause);
  } else {
    throw err;
  }
}
```

```java
try {
    client.upload().file(UploadParams.fromPath(workspaceId, path));
} catch (DosyaUploadException e) {
    // Only a multipart upload (over 50 MiB) can be resumed.
    client.upload().resume(e.getSessionId(), UploadSource.ofPath(path));
} catch (DosyaApiException e) {
    System.err.println(e.getStatus() + " " + e.getCode() + " " + e.getRequestId());
} catch (DosyaTimeoutException e) {
    System.err.println("timed out after " + e.getTimeoutMs() + " ms");
} catch (DosyaNetworkException e) {
    System.err.println("no response: " + e.getCause());
}
```

## Passaggi

1. Imposta maxRetries, baseDelay e maxDelay sul client solo se i tempi predefiniti dei nuovi tentativi non vanno bene per il tuo processo.
2. Aggiungi una funzione onRateLimit per registrare quante richieste restano prima che il limite si azzeri.
3. Cattura per primo l’errore di caricamento e, per un file oltre 50 MiB, passa il suo ID di sessione alla ripresa insieme allo stesso file.
4. Leggi stato e codice di un errore API per decidere se correggere la richiesta o attendere.
5. Considera incerto l’esito di un timeout o di un errore di rete durante uno spostamento, uno spostamento nel cestino o un’altra modifica, e controlla l’elemento prima di ripetere l’operazione.
6. Registra stato e codice dell’errore e, in Java, l’ID della richiesta, mai la chiave API.

## Risultato previsto

Brevi interruzioni e limiti di richieste passano senza che il tuo codice se ne accorga, un caricamento grande interrotto riprende senza inviare di nuovo le parti già completate e ogni altro problema arriva al tuo gestore come uno dei quattro tipi di errore, con dettagli sufficienti per intervenire.

## Guide correlate

- [Iniziare con l’SDK JavaScript](/developers/sdk-javascript-get-started)
- [Iniziare con l’SDK Java](/developers/sdk-java-get-started)
- [Gestisci i limiti di richieste dell’API dosya](/developers/api-rate-limit-handling)
- [Gestisci errori e paginazione dell’API REST](/developers/api-errors-pagination)
