---
{
  "articleId": "hc-webhook-reenable-endpoint",
  "locale": "it",
  "revision": 1,
  "title": "Riattivare un webhook dopo errori ripetuti",
  "summary": "Ripara e verifica un ricevitore webhook disattivato automaticamente prima di riattivarlo, poi reinvia solo gli eventi non riusciti ancora necessari al sistema a valle.",
  "category": "developers",
  "articleSlug": "webhook-reenable-endpoint",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/api/src/pages/api/webhooks/[id]/test.ts, apps/web/src/pages/integrations/webhooks.tsx. Il comportamento in produzione per “Riattivare un webhook dopo errori ripetuti” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "webhook riattivare destinazione",
    "gestione destinazione webhook",
    "guida di dosya",
    "API spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c11bccfb1a0fa506879587a4c04f329b4c7d84c6844d366e145ad267337c621"
}
---
dosya disattiva automaticamente un webhook dopo 15 tentativi di invio falliti consecutivi. Verifica prima il ricevitore: il percorso di prova può chiamare una destinazione disattivata senza riaprire il normale traffico degli eventi.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la riparazione del ricevitore disattivato automaticamente, l'invio di una prova mentre resta disattivato, la conferma Success e Re-enable per gli eventi futuri." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano la riparazione del ricevitore disattivato automaticamente, l'invio di una prova mentre resta disattivato, la conferma Success e Re-enable per gli eventi futuri. <a class="workflow-map-full" href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Integrazioni → Webhook** nello spazio di lavoro interessato e trova la scheda **Disattivata** con **Disattivata automaticamente dopo errori ripetuti**. Annota il numero di errori e l'ora di disattivazione riportati.
2. Ripara DNS, TLS, instradamento, verifica della firma, accodamento persistente e percorso della risposta. L'URL deve restare HTTPS pubblico e il ricevitore deve rispondere con 2xx entro dieci secondi.
3. Scegli **Invia un evento di prova** mentre la destinazione webhook è ancora disattivata. dosya crea un esempio firmato `file.uploaded` e mostra **Test event sent — Check the deliveries log below for the result.**
4. Apri **Invii** e attendi che la nuova riga mostri **Completato**. La notifica prova solo la creazione; **In attesa**, **Errore**, `Error` o una risposta diversa da 2xx indicano che il ricevitore non è pronto.
5. Scegli **Riattiva**. Il server attiva la destinazione, azzera `consecutive_failures`, rimuove `disabled_at` e mostra **Webhook riattivato**.
6. Attiva un evento controllato tra quelli sottoscritti e verifica un altro **Completato**. Esamina separatamente le vecchie righe **Errore**, perché l'attivazione non le ripristina né le reinvia.

La soglia conta i tentativi dell'intera destinazione webhook: più eventi non riusciti possono raggiungere 15 prima che uno esaurisca i propri sei tentativi. Una prova riuscita cancella l'incidente di errore attivo, ma non riattiva da sola la destinazione disattivata.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per “Riattivare un webhook dopo errori ripetuti”: panoramica API REST di dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Riattivare un webhook dopo errori ripetuti”: panoramica API REST di dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il ricevitore dimostra che una richiesta firmata riesce prima della ripresa del traffico futuro. La destinazione torna a **Attiva** con lo stato di errore azzerato e vengono rieseguiti solo gli eventi precedenti reinviati esplicitamente.

**Impossibile riattivare il webhook** lascia la destinazione disattivata. Ricarica la scheda, verifica che il ruolo abbia ancora `manage_settings` e riprova senza inviare ripetutamente prove.

**La destinazione si disattiva di nuovo.** Esamina lo stato della risposta più recente o l'errore di trasporto e smetti di riattivarla finché il problema del ricevitore non viene corretto.

## Guide correlate

- [Creare un webhook](/developers/webhook-create)
- [Esaminare gli invii](/developers/webhook-deliveries)
