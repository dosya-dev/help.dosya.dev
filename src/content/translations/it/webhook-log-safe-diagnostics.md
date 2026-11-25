---
{
  "articleId": "hc-webhook-log-safe-diagnostics",
  "locale": "it",
  "revision": 1,
  "title": "Registrare la diagnostica webhook senza segreti",
  "summary": "Registra evento, invio, tipo, tempi e stato del webhook escludendo materiale di firma, dati privati del payload e segreti del ricevitore.",
  "category": "developers",
  "articleSlug": "webhook-log-safe-diagnostics",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente esaminato localmente il 2026-10-14 rispetto a apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/sign.ts, apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts. Il comportamento in produzione per “Registrare la diagnostica webhook senza segreti” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "registrare diagnostica webhook sicura",
    "affidabilità del ricevitore webhook",
    "guida dosya",
    "API spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ff1575297296b09a451d64121b95caa9676b1e3382882ea4ee16b923e6a7c6d6"
}
---
La diagnostica webhook deve spiegare un tentativo senza copiarne credenziali o dati privati. Questo conta soprattutto per `share.accessed`, il cui payload attuale contiene il token di condivisione valido.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano la scelta di identificativi webhook sicuri, l’oscuramento di payload e firma, una risposta senza dati sensibili e la ricerca dell’invio in dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano la scelta di identificativi webhook sicuri, l’oscuramento di payload e firma, una risposta senza dati sensibili e la ricerca dell’invio in dosya. <a class="workflow-map-full" href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Dopo aver verificato la firma, crea un record di log strutturato con `X-Dosya-Event-Id`, `X-Dosya-Delivery-Id`, `X-Dosya-Event-Type`, ora del ricevitore, esito della verifica e ID interno di correlazione o coda.
2. Escludi la chiave segreta di firma dell’endpoint, `X-Dosya-Signature` originale, materiale di autorizzazione e corpo completo della richiesta. I dati di caricamento ed eliminazione contengono ID e nomi di file; quelli di accesso alla condivisione includono `share_id` e un `token` utilizzabile da chi lo possiede.
3. Se un operatore ha bisogno del contesto del payload, consenti esplicitamente i campi non segreti per tipo di evento e oscura i valori prima di registrarli. Non affidarti a un serializzatore JSON generico che potrebbe inserire automaticamente nei log campi futuri.
4. Dopo la ricezione persistente, restituisci una conferma 2xx vuota o priva di dati sensibili. dosya conserva i primi 500 caratteri della risposta del ricevitore: il corpo può esporre dati in **Invii recenti** anche se i log dell’applicazione sono puliti.
5. In caso di errore, registra la classe dell’eccezione locale e l’ID di tracciamento interno invece del payload. dosya registra separatamente lo stato HTTP, un estratto limitato della risposta o l’errore di trasporto se non arriva risposta.
6. Apri **Integrazioni → Webhook → Invii** e correla un test controllato per tipo di evento, ora di creazione, stato, tentativi e prossimo tentativo. Verifica che né il log del ricevitore né l’anteprima della risposta in dosya rivelino segreti.

Ogni richiesta in uscita contiene anche `Content-Type: application/json` e `User-Agent: dosya-webhooks/1`. Sono informazioni utili sul trasporto, ma non autenticano un invio.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per registrare la diagnostica webhook senza segreti: pagina panoramica REST API di dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per registrare la diagnostica webhook senza segreti: pagina panoramica REST API di dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Gli operatori possono seguire un webhook da dosya al ricevitore usando gli identificativi di evento, invio e attività interna. I log e gli estratti delle risposte salvati omettono segreti di firma, token di condivisione, payload di file e altri contenuti riservati.

**Compare testo privato in Risposta.** Rimuovilo dal corpo della risposta del ricevitore, distribuisci la modifica ed evita di copiare l’estratto esistente in richieste di assistenza o chat.

**Un errore non ha stato HTTP.** Considera l’errore salvato come un problema DNS, TLS, di rete o di timeout e correlalo all’ID di tracciamento della piattaforma del ricevitore.

## Guide correlate

- [Verificare le firme webhook](/developers/webhook-signatures)
- [Controllare gli invii](/developers/webhook-deliveries)
