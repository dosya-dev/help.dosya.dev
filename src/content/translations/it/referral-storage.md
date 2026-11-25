---
{
  "articleId": "hc-referrals-earn",
  "locale": "it",
  "revision": 1,
  "title": "Ottenere e controllare lo spazio dagli inviti agli amici",
  "summary": "Ottieni 5 GB per ognuno dei cinque amici idonei, scopri i requisiti di sette giorni e 50 MiB e controlla gli stati di idoneità visibili.",
  "category": "account",
  "articleSlug": "referral-storage",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/referrals.tsx, apps/api/src/lib/referral-bonus.ts, apps/api/src/lib/referral-rules.ts e apps/api/src/lib/referrals.ts il 2026-10-14. L’accredito degli inviti in produzione non è stato provato. Gli stati visibili e la dicitura della soglia sono stati verificati nel codice il 2026-10-22 rispetto a apps/web/src/api/referrals.ts, apps/web/src/pages/referrals.tsx, apps/api/src/lib/referral-rules.ts, apps/api/src/lib/constants.ts e packages/i18n/web/en.catalog.json. La pagina indica attualmente 50 MB; la soglia applicata è 50 MiB.",
  "related": [
    "hc-referrals-troubleshoot",
    "hc-free-plan",
    "hc-storage-usage",
    "hc-plan-choose"
  ],
  "keywords": [
    "spazio inviti agli amici",
    "invitare amico",
    "link di invito agli amici",
    "spazio bonus",
    "stato invito agli amici",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "21cdcf41f889bd518b1bd65375a8a9847e6f68e3e434dc2d7a40fe0e16a0401a"
}
---
Il programma di inviti aggiunge 5 GB per ogni amico idoneo, fino a un massimo di cinque amici accreditati: l’account può ottenere fino a 25 GB.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/referral-storage-workflow-map-2026-10-14.webp" alt="Pagina degli inviti con link personale, stati di copia, idoneità degli amici e avanzamento dello spazio ottenuto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Segui ogni invitato identificato in forma mascherata fino all’accredito di 5 GB, poi controlla l’avanzamento verso il limite di cinque amici. <a class="workflow-map-full" href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri **Invita amici** e scegli **Copia** accanto a **Il tuo link di invito**. L’etichetta diventa **Copiato** per due secondi.
2. Chiedi all’amico di creare il proprio account tramite quel link, verificare l’email, mantenere l’account per almeno sette giorni e possedere almeno 50 MiB di dati archiviati. La pagina indica attualmente 50 MB; la soglia applicata è 50 MiB.
3. Torna a **Amici invitati**. dosya verifica l’idoneità ogni giorno e mostra un’email mascherata insieme a **In attesa di attività**, **In verifica**, **Conteggiato** o **Non idoneo**. I nomi degli stati interni non sono mostrati.
4. Controlla l’avanzamento **Amici conteggiati: [count] su 5** e **+[size] ottenuti**.
5. Apri Fatturazione e trova **Bonus per gli inviti agli amici** in **Riepilogo dello spazio di archiviazione**; contribuisce al totale in grassetto.

Gli inviti non ancora idonei scadono dopo 30 giorni. Gli inviti dalla stessa rete possono essere bloccati, tre registrazioni entro un’ora possono essere trattenute per verifica e un bonus accreditato può essere revocato se l’invitato viene bannato o richiede la cancellazione entro 30 giorni dall’accredito.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Vista dello spazio del piano gratuito, in cui il bonus inviti accreditato aumenta il totale dell’account senza creare un abbonamento a pagamento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Il contributo degli inviti compare come riga separata nel registro e si somma alla quota base dopo il completamento dei requisiti. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Ogni amico idoneo aggiunge esattamente 5 GB fino al limite di cinque premi; il totale in Fatturazione include il bonus accreditato.

**Impossibile caricare gli inviti agli amici. Riprova.** indica che la richiesta di riepilogo non è riuscita. Una riga **In attesa di attività** prima del settimo giorno o di 50 MiB è normale. **In verifica** indica che l’invito attende una verifica; **Non idoneo** non rivela il motivo privato dell’idoneità. Ripetere gli inviti non risolve nessuno dei due stati.

## Guide correlate

- [Capire l’uso dello spazio](/uploading/storage-usage)
- [Scegliere un piano](/account/choose-plan)
