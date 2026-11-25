---
{
  "articleId": "hc-plan-review-pending-downgrade",
  "locale": "it",
  "revision": 1,
  "title": "Controlla un downgrade del piano in sospeso",
  "summary": "Controlla un passaggio confermato a un piano inferiore, gli effetti immediati sullo spazio e il conguaglio, poi correggi il piano prima che la quota blocchi di nuovo i caricamenti.",
  "category": "account",
  "articleSlug": "plan-review-pending-downgrade",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/subscription.ts e apps/api/src/pages/api/billing/cancel.ts il 2026-10-14. Gli abbonamenti di produzione non sono stati modificati.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "controllare downgrade del piano in sospeso",
    "dettagli modifica piano e spazio di archiviazione",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "30a56a0c9176cff0cf6a1649e596d3035e0fc04ee0384412939f4dfeed213467"
}
---
dosya non mostra un elenco di downgrade programmati. Il passaggio a un piano inferiore tramite **Cambia piano** aggiorna l’abbonamento esistente; solo l’annullamento completo viene programmato per la fine del periodo.


<figure class="help-screenshot"><a href="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp" alt="Stati Billing che confrontano una sostituzione applicata con Change plan e un abbonamento Cancelling con la sua data di fine." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Una riduzione del livello produce Plan updated, mentre l’annullamento dell’intero abbonamento mostra Cancelling, Ends e Resume subscription. <a href="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri Billing e controlla se la pagina mostra il nuovo piano o lo stato di annullamento color ambra.
2. Per una riduzione di livello, leggi l’avviso obbligatorio: **This replaces your [current] plan ([capacity]) with [new] ([capacity]).** Invia solo dopo questa conferma esplicita.
3. In caso di successo, controlla **Piano aggiornato**, il nuovo piano e il nuovo intervallo, **Prossima fattura** e **Limite totale**. Stripe crea conguagli per il cambio della voce.
4. Per l’annullamento, cerca invece **Disdetta in corso**, **Ends [date]** e **Riprendi abbonamento**. Lo spazio a pagamento resta disponibile fino alla data di fine più 14 giorni di tolleranza.
5. Confronta l’utilizzo attuale con il limite effettivo dopo la modifica e correggi subito il piano se l’account è ora oltre quota.

Le voci personalizzate dell’abbonamento concesse da un amministratore restano quando cambi piano autonomamente. Le quantità delle opzioni aggiuntive dipendono dal carrello inviato e possono cambiare indipendentemente dal piano base.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Dettaglio dello spazio con la nuova riga del piano base e Total limit dopo l’entrata in vigore di un livello inferiore." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confronta l’utilizzo attuale con questo limite effettivo dopo la modifica e ripristina rapidamente la capacità se l’account è finito oltre quota. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L’interfaccia mostra chiaramente se il cambio di piano è già stato applicato o se è stato programmato l’annullamento dell’intero abbonamento; non esiste uno stato ambiguo di “downgrade in sospeso”.

Se è diventato attivo il piano sbagliato, riapri **Cambia piano** e ripristina quello desiderato. Il ripristino può creare un secondo conguaglio, quindi conserva entrambi gli stati della ricevuta per la riconciliazione.

## Guide correlate

- [Annulla o passa a un piano inferiore](/account/cancel-or-downgrade)
- [Verifica un cambio di piano](/account/verify-plan-change)
