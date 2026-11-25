---
{
  "articleId": "hc-plan-choose",
  "locale": "it",
  "revision": 1,
  "title": "Scegliere un piano adatto allo spazio necessario",
  "summary": "Confronta capacità, prezzi e limiti operativi dei piani dosya attuali, poi scegli un intervallo di fatturazione nel catalogo aggiornato prima del pagamento.",
  "category": "account",
  "articleSlug": "choose-plan",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente rispetto a apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/lib/plans.ts e apps/api/src/lib/addons.ts il 2026-10-14. Catalogo e pagamento in produzione non sono stati provati. Prezzi, capacità dei piani e fine delle vendite di spazio aggiuntivo ai nuovi acquirenti verificati sul codice sorgente il 2026-11-02 rispetto a apps/api/src/lib/plans.ts e apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-free-plan",
    "hc-storage-usage",
    "hc-plan-upgrade-storage",
    "hc-plan-cancel-downgrade"
  ],
  "keywords": [
    "scegliere piano",
    "piano spazio di archiviazione",
    "piano fatturazione",
    "spazio di archiviazione disponibile",
    "confronto piani",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "e8874c33cafacf0f33ddd6f60e57b3b260b9594ddb5d28a10a244d6eea68885d"
}
---
Usa il selettore aggiornato: dosya carica piani attivi e prezzi dal catalogo di fatturazione. Le capacità di riserva sono Gratis 5 GB, Starter 100 GB, Plus 500 GB, Pro 1 TB, Business 2 TB, poi 4 TB, 6 TB, 8 TB, 10 TB e 20 TB.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/choose-plan-workflow-map-2026-10-14.webp" alt="Selettore dei piani con schede dei livelli attivi, intervallo mensile o annuale, spazio incluso e percorso di revisione del carrello." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confronta le schede aggiornate e i limiti operativi, poi controlla intervallo e importo scelti prima dell'autorizzazione Stripe. <a class="workflow-map-full" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Fatturazione** e controlla l'utilizzo degli spazi di lavoro di tua proprietà e **Limite totale**.
2. Scegli **Scegli un piano** se non hai un abbonamento, oppure **Cambia piano** se ne hai uno. Confronta le schede e lo spazio incluso.
3. Passa da mensile ad annuale solo se l'elemento del catalogo scelto supporta tale intervallo. Il carrello usa l'intervallo mostrato sia per il piano sia per gli extra.
4. Considera anche i limiti operativi del piano. I valori di riserva attuali consentono 1/3/10/25/illimitati siti WordPress da Gratis a Business, con limiti di conservazione delle copie di sicurezza di 7/30/90/180/365 giorni. Le capacità da 4 TB a 20 TB hanno gli stessi limiti di Business.
5. Controlla il carrello, il risultato della promozione e l'importo aggiornato prima di passare a Stripe o applicare una modifica all'abbonamento esistente.

I prezzi mensili di riserva attuali sono $1,49 Starter, $2,49 Plus, $4,49 Pro, $6,99 Business, $12,99 per 4 TB, $19,49 per 6 TB, $25,99 per 8 TB, $32,49 per 10 TB e $64,99 per 20 TB; quelli annuali sono $14,99, $24,99, $44,99, $64,99, $129,99, $194,99, $259,99, $324,99 e $649,99. Nell'UE il pagamento è in euro: €1,49, €2,49, €3,99, €6,49, €11,99, €17,99, €23,99, €29,99 e €59,99 al mese, oppure €14,99, €24,99, €39,99, €59,99, €119,99, €179,99, €239,99, €299,99 e €599,99 all'anno. Il pagamento annuale fa risparmiare il 16% rispetto a quello mensile, e il 22% su Business. Gli abbonamenti esistenti passano al nuovo prezzo inferiore al rinnovo successivo, senza conguaglio. Fa fede il selettore, perché gli amministratori possono modificare i valori attivi del catalogo.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Ripartizione dello spazio con piano base, extra, credito per inviti e Total limit per pianificare la capacità." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa il dettaglio per calcolare la capacità base necessaria del nuovo livello dopo aver conteggiato tutti i contributi separati. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il livello scelto copre l'utilizzo attuale e la crescita prevista, e il pagamento indica chiaramente intervallo e importo prima dell'autorizzazione.

Un piano inferiore all'utilizzo attuale non rimuove i dati, ma l'account oltre il limite non può ricevere nuovi caricamenti. Gli extra di spazio non sono più venduti ai nuovi acquirenti: scegli una capacità maggiore se serve più spazio.

## Guide correlate

- [Stimare lo spazio prima di passare a un piano superiore](/account/plan-estimate-storage-upgrade)
- [Passare a un piano superiore o aggiungere spazio](/account/upgrade-storage)
