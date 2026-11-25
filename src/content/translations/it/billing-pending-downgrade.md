---
{
  "articleId": "hc-billing-pending-downgrade",
  "locale": "it",
  "revision": 1,
  "title": "Informazioni sul passaggio a un piano inferiore in sospeso",
  "summary": "Controlla lo stato della disdetta, la fine del periodo pagato e i 14 giorni di tolleranza per lo spazio, e scopri quando si applicano i limiti del piano gratuito.",
  "category": "account",
  "articleSlug": "billing-pending-downgrade",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato con apps/web/src/pages/billing.tsx, apps/web/src/components/billing/cancel-dialog.tsx, apps/api/src/pages/api/billing/cancel.ts e apps/api/src/pages/api/billing/status.ts. Nessuna sessione Stripe, abbonamento di produzione o richiesta esterna creata.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "passaggio piano inferiore in sospeso",
    "disdetta abbonamento dosya",
    "limite spazio piano gratuito",
    "fatturazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "95481dab64a8b1c664e820199f31731ba52dece08cf551acd147488a5dcaefb5"
}
---
Nella pagina Fatturazione di dosya, un passaggio a un piano inferiore in sospeso indica che l’abbonamento terminerà alla fine del periodo pagato corrente. La pagina mostra **Disdetta in corso** e **Termina il [data]**. Il piano e tutte le opzioni aggiuntive dell’abbonamento restano attivi fino a quella data: il passaggio non è immediato.

Dopo la fine del periodo pagato, dosya mantiene il limite di spazio precedente per un **periodo di tolleranza di 14 giorni**. Alla scadenza si applica il limite di **5 GB** del piano gratuito. I file non vengono eliminati automaticamente. Se lo spazio utilizzato supera il limite disponibile, i nuovi caricamenti sono bloccati finché non liberi spazio o ripristini spazio a pagamento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" alt="Cronologia della disdetta dalla fine del piano a pagamento ai 14 giorni di tolleranza per lo spazio, fino al limite del piano gratuito." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Leggi prima la data <strong>Termina il</strong>, poi considera i 14 giorni separati di tolleranza per lo spazio prima che entri in vigore il limite gratuito. <a class="workflow-map-full" href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Accedi all’account proprietario dell’abbonamento e apri **Fatturazione**. La fatturazione riguarda l’account: cambiare spazio di lavoro attivo non seleziona un altro cliente di fatturazione.
2. Trova il riquadro color ambra. Verifica che indichi **Termina il [data]** e che il badge dell’abbonamento mostri **Disdetta in corso**.
3. Leggi lo spazio attuale sotto la data di fine e confrontalo con **Riepilogo dello spazio di archiviazione → Limite totale** e con lo spazio utilizzato.
4. Annota la data di fine del periodo pagato. Fino ad allora il piano attuale, le opzioni aggiuntive e lo spazio previsto restano attivi.
5. Aggiungi 14 giorni a quella data per calcolare il periodo di tolleranza per lo spazio. Usa la data mostrata come punto di partenza perché gli intervalli di fatturazione e i rinnovi variano da un account all’altro.
6. Se vuoi mantenere l’abbonamento, scegli **Riprendi abbonamento** prima della data di fine. La pagina Fatturazione dovrebbe tornare a mostrare **Attivo** e una data di rinnovo.
7. Se intendi proseguire con il piano gratuito, riduci lo spazio utilizzato avvicinandoti a 5 GB e, se necessario, svuota il cestino prima della scadenza del periodo di tolleranza.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Riferimento allo spazio del piano gratuito per confrontare i futuri 5 GB con l’utilizzo attuale dell’account." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Lo spazio futuro del piano gratuito è <strong>5 GB</strong>; confrontalo con l’utilizzo attuale dell’intero account prima della fine programmata dell’abbonamento. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa resta e cosa cambia

La disdetta programmata riguarda il piano, le opzioni aggiuntive e qualsiasi pacchetto personalizzato compreso nello stesso abbonamento. Non elimina i file archiviati. I pacchetti esterni riscattati e le altre fonti di diritti sono riportati separatamente nel riepilogo dello spazio di archiviazione e possono restare disponibili in base al loro stato.

La pagina può mostrare **Prossima fattura** solo se è prevista una fattura futura e non è programmata la disdetta. È normale che non compaia durante **Disdetta in corso**.

## Risoluzione dei problemi

Se **Riprendi abbonamento** non funziona, la pagina mostra l’errore di fatturazione ricevuto. Aggiorna Fatturazione prima di riprovare, così lo stato visualizzato corrisponde a quello registrato dal fornitore. Se l’account indica **Nessun abbonamento**, non c’è una disdetta a fine periodo da annullare.

Se lo spazio utilizzato supera il limite successivo, scaricare i file non libera spazio nel cloud. Elimina gli elementi non necessari e svuota il cestino oppure ripristina spazio a pagamento prima di tentare nuovi caricamenti.

## Risultato previsto

Puoi individuare l’ultimo giorno del piano a pagamento, i successivi 14 giorni di tolleranza per lo spazio e i futuri 5 GB disponibili, e verificare se puoi ancora riprendere l’abbonamento.

## Guide correlate

- [Controllare fatture e pagamenti](/account/invoices-and-payment)
- [Scegliere o cambiare piano](/account/choose-plan)
