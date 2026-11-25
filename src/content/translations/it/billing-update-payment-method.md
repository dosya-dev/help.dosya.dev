---
{
  "articleId": "hc-billing-update-payment-method",
  "locale": "it",
  "revision": 1,
  "title": "Aggiorna un metodo di pagamento nel portale di fatturazione",
  "summary": "Apri il portale protetto di Stripe dalla sezione Fatturazione di dosya, sostituisci il metodo di pagamento dell’abbonamento e verifica in sicurezza la carta mascherata al ritorno.",
  "category": "account",
  "articleSlug": "billing-update-payment-method",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/portal.ts e apps/api/src/pages/api/billing/receipt.ts il 2026-10-14. Il funzionamento del portale Stripe in produzione non è stato verificato.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "aggiornare metodo di pagamento fatturazione",
    "fatturazione: dettagli fatture e pagamenti",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "8df5b2aa3595271ad3faa50607c1ff290ea8af93ad2984c120963c79e94bb76b"
}
---
I dati di pagamento sono gestiti nel portale clienti Stripe. dosya crea una sessione nel portale solo per un account connesso che dispone già di un profilo cliente Stripe.


<figure class="help-screenshot"><a href="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp" alt="Controlli di fatturazione con Manage payment method, autenticazione nel portale Stripe e carta mascherata aggiornata." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Scegli Manage payment method, completa la modifica in Stripe e al ritorno verifica il circuito e le ultime quattro cifre della nuova carta. <a href="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Fatturazione** e verifica il piano di abbonamento, la data di rinnovo, il circuito e le ultime quattro cifre della carta visualizzata.
2. Scegli **Gestisci il metodo di pagamento**. Il pulsante diventa **Apertura…** mentre dosya richiede un URL temporaneo per il portale.
3. In Stripe aggiungi o sostituisci il metodo di pagamento e impostalo come predefinito per l’abbonamento quando richiesto. Se la banca lo richiede, completa l’autenticazione su Stripe.
4. Usa il comando del portale per tornare alla sezione Fatturazione di dosya, poi ricarica la pagina e controlla la riga della carta mascherata.

Puoi aprire lo stesso portale anche da **Apri il portale Stripe**, sopra Invoices. Per cambiare piano o disdire l’abbonamento, usa i flussi protetti di dosya: scegli **Cambia piano** o **Disdici l’abbonamento** nella sezione Fatturazione.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Schermata del piano gratuito, quando non è possibile gestire un cliente Stripe o un metodo di pagamento dell’abbonamento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Un account in questo stato non può aprire la gestione dei metodi di pagamento finché non dispone della fatturazione cliente Stripe. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Stripe salva il nuovo metodo di pagamento e dosya ne mostra successivamente il circuito e le ultime quattro cifre. L’interfaccia di dosya non mostra i numeri delle carte.

**No billing account found. Subscribe to a plan first.** indica che l’account non ha un profilo cliente Stripe da gestire. **Failed to create portal session** indica che non è stato restituito un URL del portale utilizzabile; ricarica la pagina di fatturazione prima di riprovare. Se i dati della carta non compaiono, Stripe potrebbe non aver restituito una carta predefinita anche se l’abbonamento esiste.

## Guide correlate

- [Trova fatture e dati di pagamento](/account/invoices-and-payment)
- [Controlla i dati identificativi della fattura](/account/billing-review-invoice-identity)
