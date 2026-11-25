---
{
  "articleId": "hc-referrals-troubleshoot",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere i problemi di una ricompensa per invito mancante",
  "summary": "Verifica una ricompensa per invito mancante: stato pubblico, requisiti di sette giorni e 50 MiB, accredito giornaliero e limite di 25 GB.",
  "category": "troubleshooting",
  "articleSlug": "referral-rewards",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/referrals.tsx, apps/web/src/api/referrals.ts, apps/api/src/pages/api/referrals.ts, apps/api/src/lib/referrals.ts, apps/api/src/lib/referral-rules.ts, apps/api/src/lib/referral-bonus.ts, apps/cron/src/index.ts. Il comportamento in produzione per “Risolvere i problemi di una ricompensa per invito mancante” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-referrals-earn",
    "hc-free-plan",
    "hc-billing-troubleshoot",
    "hc-contact-support"
  ],
  "keywords": [
    "ricompensa invito agli amici mancante",
    "invito agli amici in attesa",
    "bonus non accreditato",
    "problemi invito agli amici",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "b06320d4f0cc1013e3b03fedc6f20a3097f0478ad6dce00852fe462fbb7f4499"
}
---
Le ricompense dipendono dall'attribuzione dell'invito alla registrazione, età dell'account, email verificata, spazio posseduto, accredito giornaliero e controlli antiabuso. La riga pubblica nasconde volutamente i dettagli privati delle regole.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" alt="Quattro riquadri mostrano come trovare l'invitato mascherato, leggere lo stato pubblico, attendere il controllo giornaliero e verificare Counted con Referral bonus." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verifica l'attribuzione della registrazione e i tempi pubblicati per ottenere la ricompensa prima di confrontare lo spazio assegnato o contattare l'assistenza in privato. <a class="workflow-map-full" href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Invita amici** e trova l'email mascherata dell'invitato sotto **Amici invitati**. Se non compare alcuna riga, verifica in privato se l'URL di invito completo è stato usato durante la registrazione originale dell'account.
2. Leggi l'etichetta mostrata: **In attesa di attività**, **In verifica**, **Conteggiato** o **Non idoneo**. I nomi interni degli stati in attesa o accreditati non sono visibili a chi invita.
3. Per **In attesa di attività**, chiedi alla persona invitata di verificare la propria email, attendi che l'account abbia sette giorni e che possieda almeno 50 MiB di file archiviati. Non chiederle la password o i link privati ai file.
4. Attendi il controllo dei requisiti, eseguito una volta al giorno. La risposta relativa all'invito può anche rimanere nella cache privata fino a 30 secondi: ricaricare subito e ripetutamente non forza l'accredito.
5. Quando la riga diventa **Conteggiato**, confronta il progresso con la voce **Bonus per gli inviti agli amici** nella fatturazione. Ogni amico idoneo assegna 5 GB, fino a cinque amici e 25 GB complessivi.
6. Se il risultato resta incoerente, contatta l'assistenza in privato indicando email mascherata, ora approssimativa della registrazione, URL di invito usato ed etichetta visibile. I motivi antiabuso restano riservati anche quando il personale può eseguire una verifica.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Pannello della quota dell'account dosya usato dopo che una riga di invito diventa Counted." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Verifica lo spazio solo dopo che lo stato pubblico dell'invito indica Counted e l'accredito giornaliero è stato eseguito. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La ricompensa può mancare per attribuzione assente, **In attesa di attività**, **In verifica**, **Non idoneo**, tempi del controllo giornaliero, limite delle ricompense o discrepanza nel registro; una ricompensa conteggiata compare come **Bonus per gli inviti agli amici**.

Un invito che non soddisfa mai i requisiti scade dopo 30 giorni. Una ricompensa conteggiata può essere revocata nei 30 giorni previsti se l'account invitato viene bannato o ne richiede l'eliminazione.

Codici sconosciuti, inviti a sé stessi e account invitati duplicati non producono alcun effetto né avviso alla registrazione. Aprire il link dopo la creazione di un account non può attribuire retroattivamente quella registrazione.

## Guide correlate

- [Ottenere spazio invitando amici](/account/referral-storage)
- [Capire le quote del piano gratuito](/account/free-plan-allowances)
- [Risolvere i problemi di fatturazione](/troubleshooting/billing)
- [Contattare l'assistenza](/troubleshooting/contact-support)
