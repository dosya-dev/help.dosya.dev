---
{
  "articleId": "hc-two-factor-reenroll-after-recovery",
  "locale": "it",
  "revision": 2,
  "title": "Configura di nuovo la 2FA dopo il recupero",
  "summary": "Dopo l’accesso con codice di recupero, riconfigura l’autenticazione a due fattori di dosya nell’app di autenticazione, sostituisci il vecchio segreto, conferma i nuovi codici ed esci in sicurezza.",
  "category": "account",
  "articleSlug": "two-factor-reenroll-after-recovery",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente verificato localmente rispetto a apps/web/src/pages/login-2fa.tsx, apps/api/src/pages/api/auth/2fa/verify.ts, apps/api/src/pages/api/me/2fa/disable.ts e apps/api/src/pages/api/me/2fa/verify-totp.ts. Non sono state effettuate modifiche alla 2FA in produzione.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "riconfigurare l’autenticazione a due fattori dopo il recupero",
    "gestione dell’autenticazione a due fattori",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "c361c472c480214b0e843d4d510ba364b6d385c0d56a372a406d0e7363b03971"
}
---
Un codice di recupero consente un solo accesso; non disattiva l’autenticazione a due fattori né ripristina il segreto perso. Usa la sessione ottenuta per sostituire il fattore prima che termini.

<figure class="help-screenshot"><a href="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp" alt="Schema di riconfigurazione: codice di recupero monouso, disattivazione della 2FA, nuovo segreto dell’autenticatore e codici sostitutivi." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa la sessione recuperata per eliminare il fattore perso, completare la verifica e l’attivazione e conservare i nuovi codici. <a href="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Completa l’accesso con email e password, scegli **Usa invece un codice di recupero**, inserisci un valore XXXX-XXXX e scegli **Usa un codice di recupero**. Spazi e trattini vengono normalizzati, ma un codice accettato viene registrato come usato con un’operazione atomica.
2. La verifica di accesso dura 5 minuti e consente 5 tentativi. In caso di errore compare il numero di tentativi rimasti **Invalid code. N attempts remaining.**; al limite compare **Too many attempts. Please log in again.**
3. Apri **Profilo → Password e 2FA**. Verifica di conoscere la password attuale; se accedi solo con OAuth, devi impostarne una prima di disattivare la 2FA.
4. Scegli **Disattiva**, inserisci la password e scegli **Disattiva 2FA**. Questo elimina il vecchio segreto dell’autenticatore e tutti i vecchi codici di recupero rimasti.
5. Scegli subito **Abilita autenticazione**, scansiona il nuovo codice QR, inserisci il valore a sei cifre e scegli **Verifica e attiva**.
6. Conserva i dieci nuovi codici di recupero mostrati e controlla il badge **App di autenticazione**.
7. Controlla le sessioni se il fattore è stato perso per furto o compromissione dell’account.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Impostazioni password e autenticazione a due fattori con la voce evidenziata nella barra laterale e il comando di attivazione dell’autenticatore visibile." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>La riga mostra che l’autenticatore non è attivo e offre il pulsante per iniziare una nuova configurazione. <a href="/screenshots/two-factor-start-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

Tra la disattivazione e il completamento della nuova configurazione c’è un breve intervallo in cui l’account non ha un secondo fattore. Mantieni privata la sessione nel browser e completa la sostituzione senza lasciarla incustodita.

## Risultato previsto

Il codice di recupero usato per accedere non può essere riutilizzato, il segreto dell’autenticatore perso non funziona più e la nuova app genera codici TOTP validi. Sono disponibili solo i nuovi codici di recupero.

## Guide correlate

- [Configurare l’autenticazione a due fattori](/account/two-factor)
- [Recuperare l’accesso con la 2FA](/account/two-factor-recovery)
