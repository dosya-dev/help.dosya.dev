---
{
  "articleId": "hc-plan-cancel-downgrade",
  "locale": "it",
  "revision": 2,
  "title": "Disdire o passare a un piano inferiore senza perdere traccia dei file",
  "summary": "Programma la disdetta o conferma un piano inferiore, verifica il conguaglio e gli effetti sullo spazio e intervieni prima che i caricamenti vengano sospesi.",
  "category": "account",
  "articleSlug": "cancel-or-downgrade",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato in locale il 2026-10-14 su apps/web/src/components/billing/cancel-dialog.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/cancel.ts, apps/api/src/pages/api/billing/subscription.ts e apps/api/src/pages/api/billing/cron.ts. La fatturazione in produzione non è stata modificata.",
  "related": [
    "hc-plan-choose",
    "hc-storage-usage",
    "hc-download-files",
    "hc-account-deletion"
  ],
  "keywords": [
    "disdire abbonamento",
    "passare a un piano inferiore",
    "data di fine fatturazione",
    "oltre il limite di spazio",
    "riprendere abbonamento",
    "archiviazione cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "929bc3a82636a0bc3235e4b9cff8924884e78bf023604412553512d5a96b7f04"
}
---
La disdetta e il passaggio a un piano inferiore sono operazioni diverse. **Disdici l’abbonamento** programma la fine dell’abbonamento e di tutte le opzioni aggiuntive; **Cambia piano** applica subito il nuovo piano, con il conguaglio calcolato da Stripe.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" alt="Schema delle scelte in Billing: Cancel subscription o Change plan, con effetto a fine periodo o immediato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dopo la disdetta compaiono lo stato Disdetta in corso e una data di fine; un piano inferiore confermato sostituisce quello attivo modificando l’abbonamento. <a class="workflow-map-full" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. In Fatturazione confronta lo spazio utilizzato negli spazi di lavoro di tua proprietà con **Limite totale** e la capacità del piano di destinazione.
2. Per interrompere il rinnovo, scegli **Disdici l’abbonamento**, leggi **Vuoi disdire l’abbonamento?** e conferma. **Mantieni l’abbonamento** chiude la finestra senza modificare la fatturazione.
3. Il piano e tutte le opzioni aggiuntive restano attivi fino alla data di fine mostrata. Il limite precedente resta valido per altri 14 giorni di tolleranza, poi si applica il limite di 5 GB del piano gratuito.
4. Per passare invece a un piano a pagamento inferiore, scegli **Cambia piano**. dosya chiede una seconda conferma che indica piano e capacità attuali e quelli nuovi.
5. Dopo una delle due azioni, ricarica Fatturazione. La disdetta mostra **Disdetta in corso**, **Termina il [data]** e **Riprendi abbonamento**; un cambio piano apre la pagina di conferma e la ricevuta.

I file non vengono mai eliminati automaticamente per la disdetta o il superamento della quota. Quando l’utilizzo supera il limite effettivo, i caricamenti vengono sospesi in tutti gli spazi di lavoro di tua proprietà finché non liberi spazio o aumenti la capacità.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Storage ledger e Total limit: confronto dell’utilizzo negli spazi di lavoro di tua proprietà con la capacità dopo disdetta o passaggio a un piano inferiore." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prima di scegliere meno spazio, annota ogni voce che contribuisce alla capacità e il totale in grassetto: con meno spazio i caricamenti potrebbero essere sospesi. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La disdetta è programmata per la fine del periodo e può essere annullata, oppure è attivo il piano inferiore confermato. I file esistenti restano leggibili secondo i normali permessi.

Usa **Riprendi abbonamento** prima della data di fine per annullare la disdetta. Se hai scelto per errore un piano inferiore, apri di nuovo **Cambia piano** e scegli il piano desiderato; la correzione può generare un altro conguaglio Stripe.

Hai acquistato il piano nell’App Store o su Google Play? Disdicilo lì, come spiega la guida per [gestire un piano dello store](/account/store-plan-manage). Per sapere cosa succede ai tuoi file dopo la fine di un piano, leggi [cosa succede a un account inattivo o a un piano terminato](/account/inactive-account-ended-plan).

## Guide correlate

- [Preparare un account oltre quota](/account/plan-prepare-over-quota)
- [Controllare un passaggio a un piano inferiore in sospeso](/account/plan-review-pending-downgrade)
