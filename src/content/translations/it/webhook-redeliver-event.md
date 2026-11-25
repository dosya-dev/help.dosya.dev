---
{
  "articleId": "hc-webhook-redeliver-event",
  "locale": "it",
  "revision": 1,
  "title": "Reinviare un evento webhook non riuscito",
  "summary": "Metti in coda un nuovo invio per un evento webhook registrato, distingui il nuovo ID dell'invio dall'ID evento conservato e verifica il risultato sul ricevitore.",
  "category": "developers",
  "articleSlug": "webhook-redeliver-event",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts. Il comportamento in produzione per “Reinviare un evento webhook non riuscito” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "webhook reinviare evento",
    "gestione destinazione webhook",
    "guida di dosya",
    "API spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "4928fb85a9322b276ba9f50063f1aae54a3022025aa1d1d060ba745c8d3d96f3"
}
---
Il reinvio manuale crea un nuovo record di tentativo per l'evento registrato. Copia esattamente il contenuto e l'ID evento, assegna un nuovo ID invio e avvia un altro normale ciclo di tentativi.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la scelta di un invio non riuscito, Redeliver in coda, la distinzione tra ID evento conservato e nuovo ID invio e la verifica della nuova riga." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano la scelta di un invio non riuscito, Redeliver in coda, la distinzione tra ID evento conservato e nuovo ID invio e la verifica della nuova riga. <a class="workflow-map-full" href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Ripara il ricevitore e verifica l'idempotenza basata sull'ID evento prima di ripetere qualsiasi invio. Un reinvio manuale può ripetere un effetto a valle se il sistema ricevente elimina i duplicati solo in base all'ID invio.
2. Apri **Integrazioni → Webhook**, scegli la destinazione webhook ed espandi **Invii**. Identifica la riga **Errore** richiesta tramite tipo di evento, ora di creazione, risposta o errore e numero di tentativi.
3. Controlla se l'evento ha già cambiato lo stato a valle nonostante il mancato riconoscimento. In tal caso conserva quello stato e lascia che il record di idempotenza gestisca il reinvio.
4. Scegli **Invia di nuovo** sulla riga scelta. Anche se l'interfaccia offre questa azione per ogni stato, non reinviare una riga **Completato** se non è sicuro effettuare intenzionalmente un secondo invio.
5. Considera **Redelivery queued — A new delivery attempt has been scheduled** una conferma di pianificazione. Il percorso crea un nuovo invio `whd_…` con zero tentativi, mantenendo ID `evt_…` e corpo originali.
6. Aggiorna la pagina 1 di **Invii recenti** ed esamina la nuova riga finché mostra **Completato** o un nuovo tentativo pianificato. Confronta il nuovo ID invio con quello sul ricevitore e verifica che l'ID evento non abbia prodotto effetti duplicati.

Ogni reinvio manuale può ricevere sei tentativi secondo l'intervallo progressivo standard. dosya limita l'azione a 20 richieste per utente in cinque minuti per evitare che la destinazione webhook diventi fonte di un flusso eccessivo in uscita.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per “Reinviare un evento webhook non riuscito”: panoramica API REST di dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Reinviare un evento webhook non riuscito”: panoramica API REST di dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Un nuovo record di invio contiene l'evento originale e raggiunge il ricevitore riparato. L'ID invio cambia per il tracciamento, l'ID evento resta stabile per l'idempotenza e il risultato a valle esiste una sola volta.

**Impossibile inviare di nuovo** indica che non è stata restituita una conferma affidabile del reinvio. Ricarica l'elenco degli invii prima di riprovare, per evitare che una richiesta ritardata metta in coda un duplicato inutile.

**La nuova riga resta Pending.** Leggi **Prossimo tentativo**; una risposta diversa da 2xx o un'attesa scaduta dopo dieci secondi segue la normale pianificazione invece di diventare subito un successo.

## Guide correlate

- [Creare un webhook](/developers/webhook-create)
- [Esaminare gli invii](/developers/webhook-deliveries)
