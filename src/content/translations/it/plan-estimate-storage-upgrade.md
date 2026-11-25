---
{
  "articleId": "hc-plan-estimate-storage-upgrade",
  "locale": "it",
  "revision": 1,
  "title": "Stimare lo spazio necessario prima di passare a un piano superiore",
  "summary": "Calcola la capacità considerando l’uso degli spazi di lavoro che possiedi, piano base, opzioni aggiuntive, licenze e inviti agli amici prima di scegliere un piano o la quantità di spazio.",
  "category": "account",
  "articleSlug": "plan-estimate-storage-upgrade",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/billing.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/addons.ts e apps/api/migrations/0062_billing_v2_seed.sql il 2026-10-14. La capacità in produzione non è stata modificata. Prezzi, dimensioni dei piani e fine della vendita di opzioni aggiuntive di spazio ai nuovi acquirenti verificati nel codice il 2026-11-02 rispetto a apps/api/src/lib/plans.ts e apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "stimare spazio per piano superiore",
    "dettagli modifica piano e spazio",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 6,
  "sourceHash": "fed3c3aedea16ecd361ec8657a4d6af2e9270db5b9b1c2c8a0f215e19f6686ca"
}
---
Basa la stima sull’uso degli spazi di lavoro che possiedi: il numeratore in Fatturazione somma lo spazio di tutti gli spazi di lavoro di tua proprietà.


<figure class="help-screenshot"><a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp" alt="Procedura di stima della capacità con spazio utilizzato, Total limit, crescita prevista e opzioni del catalogo Add storage." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Sottrai il limite attuale dall’utilizzo previsto, includi un margine operativo e confronta le dimensioni dei piani nel catalogo aggiornato. <a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Annota **[used] used** e **Limite totale** in Fatturazione. Sottrai il limite dai byte utilizzati per trovare un eventuale deficit.
2. Aggiungi al valore utilizzato attuale i caricamenti previsti e un margine operativo. Gli spazi di lavoro condivisi di proprietà altrui incidono sul totale del loro proprietario, non sul tuo.
3. Fai un inventario delle voci: piano base, quantità di ogni opzione aggiuntiva, pacchetti riscattati attivi e bonus degli inviti agli amici.
4. Confronta la previsione con le capacità del catalogo aggiornato. I valori di riferimento statici sono 5 GB Gratis, 100 GB Starter, 500 GB Plus, 1 TB Pro, 2 TB Business, poi 4 TB, 6 TB, 8 TB, 10 TB e 20 TB.
5. Se manca solo capacità, usa **Cambia piano** e scegli la dimensione minima che copre la previsione e il margine. Le opzioni aggiuntive di spazio non sono più vendute ai nuovi acquirenti. Quelle che hai già restano nel tuo account.

Il selettore calcola in gigabyte binari (1 GB = 1.073.741.824 byte); il catalogo mostrato determina disponibilità e prezzi. Lascia margine per i caricamenti in corso e la conservazione delle copie di sicurezza, invece di scegliere un totale uguale al valore arrotondato di oggi.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Ripartizione dello spazio con piano base, quantità delle opzioni aggiuntive, pacchetti riscattati, inviti agli amici e totale effettivo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Elenca ogni componente prima di calcolare la capacità aggiuntiva necessaria per tutti gli spazi di lavoro di proprietà dell’account. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Risultato previsto

Il piano scelto e gli extra superano l’uso attuale negli spazi di lavoro posseduti e la previsione, con un margine documentato che evita un immediato errore di quota.

Se la somma delle voci visibili differisce brevemente da **Limite totale**, usa il totale come limite effettivo e ricarica dopo la sincronizzazione. Verifica separatamente tutti i limiti dei singoli spazi di lavoro.

## Guide correlate

- [Scegliere un piano](/account/choose-plan)
- [Esaminare il checkout dell’upgrade](/account/plan-review-upgrade-checkout)
