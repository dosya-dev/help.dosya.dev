---
{
  "articleId": "hc-billing-intervals",
  "locale": "it",
  "revision": 2,
  "title": "Confrontare fatturazione mensile e annuale",
  "summary": "Confronta i carrelli mensile e annuale per verificare il totale esatto, la disponibilità dei piani, opzioni aggiuntive, promozioni e anteprima del conguaglio dell’abbonamento esistente.",
  "category": "account",
  "articleSlug": "billing-intervals",
  "status": "published",
  "lastReviewed": "2026-12-02",
  "verification": "Esaminati apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/components/billing/plan-selector.tsx, apps/web/src/lib/billing/cart-math.ts e apps/api/src/lib/billing/cart.ts. Il confronto ha usato solo dati del repository senza inviare nulla in produzione o a Stripe. L’indicazione annuale è stata verificata sul codice il 2026-11-02 rispetto a apps/web/src/components/billing/plan-chooser.tsx e apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "fatturazione mensile o annuale",
    "piano annuale dosya",
    "prezzo piano di archiviazione cloud",
    "intervallo di fatturazione"
  ],
  "sourceRevision": 8,
  "sourceHash": "9f93dfed1bfc5be5d71ff17494f923d84666c923252439d79c66845cf014a6dc"
}
---
I pulsanti **Mensile** e **Annuale** regolano il carrello per il cambio di piano: piano base, opzioni aggiuntive, idoneità alle promozioni e totale. Quando sono disponibili prezzi annuali, **Annuale** mostra la percentuale di risparmio per un anno per la dimensione scelta: 16% per la maggior parte, 22% per Business. Il totale esatto del carrello resta il valore da confrontare.

Un piano o un’opzione aggiuntiva può essere disponibile solo con un intervallo. Cambiare periodo può rimuovere opzioni non disponibili, invalidare un codice limitato a un intervallo o rendere il piano scelto indisponibile. Leggi ogni messaggio prima di inviare.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" alt="Confronto nel selettore dei piani tra i totali Monthly e Annual, spazio, disponibilità delle opzioni aggiuntive e conguaglio stimato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cambia intervallo mantenendo lo stesso piano, poi confronta <strong>Totale</strong>, <strong>Nuovo spazio</strong> e gli eventuali avvisi su opzioni aggiuntive o promozioni. <a class="workflow-map-full" href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Fatturazione** e scegli **Scegli un piano** o **Cambia piano**.
2. Scegli **Mensile** e il piano che stai valutando.
3. Annota il prezzo di ogni voce, lo **Sconto** se presente, il **Totale …/mese**, il **Nuovo spazio** e, se hai già un abbonamento, la riga del conguaglio: **Addebito di oggi (conguaglio)** se la modifica costa di più o se passi da Mensile ad Annuale o viceversa, oppure **Prossima fattura stimata, incluso il conguaglio** se costa di meno.
4. Scegli **Annuale** senza cambiare piano. Annota **Totale …/anno** e le altre voci già considerate.
5. Controlla ogni opzione aggiuntiva. Se non è disponibile, il selettore indica che l’opzione non è venduta con fatturazione annuale o mensile e la esclude dall’acquisto.
6. Riapplica o rivaluta il codice promozionale se il selettore lo rimuove al cambio di intervallo.
7. Se hai già un abbonamento, confronta l’importo del conguaglio con quello che paghi a ogni rinnovo. Se passi da Mensile ad Annuale o viceversa, oggi ti viene addebitato il prezzo del nuovo periodo meno un credito per la parte non usata di quello in corso: non è quindi il normale prezzo annuale o mensile.
8. Invia solo dopo aver verificato che intervallo, spazio totale e carrello finale corrispondano alla tua scelta.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Panoramica dei piani prima di aprire il carrello e confrontare i prezzi degli abbonamenti mensili e annuali." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Parti dal piano attuale mostrato in Fatturazione, poi confronta i prezzi disponibili per intervallo nel selettore attivo. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Come confrontare i prezzi

I prezzi annuali sono addebitati una volta all’anno e quelli mensili ogni mese. Per confrontarli alla pari, dividi il totale annuale per 12 per ottenere un costo medio mensile oppure moltiplica il totale mensile per 12 per una proiezione annuale. Imposte e adeguamenti calcolati dal fornitore possono cambiare l’importo finale addebitato: fai riferimento al carrello e al riepilogo del checkout.

Scegliere un piano base più piccolo sostituisce quello attuale anche se le opzioni aggiuntive mantengono alto lo spazio totale. Per passare a un piano base inferiore dosya richiede la casella **Sì, passa a [piano]**. Le opzioni aggiuntive e i pacchetti riscattati restano, salvo che il selettore indichi esplicitamente che un’opzione non è disponibile nel nuovo intervallo.

## Risoluzione dei problemi

Se un piano indica che non è disponibile con fatturazione annuale o mensile, torna indietro o scegli un altro piano. Se cambiando intervallo viene rimosso un codice, il messaggio indica il codice e il periodo a cui è limitato. La risposta del server **Invalid billing interval** indica che il periodo inviato non era né month né year.

## Risultato previsto

Puoi spiegare il totale ricorrente esatto, lo spazio di archiviazione disponibile, le opzioni aggiuntive incluse, lo stato della promozione e il conguaglio immediato per l’intervallo scelto.

## Guide correlate

- [Controllare fatture e pagamenti](/account/invoices-and-payment)
- [Scegliere o cambiare piano](/account/choose-plan)
