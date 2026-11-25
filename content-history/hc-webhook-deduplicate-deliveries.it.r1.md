---
{
  "articleId": "hc-webhook-deduplicate-deliveries",
  "locale": "it",
  "revision": 1,
  "title": "Eliminare i duplicati degli invii webhook",
  "summary": "Usa l'ID evento dosya come chiave di idempotenza transazionale per impedire in sicurezza che tentativi automatici e reinvii manuali ripetano effetti a valle.",
  "category": "developers",
  "articleSlug": "webhook-deduplicate-deliveries",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/api/src/lib/webhooks/deliver.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/lib/webhooks/emit.ts, apps/web/src/pages/integrations/webhooks.tsx. Il comportamento in produzione per “Eliminare i duplicati degli invii webhook” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "webhook eliminare invii duplicati",
    "affidabilità ricevitore webhook",
    "guida di dosya",
    "API spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "e07eb19ec2efe5a15b4d9219b916e9bce21bd3d9961b8c042ccda8b485a9d1fe"
}
---
Usa l'ID evento per l'idempotenza dell'operazione. I tentativi automatici riutilizzano entrambi gli ID, ma il reinvio manuale crea intenzionalmente un nuovo ID invio mantenendo lo stesso ID evento e il contenuto esatto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la lettura degli ID evento e invio, la registrazione transazionale dell'ID evento, l'esclusione di un evento ripetuto e il tracciamento separato dei tentativi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano la lettura degli ID evento e invio, la registrazione transazionale dell'ID evento, l'esclusione di un evento ripetuto e il tracciamento separato dei tentativi. <a class="workflow-map-full" href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Verifica `X-Dosya-Signature` sul corpo grezzo, poi leggi `X-Dosya-Event-Id` e verifica che corrisponda a `id` al primo livello del corpo. Considera un valore assente o discordante come input non valido.
2. Avvia una transazione nel database e inserisci l'ID evento in una tabella con vincolo di unicità. Conserva tipo di evento, primo ID invio, ora di ricezione e stato di elaborazione senza esporre il contenuto nei log ordinari.
3. Se l'inserimento è in conflitto, restituisci 2xx dopo aver verificato che il record esistente sia confermato. Non riapplicare la modifica a valle solo perché `X-Dosya-Delivery-Id` è diverso.
4. Se l'inserimento riesce, applica la modifica di stato e conferma il record di idempotenza nella stessa transazione o flusso atomico. Un arresto tra effetto e marcatore crea l'intervallo di duplicazione che questa struttura elimina.
5. Conserva ogni ID invio in un registro dei tentativi per la diagnostica. Il tentativo automatico mantiene l'ID invio originale; **Invia di nuovo** crea un nuovo valore `whd_…` ma copia l'ID evento `evt_…` originale.
6. Provoca un errore del ricevitore, consenti un nuovo tentativo e poi usa **Invia di nuovo** su quella riga. Verifica che tutte le richieste siano tracciabili mentre la tabella dell'operazione cambia una sola volta per l'ID evento condiviso.

Gli ID evento dosya vengono generati una volta per evento emesso. Un evento può raggiungere più destinazioni webhook sottoscritte, quindi la deduplicazione basata sull'evento protegge anche un ricevitore registrato accidentalmente più volte.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per “Eliminare i duplicati degli invii webhook”: panoramica API REST di dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Eliminare i duplicati degli invii webhook”: panoramica API REST di dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il primo evento verificato conferma un effetto a valle. Tentativi automatici e reinvio manuale in coda ricevono conferme 2xx senza duplicare l'effetto, mentre gli ID invio restano disponibili per il tracciamento operativo.

**Compaiono ancora duplicati.** Verifica che la registrazione univoca dell'ID evento e la modifica condividano una transazione; una scrittura separata “elaborato in seguito” può fallire dopo la modifica.

**Un reinvio manuale è stato ignorato inaspettatamente.** È corretto per un evento già completato. Crea un nuovo comando se un operatore intende davvero produrre un secondo effetto.

## Guide correlate

- [Verificare le firme webhook](/developers/webhook-signatures)
- [Esaminare gli invii](/developers/webhook-deliveries)
