---
{
  "articleId": "hc-webhook-retry-idempotency",
  "locale": "it",
  "revision": 1,
  "title": "Ritentare gli invii webhook in sicurezza",
  "summary": "Crea un'idempotenza transazionale basata sull'ID evento per i sei tentativi dosya, così le richieste ripetute cambiano lo stato a valle una sola volta in sicurezza.",
  "category": "developers",
  "articleSlug": "webhook-retry-idempotency",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/lib/webhooks/health.ts. Il comportamento in produzione per “Ritentare gli invii webhook in sicurezza” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "webhook tentativi idempotenza",
    "operazioni per sviluppatori",
    "guida di dosya",
    "API spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "3858bd66015c64ab553cf58ef56cde34bd9bd2e41c841e013b099279e8a3e588"
}
---
I tentativi ripetuti sono normali, quindi il ricevitore deve poter eseguire un evento più volte in sicurezza. L'identificativo stabile dell'evento dosya è l'ID evento; un ID invio identifica un record di tentativo e può cambiare nel reinvio manuale.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la registrazione transazionale dell'ID evento, un effetto a valle, la conferma dopo il commit e la gestione dei sei tentativi dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano la registrazione transazionale dell'ID evento, un effetto a valle, la conferma dopo il commit e la gestione dei sei tentativi dosya. <a class="workflow-map-full" href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Verifica `X-Dosya-Signature` rispetto al corpo grezzo e richiedi la corrispondenza tra `X-Dosya-Event-Id` e `id` nel corpo prima di avviare la transazione.
2. Inserisci l'ID evento in una tabella di idempotenza con vincolo di unicità nella stessa transazione che applica la modifica a valle. Conserva stato di elaborazione e riferimento sicuro al risultato per il recupero.
3. In caso di conflitto della chiave univoca, leggi il risultato confermato e restituisci 2xx senza ripetere la modifica. Non usare `X-Dosya-Delivery-Id` come unica chiave perché **Invia di nuovo** ne assegna una nuova.
4. Conferma il lavoro persistente prima di rispondere. Un arresto del ricevitore prima del commit consente un nuovo tentativo sicuro; confermare separatamente effetto e relativo marcatore crea un intervallo in cui il tentativo successivo può duplicare lo stato.
5. Prova una volta il percorso di errore. dosya invia un primo tentativo e, se l'errore persiste, ne pianifica altri cinque dopo 30 secondi, 2 minuti, 10 minuti, 1 ora e 6 ore; il controllo può avvenire dopo ciascuna scadenza.
6. Lascia riuscire il nuovo tentativo ed esamina **Invii**. Conferma un solo risultato, un ID evento condiviso, il numero di tentativi e **Operazione completata** senza ulteriori tentativi pianificati.

Qualsiasi 2xx termina i tentativi. Una risposta non 2xx, un errore di rete, un reindirizzamento non consentito o un timeout di dieci secondi incrementa gli errori consecutivi della destinazione webhook; 15 errori disattivano automaticamente la destinazione.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per “Ritentare gli invii webhook in sicurezza”: panoramica API REST di dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Ritentare gli invii webhook in sicurezza”: panoramica API REST di dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Le richieste ripetute per lo stesso evento creano il singolo risultato previsto a valle oppure restituiscono il risultato confermato. I tentativi restano osservabili senza diventare ulteriori operazioni.

**L'effetto è avvenuto due volte.** Sposta registrazione dell'idempotenza e modifica in un unico confine atomico, poi correggi i duplicati esistenti prima di reinviare l'evento.

**Un evento problematico viene ritentato ripetutamente.** Metti in quarantena persistente il contenuto verificato e scegli una regola di conferma deliberata; restituire un errore consuma i sei tentativi e contribuisce alla disattivazione automatica.

## Guide correlate

- [Guida rapida API REST](/developers/rest-api-quickstart)
- [Esaminare gli invii webhook](/developers/webhook-deliveries)
