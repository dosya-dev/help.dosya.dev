---
{
  "articleId": "hc-plan-prepare-over-quota",
  "locale": "it",
  "revision": 1,
  "title": "Prepara un account oltre il limite per un cambio di piano",
  "summary": "Prepara un account che supera il limite futuro: calcola lo spazio in eccesso, scegli se aumentare la capacità o liberare spazio e proteggi i file esistenti dalla perdita di dati.",
  "category": "account",
  "articleSlug": "plan-prepare-over-quota",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/billing.tsx, apps/web/src/components/billing/cancel-dialog.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/subscription.ts e apps/api/src/pages/api/billing/cron.ts il 2026-10-14. La quota di produzione non è stata modificata.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "preparare account oltre il limite cambio piano",
    "dettagli modifica piano e spazio di archiviazione",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "0713a3cb32a893b2bad856473413d98aad122e5796da1c726bc82c4e3829f5e3"
}
---
Il banner di superamento del limite in Billing indica che gli spazi di lavoro di tua proprietà occupano più del limite effettivo dell’account. dosya sospende i caricamenti in tutti gli spazi di lavoro, ma non elimina i file archiviati.


<figure class="help-screenshot"><a href="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp" alt="Banner Over the limit con spazio usato, limite attuale, deficit e azioni Add storage e Free up space." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Rispondi al deficit mostrato aumentando la capacità o riducendo i file conteggiati, poi attendi che lo spazio usato rientri in Total limit. <a href="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Leggi nel banner lo spazio usato, il limite e il valore **[size] over**.
2. Scegli tra **Aggiungi spazio di archiviazione** e **Libera spazio**. Aggiungi capacità sufficiente a coprire lo spazio in eccesso e il prossimo caricamento previsto; se liberi spazio, riduci i byte conteggiati negli spazi di lavoro di tua proprietà sotto il limite.
3. Prima di un downgrade o della scadenza di un pacchetto, calcola il limite futuro sommando al piano base di destinazione gli extra che restano attivi.
4. Completa o interrompi i caricamenti attivi prima di modificare la fatturazione e conserva gli originali locali finché il nuovo limite non è confermato.
5. Dopo aver liberato spazio o effettuato l’acquisto, ricarica Billing e attendi che lo spazio usato non superi **Limite totale**, poi prova a caricare un file piccolo.

Se annulli l’abbonamento, lo spazio a pagamento resta disponibile fino alla fine del periodo e per altri 14 giorni di tolleranza. Un downgrade confermato può entrare in vigore tramite la procedura di aggiornamento dell’abbonamento e comportare conguagli; non presumere che il periodo di tolleranza si applichi anche a un cambio di piano.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Ripartizione dello spazio per stimare quali voci di piano, opzioni aggiuntive, licenze e crediti degli inviti resteranno dopo la modifica." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Calcola il limite futuro dai contributi che restano attivi affinché i caricamenti non rimangano sospesi dopo le modifiche alla fatturazione. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Lo stato rosso **Oltre il limite** scompare quando la capacità aumenta o i dati conteggiati diminuiscono. I file già presenti nel cloud restano presenti per tutta la durata della restrizione.

Se i caricamenti restano sospesi, controlla anche i limiti dello spazio di lavoro e il permesso di caricamento del tuo ruolo, oltre al totale dell’account. Evita checkout duplicati mentre la sincronizzazione con Stripe è in corso.

## Guide correlate

- [Annulla o passa a un piano inferiore](/account/cancel-or-downgrade)
- [Verifica un upgrade dello spazio](/account/plan-verify-storage-upgrade)
