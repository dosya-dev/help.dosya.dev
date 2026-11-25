---
{
  "articleId": "hc-billing-reconcile-invoice-plan",
  "locale": "it",
  "revision": 1,
  "title": "Riconcilia una fattura con il piano attivo",
  "summary": "Confronta la voce dell’abbonamento addebitata, l’intervallo di fatturazione, il dettaglio dello spazio e i conguagli con la fattura dello stesso periodo.",
  "category": "account",
  "articleSlug": "billing-reconcile-invoice-plan",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/billing.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/pages/api/billing/status.ts e apps/api/src/pages/api/billing/receipt.ts il 2026-10-14. Non sono stati aperti record Stripe di produzione.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "fatturazione riconciliare fattura piano",
    "fatturazione: dettagli fatture e pagamenti",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "73337a0d33d10f0d7e7badaa07e3cfae53c9629880019f40a28aeefddf9f9f77"
}
---
Riconcilia una fattura con lo stato dell’abbonamento che l’ha generata: i prezzi del catalogo pubblico attuale possono differire da quelli di un addebito con prezzo storico, promozionale o soggetto a conguaglio.


<figure class="help-screenshot"><a href="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp" alt="Percorso di riconciliazione in Billing dai valori Subscription e Storage ledger al periodo della fattura e al conguaglio corrispondenti." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confronta l’intervallo dell’abbonamento e le voci del dettaglio con ogni voce, sconto, imposta, credito e conguaglio della fattura per quel periodo. <a href="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri Billing e annota il prezzo **Abbonamento**, l’intervallo `/mo` o `/yr`, il nome del piano, la data di rinnovo e la carta mascherata.
2. In **Riepilogo dello spazio di archiviazione**, annota la riga del piano base e ogni opzione aggiuntiva, pacchetto riscattato attivo e **Bonus per gli inviti agli amici**. Il valore **Limite totale** in grassetto è il limite effettivo dell’account.
3. Scegli la fattura il cui periodo visualizzato contiene l’addebito. Scarica il PDF e confronta descrizioni delle voci, quantità, sconti, imposte, crediti e totale finale.
4. Per un cambio di piano, controlla le righe **Prossima fattura** e **Data della fattura** della ricevuta del checkout. Le modifiche agli abbonamenti esistenti usano conguagli Stripe e possono comparire nella fattura successiva invece di generare un addebito immediato al checkout.
5. Considera autorevole l’importo unitario Stripe riportato per la voce del piano se differisce dal prezzo di listino attuale del catalogo.

L’utilizzo degli spazi di tua proprietà viene sommato nell’account. Opzioni aggiuntive, concessioni di licenza attive e credito da invito agli amici si sommano al piano base, quindi una sola voce della fattura non descrive tutti i byte in **Limite totale**.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Panoramica del piano gratuito, senza abbonamento a pagamento, come riferimento per il confronto con un piano e una fattura a pagamento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Questo piano non ha una voce di abbonamento a pagamento, quindi un addebito qui indica un altro account o un record Stripe non associato. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Ogni voce addebitata corrisponde a una voce dell’abbonamento, a un conguaglio, a un’imposta o a uno sconto e il dettaglio Billing spiega la quota di spazio risultante.

Se il dettaglio e il totale non coincidono per breve tempo, ricarica la pagina dopo qualche secondo; il valore autorevole è **Limite totale**. Conserva il numero della fattura e il riferimento del checkout prima di segnalare una differenza inspiegata.

## Guide correlate

- [Trova una fattura per periodo](/account/billing-locate-invoice-period)
- [Verifica un cambio di piano](/account/verify-plan-change)
