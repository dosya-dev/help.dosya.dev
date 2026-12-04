---
{
  "articleId": "hc-billing-apply-coupon",
  "locale": "it",
  "revision": 2,
  "title": "Applicare una promozione o un coupon",
  "summary": "Verifica se un codice promozionale è valido per l’intervallo di fatturazione scelto e se ci sono riscatti disponibili, poi controlla durata, sconto e totale prima dell’acquisto.",
  "category": "account",
  "articleSlug": "billing-apply-coupon",
  "status": "published",
  "lastReviewed": "2026-12-02",
  "verification": "Esaminato da apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/coupon/validate.ts, apps/api/src/lib/billing/promo-interval.ts e apps/api/src/lib/billing/promo-seats.ts. Nessun codice reale riscattato e nessuna ricerca effettuata in produzione o su Stripe.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "applicare codice promozionale dosya",
    "coupon archiviazione cloud",
    "sconto fatturazione",
    "codice promozione annuale"
  ],
  "sourceRevision": 7,
  "sourceHash": "a92a1437342e368bce0badbac3e060a8976732c66c8616d7093bae4b113dcf5d"
}
---
Un codice promozionale viene verificato rispetto al carrello **Mensile** o **Annuale** attivo prima del pagamento o dell’aggiornamento dell’abbonamento. Se valido, compare **Codice [CODICE] applicato**, viene aggiunta una riga **Sconto** e **Totale** viene ricalcolato. La sola verifica non addebita l’account né consuma il codice.

I codici possono essere limitati per intervallo di fatturazione, scadenza, stato di attivazione, numero totale di riscatti disponibili, durata dello sconto, valuta o prodotti idonei. Il server verifica di nuovo il codice quando invii il checkout o aggiorni un abbonamento esistente; non affidarti a uno sconto calcolato manualmente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" alt="Scelta del piano: selezione del periodo di fatturazione, applicazione di Promo code e controllo delle righe Discount e Total." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scegli il periodo di fatturazione prima di applicare il codice, poi verifica la durata e il totale ricalcolato del carrello. <a class="workflow-map-full" href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Fatturazione**, poi scegli **Scegli un piano** o **Cambia piano**.
2. Scegli prima **Mensile** o **Annuale**. I codici limitati a un intervallo vengono valutati rispetto a questa scelta.
3. Scegli il piano e i componenti aggiuntivi in modo che il carrello rifletta l’acquisto desiderato.
4. Inserisci il codice in **Codice promozionale** e scegli **Applica**.
5. Leggi la conferma. Uno sconto monouso indica **sconto solo sul primo pagamento**; una promozione ripetuta indica per quanti mesi si applica.
6. Verifica che compaia una riga verde **Sconto** e che **Totale** mostri il periodo previsto `/mese` o `/anno`.
7. Se hai già un abbonamento, controlla anche la riga del conguaglio: **Addebito di oggi (conguaglio)** se la modifica costa di più, oppure **Prossima fattura stimata, incluso il conguaglio** se costa di meno. Lo sconto della promozione e il conguaglio vengono calcolati separatamente.
8. Continua solo dopo aver verificato che il riepilogo del checkout o dell’aggiornamento mostri ancora piano, intervallo, spazio di archiviazione e importo scontato desiderati.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Panoramica dei piani per scegliere l’abbonamento di archiviazione desiderato prima di applicare una promozione." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Individua prima il piano di destinazione; un coupon cambia le condizioni di prezzo senza cambiare implicitamente il piano di archiviazione scelto. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Errori e limiti

- **Enter a promo code** indica che il campo inviato era vuoto dopo la rimozione degli spazi iniziali e finali.
- **That promo code is invalid or expired** indica un codice sconosciuto o non disponibile.
- **This code is for yearly billing only.**, o il messaggio equivalente per il mensile, indica che il carrello usa il periodo errato.
- **This code cannot be used with this billing period.** indica che l’elenco degli intervalli configurati non consente la scelta.
- **This code has no seats left.** indica che i riscatti Stripe e quelli manuali registrati per la campagna hanno raggiunto il limite.
- **Too many promo code attempts. Try again in [n] minutes.** indica il blocco dell’account dopo ripetuti tentativi con codici sconosciuti. Un limite per IP consente inoltre al massimo 30 tentativi di ricerca al minuto.

Passare da Annuale a Mensile o viceversa rimuove automaticamente un codice limitato all’altro periodo e ne spiega il motivo. Applica un altro codice idoneo o ripristina l’intervallo supportato.

## Risultato previsto

Il codice resta associato all’intervallo scelto, la durata è chiara e le righe Sconto e Totale sono coerenti prima di qualsiasi pagamento o aggiornamento dell’abbonamento.

## Guide correlate

- [Controllare fatture e pagamenti](/account/invoices-and-payment)
- [Scegliere o cambiare piano](/account/choose-plan)
