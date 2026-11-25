---
{
  "articleId": "hc-webhook-acknowledge-promptly",
  "locale": "it",
  "revision": 1,
  "title": "Confermare rapidamente la ricezione di un webhook",
  "summary": "Verifica la firma del webhook dosya sul corpo originale, salva l’evento in modo persistente e restituisci una risposta 2xx entro il limite di dieci secondi.",
  "category": "developers",
  "articleSlug": "webhook-acknowledge-promptly",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente esaminato localmente il 2026-10-14 rispetto a apps/api/src/lib/webhooks/sign.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/deliver.unit.test.ts, apps/api/src/lib/webhooks/retry.ts, apps/cron/src/index.ts, apps/help/src/content/articles/webhook-signature.md, apps/help/src/content/articles/webhook-create.md, apps/web/src/pages/integrations/webhooks.tsx. Il comportamento in produzione per “Confermare rapidamente la ricezione di un webhook” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "confermare rapidamente webhook",
    "affidabilità del ricevitore webhook",
    "guida dosya",
    "API spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "01184590b80c5b7b8174fa2243e09f34225ce42089dab600d3a5378beeff2d16"
}
---
dosya considera riuscita qualsiasi risposta HTTP 2xx. Il destinatario ha dieci secondi per verificare e confermare la richiesta: salva quindi i dati in modo persistente durante la richiesta e sposta il lavoro più lento a una fase successiva.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano la verifica del timestamp entro 300 secondi e della firma sul corpo originale, il salvataggio persistente, la risposta 2xx entro dieci secondi e Success." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>I quattro pannelli mostrano la verifica del timestamp entro 300 secondi e della firma sul corpo originale, il salvataggio persistente, la risposta 2xx entro dieci secondi e la conferma Success. <a class="workflow-map-full" href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Leggi i byte intatti della richiesta e l’intestazione `X-Dosya-Signature` prima di analizzare il JSON. Separa i valori `t=<unix-seconds>,v1=<hex>` e calcola HMAC-SHA256 con il segreto di firma dell’endpoint su `${t}.${rawBody}`.
2. Interpreta `t` come intero sicuro e rifiutalo se differisce di oltre 300 secondi dall’orologio del destinatario. Confronta poi il digest calcolato con `v1` mediante un’operazione a tempo costante. Una firma scaduta, malformata o non corrispondente non deve mettere il payload in coda.
3. Registra `X-Dosya-Event-Id`, `X-Dosya-Delivery-Id` e `X-Dosya-Event-Type`, poi salva in modo persistente l’evento originale verificato e il record di idempotenza del suo ID evento.
4. Restituisci una risposta 2xx vuota o priva di dati sensibili appena la transazione è confermata. Completa chiamate API successive, elaborazione multimediale, notifiche e altri effetti lenti in un worker dopo la conferma.
5. Mantieni l’intera richiesta sotto i dieci secondi. Un timeout, un errore di rete, un 3xx rimasto dopo l’unico reindirizzamento consentito da dosya o qualsiasi stato diverso da 2xx viene registrato come tentativo non riuscito.
6. In **Integrazioni → Webhook**, apri **Invii** e verifica **Completato**, lo stato della risposta e un tentativo. dosya conserva fino a 500 caratteri della risposta: non ripetere mai segreti o payload privati nel corpo di conferma.

Dopo un primo tentativo non riuscito, i nuovi tentativi sono previsti dopo 30 secondi, 2 minuti, 10 minuti, 1 ora e 6 ore. La scansione dei tentativi avviene ogni dieci minuti, quindi un tentativo può avvenire dopo il primo momento previsto.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per la conferma rapida di un webhook: pagina panoramica REST API di dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per la conferma rapida di un webhook: pagina panoramica REST API di dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Un invio valido viene accettato una sola volta in modo persistente e riceve una risposta 2xx entro dieci secondi. **Invii recenti** mostra **Completato**, mentre l’elaborazione lenta prosegue indipendentemente senza provocare nuovi tentativi.

**Le richieste valide scadono.** Sposta il lavoro dopo la conferma della coda persistente e controlla i timeout del proxy o della piattaforma; aumentare il lavoro del destinatario non cambia il limite di dieci secondi di dosya.

**La firma è diversa.** Calcola l’hash sui byte esatti ricevuti, inclusi gli spazi, invece che sul JSON serializzato di nuovo, e verifica con il segreto attuale dell’endpoint.

## Guide correlate

- [Verificare le firme webhook](/developers/webhook-signatures)
- [Controllare gli invii](/developers/webhook-deliveries)
