---
{
  "articleId": "hc-plan-upgrade-storage",
  "locale": "it",
  "revision": 1,
  "title": "Passare a un piano superiore o aggiungere spazio",
  "summary": "Scegli un piano più capiente, fino a 20 TB, controlla i prezzi aggiornati e verifica la capacità dell’account dopo l’elaborazione di Stripe. Le opzioni aggiuntive di spazio non sono più vendute.",
  "category": "account",
  "articleSlug": "upgrade-storage",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente rispetto a apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/lib/addons.ts, apps/api/migrations/0062_billing_v2_seed.sql, apps/api/src/pages/api/billing/checkout.ts e apps/api/src/pages/api/billing/subscription.ts il 2026-10-14. Il checkout in produzione non è stato verificato. Prezzi, dimensioni dei piani e fine della vendita di opzioni aggiuntive di spazio ai nuovi acquirenti verificati nel codice il 2026-11-02 rispetto a apps/api/src/lib/plans.ts e apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-plan-choose",
    "hc-storage-usage",
    "hc-billing-invoices",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "passare a un piano superiore",
    "aggiungere spazio",
    "opzione aggiuntiva di spazio",
    "checkout fatturazione",
    "aumentare quota",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "a3fb3d0842e6f2aaaf225e091521d998361152a76925be8b6f7ad2b90bd69de3"
}
---
Usa **Cambia piano** e scegli una dimensione maggiore, fino a 20 TB, se ti serve più spazio. Le opzioni aggiuntive di spazio non sono più vendute ai nuovi acquirenti. Se ne paghi già una, resta nel tuo account e viene fatturata come prima.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" alt="Procedura Billing con Change plan, Add storage, quantità nel catalogo aggiornato, verifica Stripe e Total limit sincronizzato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scegli un piano più capiente, autorizzalo una volta e attendi la voce risultante nel riepilogo. <a class="workflow-map-full" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Annota la quantità usata in Fatturazione, la riga del piano base, gli extra e **Limite totale**.
2. Scegli **Cambia piano** per una nuova capacità base o un nuovo limite di funzionalità. **Aggiungi spazio** non elenca più opzioni aggiuntive di spazio.
3. Scegli periodicità di fatturazione e dimensione nel catalogo aggiornato. Le dimensioni vanno da 100 GB, 500 GB, 1 TB e 2 TB fino a 4 TB, 6 TB, 8 TB, 10 TB e 20 TB.
4. Controlla l’importo Stripe o il conguaglio dell’abbonamento esistente, poi invia l’azione una sola volta.
5. Attendi **Acquisto completato** o **Piano aggiornato** e verifica la riga risultante e il totale prima di riprendere caricamenti grandi.

Il selettore mostra catalogo e prezzi aggiornati. I cambi di piano conservano i pacchetti personalizzati attivi. Se il piano scelto è più piccolo di quello attuale, dosya richiede una conferma separata per il passaggio a un piano inferiore.


<figure class="help-screenshot"><a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="Errore di quota visualizzato quando il caricamento richiesto supera la capacità attualmente disponibile dell’account o dello spazio di lavoro." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Dopo il passaggio a un piano superiore, riprova solo quando il limite totale mostrato in Fatturazione e ogni limite specifico dello spazio di lavoro sono sufficienti per il caricamento. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Risultato previsto

Fatturazione mostra il piano base desiderato e il limite effettivo di spazio aumenta della quantità prevista.

Se la pagina di conferma mostra ancora **Aggiunta dello spazio di archiviazione**, attendi gli otto nuovi controlli a intervalli di 2,5 secondi e usa Retry se disponibile. Segnala un pagamento con carta completato ma con Fatturazione non aggiornata, indicando la fattura; non acquistare di nuovo.

## Guide correlate

- [Scegliere un piano](/account/choose-plan)
- [Verificare un cambio di piano](/account/verify-plan-change)
