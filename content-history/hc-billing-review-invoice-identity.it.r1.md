---
{
  "articleId": "hc-billing-review-invoice-identity",
  "locale": "it",
  "revision": 1,
  "title": "Controlla i dati di fatturazione sulla fattura",
  "summary": "Controlla i dati del cliente, l’indirizzo di fatturazione, i dati fiscali, la valuta e il numero della fattura Stripe prima di conservarla per la contabilità o il rimborso.",
  "category": "account",
  "articleSlug": "billing-review-invoice-identity",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/billing.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/receipt.ts e apps/api/src/pages/api/billing/portal.ts il 2026-10-14. Non sono state aperte fatture di produzione.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "verifica dati di fatturazione",
    "fatturazione: dettagli fatture e pagamenti",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f5d6389f6b5f2f83efc38e6c71a3dcb3f55fa4cc1f1193dea20eaace40487e7"
}
---
Controlla i dati di fatturazione nella fattura Stripe: l’elenco Billing di dosya mostra periodo, importo e stato, ma non l’indirizzo del cliente o i dati fiscali.


<figure class="help-screenshot"><a href="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp" alt="Percorso di verifica della fattura da Download PDF in Billing ai campi Stripe per cliente, indirizzo, imposte, valuta e numero fattura." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Apri il documento Stripe finalizzato e verifica i dati del cliente e i campi fiscali prima di archiviarlo per la contabilità. <a href="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Fatturazione → Fatture** e scarica il PDF del periodo corretto, oppure seleziona **Visualizza la fattura** al termine di un checkout completato.
2. Controlla numero della fattura, data di emissione o di pagamento, valuta, nome ed email del cliente, indirizzo di fatturazione ed eventuale identificativo fiscale mostrato da Stripe.
3. Confronta descrizione e quantità del piano o dell’opzione aggiuntiva con **Riepilogo dello spazio di archiviazione** di dosya. Verifica l’importo della fattura rispetto alla riga in Billing.
4. Usa la carta mascherata solo come indizio aggiuntivo; dosya mostra il circuito e le ultime quattro cifre quando Stripe restituisce una carta predefinita.
5. Se i dati identificativi sono errati, annota il numero della fattura e contatta l’assistenza per la fatturazione prima della prossima fattura. dosya offre accesso ai metodi di pagamento e alle fatture, ma non permette di modificare i dati di fatturazione in questo flusso.

La modifica dei dati nel portale non aggiorna automaticamente una fattura già finalizzata. Conserva il documento originale e quello corretto secondo la tua procedura contabile e chiedi all’assistenza per la fatturazione come correggere una fattura passata.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Schermata Billing del piano gratuito senza indirizzo cliente o dati fiscali nell’interfaccia dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>dosya non mostra i dati identificativi della fattura in questa pagina; controllali nella fattura Stripe online o scaricata. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La fattura identifica il cliente e la transazione corretti e può essere archiviata con un chiaro riferimento al periodo dell’abbonamento dosya. Il controllo non modifica l’account.

Se non compare l’icona PDF, la riga potrebbe essere **upcoming** o Stripe potrebbe non aver fornito `invoice_pdf`. Apri il portale per la fattura online oppure attendi che la stima venga finalizzata.

## Guide correlate

- [Distingui ricevute e fatture](/account/billing-distinguish-receipt-invoice)
- [Aggiorna un metodo di pagamento](/account/billing-update-payment-method)
