---
{
  "articleId": "hc-plan-verify-storage-upgrade",
  "locale": "it",
  "revision": 1,
  "title": "Verifica lo spazio dopo un upgrade",
  "summary": "Conferma l’upgrade: controlla completamento, dettaglio e limite totale dello spazio, intervallo dell’abbonamento e ricevuta Stripe prima di riprovare i caricamenti.",
  "category": "account",
  "articleSlug": "plan-verify-storage-upgrade",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/checkout-success.tsx, apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/sync.ts, apps/api/src/pages/api/billing/status.ts e apps/api/src/pages/api/billing/receipt.ts il 2026-10-14. Il checkout di produzione non è stato eseguito.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "verificare spazio dopo upgrade del piano",
    "dettagli modifica piano e spazio di archiviazione",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "9aa88eeb5cf53cce6527a9214bca752accb86a8965c941f2d0635f65342ac0a5"
}
---
Verifica la capacità in Billing dopo il regolamento da parte di Stripe; la sola conferma del checkout non dimostra che lo spazio dell’account sia stato sincronizzato.


<figure class="help-screenshot"><a href="/screenshots/plan-verify-storage-upgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-verify-storage-upgrade-help-workflow-2026-10-14.webp" alt="Flusso di checkout completato con Purchase complete o Plan updated prima che Billing mostri il nuovo spazio disponibile." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Attendi la sincronizzazione, poi confronta la fascia della capacità nella pagina di conferma con la nuova riga del dettaglio e Total limit in Billing. <a href="/screenshots/plan-verify-storage-upgrade-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Attendi che nella pagina di conferma compaia **Acquisto completato** o **Piano aggiornato**.
2. Verifica la quantità aggiunta e il totale nella fascia della capacità, poi controlla le righe del piano, dell’intervallo e della ricevuta.
3. La pagina sincronizza subito i dati di fatturazione e, finché non vede un abbonamento, riprova fino a otto volte a intervalli di 2,5 secondi.
4. Apri Billing e controlla la nuova riga del piano base o dell’opzione aggiuntiva in **Riepilogo dello spazio di archiviazione** e il valore **Limite totale** in grassetto.
5. Confronta l’importo della ricevuta, il numero della fattura se disponibile, la carta mascherata e l’email di fatturazione. Riprova un caricamento bloccato solo dopo che compare il nuovo limite.

Una licenza attiva o un credito attivo da invito agli amici può portare il totale oltre lo spazio acquistato. I limiti dello spazio di lavoro possono impedire un caricamento anche se la capacità dell’account è sufficiente.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Ripartizione dello spazio che mostra il piano base o l’opzione aggiuntiva acquistati, le licenze, i crediti da invito agli amici e il totale risultante." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Questo dettaglio permette di verificare la capacità effettiva prima di riprovare un caricamento bloccato in precedenza per quota insufficiente. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La pagina di conferma e Billing mostrano lo stesso piano, intervallo e spazio totale, e la fattura o ricevuta identifica la transazione che ha comportato la modifica.

Se il controllo dello stato si interrompe, usa il comando per riprovare oppure torna a Billing e ricarica la pagina. Se **Pagamento in elaborazione** resta visibile, attendi Stripe prima di avviare un altro checkout.

## Guide correlate

- [Controlla il checkout dell’upgrade](/account/plan-review-upgrade-checkout)
- [Confronta una fattura con il piano](/account/billing-reconcile-invoice-plan)
