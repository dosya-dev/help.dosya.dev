---
{
  "articleId": "hc-billing-download-receipt",
  "locale": "it",
  "revision": 1,
  "title": "Scaricare una ricevuta di pagamento",
  "summary": "Scarica il PDF della fattura Stripe per un pagamento completato, poi confronta il periodo di fatturazione, l’importo e lo stato con la riga corrispondente in dosya prima di archiviarlo.",
  "category": "account",
  "articleSlug": "billing-download-receipt",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato e confrontato localmente con apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/receipt.ts e apps/web/src/pages/checkout-success.tsx. Nessuna fattura recuperata da Stripe o da un account di produzione.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "scaricare ricevuta pagamento",
    "PDF fattura Stripe",
    "fattura dosya fatturazione",
    "ricevuta archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "97dfe2b1bb491d6fea248fea1d2257a33e73938101bdfa34cbc3699ccda8c11e"
}
---
La scheda **Fatture** recupera le ultime **12** fatture Stripe dell’account connesso ed esclude le bozze e le fatture annullate. Ogni riga rimanente mostra l’inizio e la fine del periodo di fatturazione, l’importo, lo stato e un’icona di download se Stripe ha fornito l’URL del PDF della fattura.

Una riga **upcoming** è una previsione e non ha un link al PDF. Per ottenere un documento di pagamento, usa una riga completata, normalmente contrassegnata **paid**. Il file scaricato è il PDF della fattura del fornitore; dosya non ne genera né riscrive il contenuto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" alt="Scheda Invoices: scelta di un periodo pagato e apertura del PDF Stripe disponibile." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scegli una riga di fattura completata con l’icona di download; una stima <strong>upcoming</strong> non può produrre un PDF di ricevuta. <a class="workflow-map-full" href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Fatturazione** per l’account che ha effettuato il pagamento.
2. Scorri fino a **Fatture** e trova la riga con il periodo e l’importo corrispondenti all’addebito.
3. Controlla lo stato. Non usare la riga **upcoming** come prova di pagamento.
4. In una riga con URL PDF, scegli l’icona di download con il suggerimento **Scarica il PDF**. Il documento si apre in una nuova scheda o segue la preferenza del browser per il download dei PDF.
5. Se contiene dati di fatturazione, salva il PDF in una posizione approvata.
6. Confronta il PDF con la riga dosya: le date del periodo di fatturazione, l’importo addebitato, la valuta nel documento, lo stato della fattura e i dati del cliente fatturato devono corrispondere al pagamento desiderato.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Riferimento al piano di fatturazione dosya per identificare l’account e l’abbonamento prima di scegliere una fattura completata." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Verifica l’abbonamento in Fatturazione prima di confrontare una fattura completata; l’accesso alle fatture appartiene all’account connesso, non a un ruolo dello spazio di lavoro. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Se manca l’icona PDF

dosya lascia vuoto lo spazio dell’icona quando Stripe non fornisce un URL `invoice_pdf`. È previsto per la stima sintetica **upcoming**. Una fattura in bozza o annullata è completamente esclusa dall’elenco.

Scegli **Apri il portale Stripe** nell’intestazione **Fatture** per controllare lo storico delle fatture del fornitore. Il portale è anche l’alternativa supportata quando il pagamento completato esiste ma manca il link al PDF nella riga dosya.

La pagina di conferma del checkout può mostrare l’importo pagato, la valuta, il numero di fattura, l’ora del pagamento, l’email di fatturazione e il circuito della carta con le ultime quattro cifre, se Stripe restituisce questi dati. Sono dettagli di conferma; il documento scaricabile da conservare resta il PDF della fattura o la fattura ospitata disponibile tramite Stripe.

## Risoluzione dei problemi

Se Fatturazione indica **Impossibile caricare i dati di fatturazione.**, verifica l’email dell’account connesso e ricarica. La richiesta al fornitore per recuperare le fatture ha un limite di 10 secondi; un problema temporaneo del fornitore può lasciare l’elenco vuoto senza modificare l’abbonamento.

Se compaiono un cliente o un importo errati, fermati e torna a dosya invece di modificare i dati del fornitore. Ricontrolla quale account dosya è connesso: Fatturazione non cambia con lo spazio di lavoro attivo.

## Risultato previsto

Hai il PDF del pagamento completato desiderato; il periodo, l’importo, lo stato, la valuta e i dati del cliente corrispondono al registro di fatturazione.

## Guide correlate

- [Controllare fatture e pagamenti](/account/invoices-and-payment)
- [Scegliere o cambiare piano](/account/choose-plan)
