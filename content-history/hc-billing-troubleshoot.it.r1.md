---
{
  "articleId": "hc-billing-troubleshoot",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere un pagamento non riuscito o un addebito inatteso",
  "summary": "Confronta abbonamento, riepilogo dello spazio, prossima fattura e stato del pagamento prima di riprovare il checkout o segnalare privatamente un addebito inatteso.",
  "category": "troubleshooting",
  "articleSlug": "billing",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente esaminato localmente il 2026-10-14 rispetto a apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/portal.ts, apps/api/src/pages/api/billing/checkout.ts, apps/api/src/pages/api/billing/sync.ts, apps/api/src/pages/api/billing/receipt.ts, apps/api/src/lib/billing/cart.ts, apps/api/src/lib/billing/sync-items.ts. Il comportamento in produzione per “Risolvere un pagamento non riuscito o un addebito inatteso” non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-upgrade-storage",
    "hc-plan-cancel-downgrade",
    "hc-contact-support"
  ],
  "keywords": [
    "pagamento non riuscito",
    "fattura inattesa",
    "errore fatturazione",
    "addebito duplicato",
    "checkout in sospeso",
    "problema abbonamento",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "f030d88340ee3545b152277156cdbcf2fb81550d6e73537cc6eada13c5ceb1dc"
}
---
In Fatturazione trovi lo stato dell’abbonamento, lo spazio spettante, la prossima fattura e le fatture completate. Confronta questi dati prima di riprovare il checkout o segnalare un addebito.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-workflow-map-2026-10-14.webp" alt="Quattro pannelli: annota lo stato di caricamento di Billing, confronta Storage ledger, Next invoice e Invoices e segnala il problema con riferimenti sicuri." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nei dati di Fatturazione, individua lo spazio o la fattura interessati prima di aggiornare i dati di pagamento o contattare privatamente l’assistenza. <a class="workflow-map-full" href="/screenshots/billing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Fatturazione**. Se la pagina mostra **Impossibile caricare i dati di fatturazione.**, ricarica una volta e annota l’ora invece di dedurre che l’abbonamento sia scomparso.
2. Leggi **Abbonamento**, il suo stato, l’intervallo di fatturazione, la data di disdetta e **Limite totale**. **Oltre il limite** significa che i caricamenti sono sospesi in tutti gli spazi di lavoro; non significa che i file siano stati eliminati.
3. Confronta le righe di **Riepilogo dello spazio di archiviazione** per piano base, opzioni aggiuntive dell’abbonamento o spazio personalizzato, pacchetti attivi con licenza esterna e **Bonus per gli inviti agli amici**. Una riga può essere in ritardo di qualche secondo rispetto all’ultima modifica.
4. Confronta **Prossima fattura** con l’elenco **Fatture**. Lo storico include al massimo 12 fatture che non sono bozze né annullate; la sola assenza dei dati futuri non dimostra che non ci sia un addebito.
5. Se la carta richiede attenzione, scegli **Gestisci il metodo di pagamento** e attendi durante **Apertura…**. Se il pagamento dell’abbonamento è scaduto, sistemalo lì; un nuovo checkout viene rifiutato per evitare un secondo tentativo di abbonamento.
6. Se i dati continuano a non concordare, contatta privatamente l’assistenza con ID fattura, importo, data, stato mostrato, modifica prevista e solo circuito e ultime quattro cifre della carta. Non fornire il numero completo né l’URL privato del portale.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Ripartizione dello spazio dosya con fonti separate per piano e spazio aggiuntivo." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Confronta ogni fonte di spazio con il riepilogo in Fatturazione prima di considerare il totale un addebito inatteso. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Hai individuato se il problema riguarda il caricamento della pagina, un ritardo nello spazio, una fattura futura o completata, un abbonamento non pagato o il portale del fornitore e hai un riferimento sicuro per risolverlo.

Se avvii il checkout con un abbonamento attivo, compare **You already have an active subscription. Use 'Update subscription' to change it.** Se il pagamento è scaduto, compare **Your subscription has an unpaid invoice. Fix the payment via 'Manage billing' instead of starting a new subscription.**

Un precedente ritorno dal checkout con `?success` avvia una sincronizzazione e un altro controllo dopo circa 2,5 secondi. Questo intervallo non garantisce che tutti gli aggiornamenti del fornitore siano completati entro 2,5 secondi.

## Guide correlate

- [Trovare fatture e dati di pagamento](/account/invoices-and-payment)
- [Passare a un piano superiore o aggiungere spazio](/account/upgrade-storage)
- [Disdire o passare a un piano inferiore](/account/cancel-or-downgrade)
- [Contattare privatamente l’assistenza](/troubleshooting/contact-support)
