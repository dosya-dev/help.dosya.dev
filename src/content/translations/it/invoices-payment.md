---
{
  "articleId": "hc-billing-invoices",
  "locale": "it",
  "revision": 1,
  "title": "Trovare le fatture e aggiornare i dati di pagamento",
  "summary": "Trova le fatture Stripe recenti e future, scarica in sicurezza i PDF disponibili, controlla la carta addebitata e apri il portale per cambiare il pagamento.",
  "category": "account",
  "articleSlug": "invoices-and-payment",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/portal.ts e apps/api/src/pages/api/billing/receipt.ts il 2026-10-14. I dati Stripe di produzione non sono stati aperti.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-billing-troubleshoot",
    "hc-profile-settings",
    "hc-contact-support"
  ],
  "keywords": [
    "fattura fatturazione",
    "scaricare fattura",
    "metodo di pagamento",
    "portale Stripe",
    "prossima fattura",
    "dati di fatturazione",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "908f13a7f23c41f98bdc6166d585f50e924fb75ec3d8c0a03e5e11daaf35e8e5"
}
---
Fatturazione riunisce l’abbonamento attivo, l’indicazione della carta predefinita, la cronologia recente delle fatture e i link al portale protetto Stripe.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-light-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" alt="Panoramica Billing con i controlli Subscription, Next invoice, Invoices, Open Stripe portal e Manage payment method." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La pagina riunisce la stima dell’abbonamento attuale, le fatture recenti finalizzate e gli accessi sicuri agli strumenti di fatturazione Stripe. <a class="workflow-map-full" href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-light-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Apri **Fatturazione** e leggi prezzo, intervallo, data di rinnovo o fine, indicatore di stato e carta mascherata, se presente, in **Abbonamento**.
2. Per un abbonamento non in cancellazione, controlla **Prossima fattura: [importo] il [data]**. È la stima della prossima fattura Stripe e può cambiare.
3. In **Fatture**, confronta periodo, importo e stato. dosya richiede 12 fatture Stripe, esclude bozze e voci annullate e offre **Scarica il PDF** solo se Stripe restituisce un URL PDF.
4. Scegli **Apri il portale Stripe** per i dati di fatturazione ospitati da Stripe oppure **Gestisci il metodo di pagamento** per sostituire la carta predefinita.
5. Torna a Fatturazione e ricarica prima di fare affidamento su una carta cambiata o su una fattura appena finalizzata.

L’accesso a Fatturazione è legato all’account collegato, non al ruolo nello spazio di lavoro, e rifiuta l’autenticazione con chiave API. L’URL del portale è una credenziale utilizzabile da chi lo possiede; non condividerlo né copiarlo nei messaggi all’assistenza.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Account con piano gratuito senza abbonamento, carta predefinita, addebito futuro o righe di fatture scaricabili." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Se vedi questo stato mentre cerchi un addebito a pagamento, di solito hai aperto l’account sbagliato. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Risultato previsto

La fattura desiderata viene scaricata da Stripe, l’importo futuro è considerato una stima e ogni modifica al metodo di pagamento è visibile tramite circuito e ultime quattro cifre della carta.

**Impossibile caricare i dati di fatturazione.** indica che la richiesta di stato non è riuscita. Se fallisce solo il recupero delle fatture, il resto di Fatturazione può caricarsi con una cronologia vuota; prova il portale Stripe prima di concludere che non esistano fatture.

## Guide correlate

- [Individuare il periodo di una fattura](/account/billing-locate-invoice-period)
- [Aggiornare un metodo di pagamento](/account/billing-update-payment-method)
