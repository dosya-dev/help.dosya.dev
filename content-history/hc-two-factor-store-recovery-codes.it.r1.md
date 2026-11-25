---
{
  "articleId": "hc-two-factor-store-recovery-codes",
  "locale": "it",
  "revision": 1,
  "title": "Conserva i codici di recupero della 2FA",
  "summary": "Conserva offline tutti e dieci i codici di recupero dosya, scopri come usarli una sola volta e rigenerali in sicurezza se una copia potrebbe essere stata persa o esposta.",
  "category": "account",
  "articleSlug": "two-factor-store-recovery-codes",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente verificato localmente rispetto a apps/web/src/pages/profile/password.tsx, apps/api/src/lib/recovery.ts e apps/api/src/pages/api/me/2fa/recovery-codes.ts. Non sono state effettuate modifiche alla 2FA in produzione.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "conservare codici di recupero autenticazione a due fattori",
    "gestione autenticazione a due fattori",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "ce4364fc5ed4891f6e14ff6129cac6ff1de4cadbad3b04e761a92132835916d3"
}
---
Durante la configurazione dell’autenticatore vengono mostrati 10 codici di recupero nel formato XXXX-XXXX. dosya li mostra in chiaro in quella risposta e ne conserva gli hash; ogni codice può essere usato per un solo accesso.

<figure class="help-screenshot"><a href="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp" alt="Schema di conservazione: schermata con dieci codici, copia o download, uso singolo e rigenerazione dei codici." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Lo schema mostra come conservare i codici separati dal telefono con l’autenticatore e che la rigenerazione invalida tutti i codici precedenti. <a href="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Nella schermata **Codici di recupero**, scegli **Copia tutto** per salvare i codici in un gestore di password attendibile oppure **Scarica** per ottenere il file dosya-recovery-codes.txt.
2. Conserva i codici fuori dal telefono su cui usi l’autenticatore. Una copia sullo stesso dispositivo non ti aiuta se lo perdi.
3. All’accesso, scegli **Usa invece un codice di recupero**, inserisci un codice e scegli **Usa un codice di recupero**. Maiuscole, spazi e trattini vengono normalizzati.
4. Dopo l’uso, il server registra il codice come utilizzato. La riga nelle impostazioni indica quanti dei dieci codici originali restano.
5. Se una copia è esposta o i codici rimasti sono troppo pochi, scegli **Genera nuovi codici**. Inserisci la password attuale e scegli **Rigenera**.
6. La rigenerazione elimina tutti i vecchi codici prima di generarne dieci nuovi. L’avviso **This invalidates your existing codes** va inteso letteralmente: l’operazione è irreversibile.
7. Se l’account non ha una password, impostane prima una: il comando di rigenerazione è disattivato perché richiede la conferma della password.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Schermata password e autenticazione a due fattori prima della configurazione, con autenticatore non attivato e pulsante di attivazione." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot mostra password, autenticazione a due fattori e la riga iniziale dell’autenticatore con il comando verde di attivazione. <a href="/screenshots/two-factor-start-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

Se manca la password, compare **Password required — Enter your current password to continue.** Se la password è errata, compare **Password errata**. La rigenerazione dei codici funziona solo con l’autenticazione a due fattori tramite autenticatore.

## Risultato previsto

Hai una copia separata e protetta dell’attuale gruppo di dieci codici e puoi sapere quanti ne restano. Dopo la rigenerazione nessun vecchio codice può essere usato per accedere e un avviso di sicurezza obbligatorio registra la sostituzione.

## Guide correlate

- [Configurare l’autenticazione a due fattori](/account/two-factor)
- [Recuperare l’accesso con la 2FA](/account/two-factor-recovery)
