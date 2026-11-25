---
{
  "articleId": "hc-plan-review-upgrade-checkout",
  "locale": "it",
  "revision": 1,
  "title": "Controlla l’upgrade dello spazio prima del checkout",
  "summary": "Controlla il piano scelto, l’intervallo, le quantità delle opzioni aggiuntive, la promozione e il totale aggiornato su Stripe prima di autorizzare e pagare l’upgrade dello spazio.",
  "category": "account",
  "articleSlug": "plan-review-upgrade-checkout",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/pages/api/billing/preview.ts, apps/api/src/pages/api/billing/checkout.ts e apps/api/src/pages/api/billing/subscription.ts il 2026-10-14. Il checkout di produzione non è stato eseguito. Prezzi, dimensioni dei piani e fine della vendita di opzioni di spazio ai nuovi acquirenti verificati sul codice il 2026-11-02 rispetto a apps/api/src/lib/plans.ts e apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "controllo checkout upgrade piano",
    "dettagli modifica piano e spazio di archiviazione",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 6,
  "sourceHash": "290e15be94901d721d0151b2e67788e506f1e811418f05b3f7f49593502b0699"
}
---
Controlla il carrello prima di passare da dosya a Stripe, in particolare la dimensione del piano, l’intervallo e le opzioni aggiuntive.


<figure class="help-screenshot"><a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp" alt="Carrello dell’upgrade con piano scelto, intervallo, quantità dell’opzione da 100 GB, risultato della promozione e totale Stripe aggiornato." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Verifica ogni quantità nel carrello e l’importo del conguaglio o del checkout prima di lasciare dosya per autorizzare l’acquisto di spazio. <a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri Billing e scegli **Cambia piano**. Ora si ottiene più spazio con un piano più grande, perché le opzioni aggiuntive di spazio non sono più vendute ai nuovi acquirenti.
2. Verifica il piano scelto, l’intervallo mensile o annuale e la quantità di ogni opzione aggiuntiva. I piani arrivano fino a 20 TB.
3. Applica una promozione solo dopo averne controllato l’importo o la percentuale, la durata, le restrizioni sull’intervallo e la disponibilità. Il server la verifica di nuovo.
4. Confronta l’importo aggiornato del checkout e la capacità risultante con l’utilizzo attuale. Per un abbonamento esistente, controlla l’anteprima del conguaglio senza aspettarti un nuovo pagamento al checkout.
5. Prosegui una sola volta. Mantieni aperta la scheda Stripe durante l’autenticazione e il reindirizzamento a dosya.

Fa fede il catalogo caricato dal selettore. Le capacità predefinite di riserva vanno attualmente dai 100 GB di Starter fino a 20 TB, ma prezzi attivi e disponibilità possono essere modificati sul server.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Ripartizione dello spazio per confrontare la capacità attuale con il totale previsto nel checkout." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Il livello base previsto e le quantità delle opzioni aggiuntive dovrebbero coincidere con questo dettaglio dopo aver completato l’acquisto su Stripe e dopo la sincronizzazione di dosya. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L’acquisto autorizzato contiene il piano, l’intervallo e le quantità di spazio desiderati e il browser torna a dosya indicando che l’operazione si è conclusa con successo, senza un secondo checkout.

Un rifiuto del server che indica il piano precedente e quello nuovo protegge dal downgrade: non è un errore dell’upgrade. Se una promozione non è valida, rimuovi il codice o scegli un intervallo di fatturazione idoneo prima di riprovare.

## Guide correlate

- [Stima lo spazio necessario](/account/plan-estimate-storage-upgrade)
- [Verifica la modifica completata](/account/verify-plan-change)
