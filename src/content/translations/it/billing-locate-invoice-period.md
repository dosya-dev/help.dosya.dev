---
{
  "articleId": "hc-billing-locate-invoice-period",
  "locale": "it",
  "revision": 1,
  "title": "Trova una fattura per periodo di fatturazione",
  "summary": "Associa un addebito dosya al periodo di fatturazione, all’importo e allo stato in Stripe, poi scarica in sicurezza il PDF corretto dalla cronologia delle ultime 12 fatture.",
  "category": "account",
  "articleSlug": "billing-locate-invoice-period",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/billing.tsx e apps/api/src/pages/api/billing/status.ts il 2026-10-14, inclusi i percorsi per 12 fatture, filtro di stato, PDF, fattura imminente e timeout di 10 secondi. Non sono stati aperti record Stripe di produzione.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "trovare fattura periodo fatturazione",
    "fatturazione: dettagli fatture e pagamenti",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "d4fcd4b2d14a9d3458feeaaddfb8ed2eef57569454528ffc5103e199337d3806"
}
---
La scheda **Fatture** in Billing elenca i periodi Stripe dalla data iniziale **a** quella finale, seguiti da importo, stato e azione PDF quando Stripe ne fornisce una.


<figure class="help-screenshot"><a href="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp" alt="Elenco Invoices con date del periodo, importo, stato e azione Download PDF per un record Stripe finalizzato." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Associa l’addebito al periodo e all’importo prima di scegliere Download PDF sulla fattura finalizzata corretta. <a href="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Fatturazione** per l’account proprietario dell’abbonamento. I ruoli dello spazio di lavoro non concedono accesso alla fatturazione di un’altra persona.
2. Annota data dell’addebito, importo, valuta e riferimento riportati nell’estratto conto della carta che stai verificando.
3. In **Fatture**, confronta periodo e importo visualizzati. L’API recupera al massimo 12 fatture ed esclude i record in bozza e annullati.
4. Non scegliere la riga indicata come **upcoming** per un addebito passato. È una stima, non ha PDF e può cambiare prima che Stripe la finalizzi.
5. Apri **Scarica il PDF** sulla riga finalizzata corrispondente e verifica il numero della fattura e lo stato pagato/aperto nel documento Stripe.

L’importo nell’elenco è `amount_paid` di Stripe, oppure `amount_due` se il primo non è disponibile; non viene ricostruito dal prezzo attuale di catalogo. Questo conta per sconti, prezzi precedenti, imposte, crediti e importi proporzionali.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Stato Billing del piano gratuito usato per verificare che l’account connesso non abbia righe di fattura idonee." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Se compare questa vista del piano gratuito invece della cronologia prevista, verifica di aver aperto la fatturazione del proprietario dell’abbonamento. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il PDF salvato copre il periodo previsto e corrisponde all’addebito sul conto pertinente. Aprirlo o scaricarlo non modifica i dati.

Se il periodo precede i 12 record visibili, scegli **Apri il portale Stripe** e usa la cronologia clienti più estesa di Stripe. **Ancora nessuna fattura** indica che l’API non ha restituito voci idonee; verifica l’account connesso prima di contattare l’assistenza per la fatturazione.

## Guide correlate

- [Controlla i dati identificativi della fattura](/account/billing-review-invoice-identity)
- [Riconcilia una fattura con un piano](/account/billing-reconcile-invoice-plan)
