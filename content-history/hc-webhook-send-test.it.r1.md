---
{
  "articleId": "hc-webhook-send-test",
  "locale": "it",
  "revision": 1,
  "title": "Inviare un webhook di prova",
  "summary": "Invia l'esempio firmato file.uploaded di dosya, esamina il ricevitore e le consegne recenti e distingui una prova in coda da una risposta riuscita.",
  "category": "developers",
  "articleSlug": "webhook-send-test",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/api/src/pages/api/webhooks/[id]/test.ts, apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts. Il comportamento in produzione per “Inviare un webhook di prova” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "webhook inviare prova",
    "gestione destinazione webhook",
    "guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "ea8aed8dfafd656fc1a0a3ba1fb93926526334c35cf85ab6453acbf829c3a695"
}
---
Una prova è un invio webhook firmato effettivo, ma la notifica immediata conferma la creazione, non il successo presso il ricevitore. Usa la riga risultante e il log del ricevitore come ricevuta della consegna.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" alt="Quattro riquadri mostrano Send test event per creare l'esempio firmato fisso, la conferma di pianificazione, Recent deliveries e la verifica del risultato sul ricevitore." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano Send test event per creare l'esempio firmato fisso, la conferma di pianificazione, Recent deliveries e la verifica del risultato sul ricevitore. <a class="workflow-map-full" href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Integrazioni → Webhook**, scegli lo spazio di lavoro e trova la destinazione webhook desiderata tramite l'URL completo. L'azione richiede un ruolo con `manage_settings`; il percorso di prova è disponibile anche quando la destinazione è disattivata.
2. Prepara il ricevitore a registrare identificativi sicuri e a verificare la chiave segreta di firma corrente. Durante la prova non registrare il corpo completo della richiesta né la firma.
3. Scegli **Invia un evento di prova**. dosya crea un evento `file.uploaded` con `file_id: "test_file"`, `name: "test.txt"`, `size: 12`, `folder_id: null`, `version: 1`, `is_new_version: false` e `test: true`.
4. Leggi **Test event sent — Check the deliveries log below for the result.** Significa che è stata creata una riga `whd_…` e pianificato il primo tentativo; non indica che il servizio abbia risposto con 2xx.
5. Apri **Invii recenti** ed esamina la nuova riga `file.uploaded`. Confronta `X-Dosya-Event-Id` e `X-Dosya-Delivery-Id` con quelli del ricevitore, poi verifica che ci siano **Completato**, una risposta 2xx e il numero di tentativi previsto.
6. Se la riga è **In attesa**, usa **Prossimo tentativo** invece di inviare prove ripetute. Se è **Errore**, risolvi l'errore di risposta registrato o di trasporto, poi crea una nuova prova controllata e verificala da un capo all'altro.

Ogni prova può seguire la normale sequenza di sei tentativi e contribuisce agli errori di stato della destinazione webhook. dosya limita la creazione di prove a 20 richieste per utente in cinque minuti.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per “Inviare un webhook di prova”: panoramica API REST di dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Inviare un webhook di prova”: panoramica API REST di dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Un esempio firmato è visibile sul ricevitore e raggiunge **Completato** in **Invii recenti**. Il suo contenuto fisso `test_file` è chiaramente distinguibile da un caricamento reale e nessun segreto finisce nei log.

**Impossibile completare la prova** significa che dosya non ha potuto creare la richiesta di prova. Leggi l'errore restituito, verifica permessi e limiti di frequenza e non considerare l'assenza di una riga come errore del ricevitore.

**La riga mostra Error.** Controlla DNS, TLS, convalida HTTPS pubblico, comportamento dei reindirizzamenti o tempi di attesa sul ricevitore; un errore di trasporto non ha stato HTTP.

## Guide correlate

- [Creare un webhook](/developers/webhook-create)
- [Esaminare le consegne](/developers/webhook-deliveries)
