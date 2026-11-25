---
{
  "articleId": "hc-billing-distinguish-receipt-invoice",
  "locale": "it",
  "revision": 1,
  "title": "Distingui una ricevuta da una fattura",
  "summary": "Usa la ricevuta del checkout dosya per confermare il pagamento e il PDF della fattura Stripe per verificare dati di fatturazione pronti per l’uso fiscale, date, stato e totali prima di archiviarla.",
  "category": "account",
  "articleSlug": "billing-distinguish-receipt-invoice",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/checkout-success.tsx, apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/receipt.ts e apps/api/src/pages/api/billing/status.ts il 2026-10-14. Non sono stati aperti record Stripe di produzione.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "fatturazione differenza ricevuta fattura",
    "fatturazione: dettagli fatture e pagamenti",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "06e76308029297cdfc3abad46f285ccb43d46fa14e29e5923eee69383fa90ad5"
}
---
Dopo il checkout Stripe, dosya presenta due documenti collegati. Il pannello **Order receipt · Stripe** conferma la transazione completata; la fattura Stripe collegata è il documento da conservare per la fatturazione.


<figure class="help-screenshot"><a href="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp" alt="Ricevuta del checkout con Payment received e View invoice accanto ai dettagli della transazione Stripe." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa la ricevuta per confermare il checkout, poi apri la fattura Stripe collegata per numero, dati identificativi, imposte, valuta e totali finalizzati. <a href="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Nella pagina di conferma dell’acquisto, controlla **Order receipt · Stripe**. Può mostrare Invoice, Date, Plan, Amount, Card, Email e Storage.
2. Verifica che lo stato indichi **Pagamento ricevuto**. **Pagamento in elaborazione** indica che Stripe non ha ancora segnato il checkout come pagato; lo spazio di archiviazione compare dopo che il pagamento è stato regolato.
3. Scegli **Visualizza la fattura** quando è disponibile un URL della fattura. Usa il documento online o il PDF quando la contabilità richiede il numero della fattura, i dati identificativi di fornitore e cliente, i dati fiscali, la valuta, le voci e lo stato formale del pagamento.
4. Per una transazione precedente, apri **Fatturazione → Fatture**, confronta periodo e importo, poi usa l’icona intitolata **Scarica il PDF**.

La ricevuta nella pagina di conferma è un riepilogo a schermo e può omettere una riga non restituita da Stripe. L’elenco Billing esclude le fatture in bozza e annullate, include fino a 12 fatture Stripe e può mostrare per prima una stima **upcoming** senza PDF.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Pagina Billing con piano gratuito, senza cronologia delle fatture pagate o ricevuta Stripe disponibile." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Un account gratuito senza record di fatturazione Stripe non fornirà il PDF della fattura pagata necessario per la contabilità. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Conserva il PDF della fattura per la contabilità e usa il pannello della ricevuta per verificare il checkout che l’ha generata. Scaricare uno dei due documenti non modifica l’abbonamento né lo spazio di archiviazione disponibile.

Se non è stato possibile caricare i dettagli della ricevuta, apri Billing e usa l’elenco delle fatture o **Apri il portale Stripe**. Una stima imminente non è una prova di pagamento; attendi una fattura pagata relativa al periodo concluso.

## Guide correlate

- [Trova fatture e dati di pagamento](/account/invoices-and-payment)
- [Trova una fattura per periodo](/account/billing-locate-invoice-period)
