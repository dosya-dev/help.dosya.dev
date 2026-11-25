---
{
  "articleId": "hc-checkout-verify",
  "locale": "it",
  "revision": 1,
  "title": "Verificare una modifica al piano o allo spazio dopo il checkout",
  "summary": "Verifica in sicurezza un acquisto completato di piano o spazio tra pagina di conferma, ricevuta e riepilogo di Fatturazione, senza creare un checkout duplicato.",
  "category": "account",
  "articleSlug": "verify-plan-change",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/checkout-success.tsx, apps/web/src/lib/checkout-return.ts, apps/api/src/pages/api/billing/sync.ts, apps/api/src/pages/api/billing/status.ts e apps/api/src/pages/api/billing/receipt.ts il 2026-10-14. Il checkout in produzione non è stato verificato.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-billing-invoices",
    "hc-billing-troubleshoot",
    "hc-storage-usage"
  ],
  "keywords": [
    "checkout completato",
    "verificare upgrade",
    "spazio in attesa",
    "sincronizzazione fatturazione",
    "ricevuta acquisto",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "5a772641e252eb3a05420c05ce21c9299bd2f1ddb0c4315f1e5d9cc838a12be9"
}
---
La schermata di conferma del checkout si riconcilia subito con Stripe e distingue la ricevuta d’acquisto dal diritto dell’account che Fatturazione applica effettivamente.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-plan-change-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/verify-plan-change-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" alt="Pagina di conferma con Purchase complete o Plan updated, dettagli della ricevuta Stripe, sincronizzazione e verifica in Billing." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confronta indicatore di conferma, ricevuta, intervallo del piano e capacità con Fatturazione prima di considerare il checkout completamente applicato. <a class="workflow-map-full" href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-plan-change-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Verifica che l’indicatore mostri **Acquisto completato** per il checkout o **Piano aggiornato** per una modifica dell’abbonamento nell’app.
2. Controlla la capacità, la barra dello spazio totale, il nome del piano e l’indicazione mensile o annuale.
3. Sotto **Order receipt · Stripe** o **Plan change · Stripe**, confronta i dettagli della fattura o della prossima fattura, importo, carta, email e spazio.
4. Un checkout con stato Stripe non pagato mostra **Pagamento in elaborazione**; attendi che pagamento e spazio vengano aggiornati.
5. Apri Fatturazione e verifica stato, riepilogo dello spazio, **Limite totale** e fattura corrispondente. Non avviare un altro pagamento mentre la riconciliazione è in corso.

La schermata esegue subito una sincronizzazione, poi controlla lo stato a intervalli di 2,5 secondi per un massimo di otto nuovi tentativi se l’abbonamento non è apparso. Un URL di conferma digitato o non più valido, senza sessione di checkout valida o indicatore di modifica recente, reindirizza a Fatturazione.


<figure class="help-screenshot"><a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="Errore di quota dello spazio usato per il controllo finale dopo la comparsa della capacità acquistata in Total limit." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Riprova l’operazione bloccata con il limite aggiornato; un altro rifiuto per quota può indicare un limite separato dello spazio di lavoro. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Risultato previsto

Dati della ricevuta, stato dell’abbonamento e capacità effettiva concordano; puoi riprovare l’operazione prima bloccata dalla quota con il nuovo limite.

Se la ricevuta non si carica, Fatturazione offre comunque accesso alle fatture. Se le verifiche si interrompono, riprova la sincronizzazione dalla pagina o ricarica Fatturazione; conserva il numero di fattura Stripe per l’assistenza.

## Guide correlate

- [Verificare lo spazio dopo l’upgrade](/account/plan-verify-storage-upgrade)
- [Trovare fatture e dettagli di pagamento](/account/invoices-and-payment)
