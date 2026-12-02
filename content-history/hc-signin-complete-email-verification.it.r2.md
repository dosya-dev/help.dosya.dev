---
{
  "articleId": "hc-signin-complete-email-verification",
  "locale": "it",
  "revision": 2,
  "title": "Verifica la tua email prima di accedere",
  "summary": "Completa la verifica dell’email di dosya con il codice a sei cifre più recente. Scopri dopo quanto scade un codice, quanti tentativi hai e cosa fare se l’email non arriva.",
  "category": "account",
  "articleSlug": "signin-complete-email-verification",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Codice verificato localmente rispetto a apps/web/src/pages/verify.tsx, apps/api/src/pages/api/auth/verify.ts, apps/api/src/pages/api/auth/resend-verification.ts e apps/api/src/lib/verification-lockout.ts. L’autenticazione in produzione non è stata tentata.",
  "related": [
    "hc-password-reset",
    "hc-identity-methods"
  ],
  "keywords": [
    "completare la verifica dell’email",
    "recuperare l’accesso all’account",
    "Guida di dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 6,
  "sourceHash": "9961d4b9a7a704e72d32886b7fa3365ad6212a1029f6f7e4debb0d9b18e73c47"
}
---
Se l’account non è verificato, l’accesso con password viene rifiutato con **Please verify your email before signing in.** Nella pagina di verifica inserisci il codice a sei cifre inviato all’indirizzo da confermare; ogni codice scade dopo 10 minuti.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" alt="Schema della verifica email in quattro passaggi: controllo dell’indirizzo, codice a sei cifre, nuovo invio dopo 30 secondi e destinazione dopo l’accesso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>L’immagine mostra il controllo dell’indirizzo, il codice a sei cifre più recente, l’attesa prima di un nuovo invio e infine la pagina di benvenuto o il riscatto ancora da completare. <a class="workflow-map-full" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri **Verifica la tua email** dalla registrazione o dal link di verifica e controlla l’indirizzo mostrato.
2. Inserisci esattamente sei cifre e scegli **Verifica l’email**. Qualsiasi altro valore viene bloccato già nel browser con **Inserisci il codice a 6 cifre ricevuto via email.**
3. Usa solo il messaggio più recente. **Reinvia il codice** annulla tutti i codici precedenti non ancora usati, crea un nuovo codice valido per 10 minuti e mostra **È stato inviato un nuovo codice alla tua email.**
4. Attendi almeno 30 secondi tra gli invii. Se lo richiedi prima, compare **Please wait Ns before requesting another code.** I nuovi invii sono limitati a 5 per indirizzo IP all’ora.
5. Per ogni codice hai 5 tentativi. Se il codice è scaduto o non ce n’è uno attivo, compare **This code has expired. Request a new one.** oppure **No active verification code. Request a new one.**
6. I tentativi errati si sommano anche tra codici diversi e bloccano l’intero account: dopo 10 errori per 15 minuti, dopo 20 per 1 ora e dopo 30 o più per 24 ore.
7. Se l’email non arriva, controlla la cartella spam e la quarantena, poi usa **Contatta l’assistenza** o **Usa un’altra email**.

<figure class="help-screenshot"><a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="Schermata di verifica email con campo a sei cifre e comandi per verificare, inviare un nuovo codice, contattare l’assistenza o usare un’altra email." width="448" height="468" loading="lazy" decoding="async" /></a><figcaption>Il modulo mostra l’indirizzo a cui arriva il codice; i link di recupero si trovano sotto il campo del codice e i pulsanti per verificare e richiederne uno nuovo. <a href="/screenshots/account-email-verification-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

Inoltre, da ogni indirizzo IP puoi inviare al massimo 20 verifiche ogni 15 minuti. Un codice accettato non vale più e non può essere riutilizzato.

## Risultato previsto

dosya segna l’email come verificata, azzera il blocco per i tentativi errati, apre una sessione nel browser valida 30 giorni ed elimina il cookie con l’email da confermare. L’API di verifica restituisce `/welcome`, ma la pagina web controlla prima il percorso salvato per dopo l’accesso: se c’è un riscatto in sospeso, prosegue verso `/redeem`; altrimenti il browser apre **Benvenuto**. Ai successivi accessi con password non compare più l’errore di email non verificata.

Completa la verifica entro 24 ore dalla registrazione: se non verifichi l’email entro questo termine, la registrazione viene cancellata, come previsto dalla [regola delle 24 ore per la verifica](/account/unverified-signup-removal).

## Guide correlate

- [Reimpostare la password](/account/reset-password)
- [Capire i metodi di accesso](/account/identity-and-sign-in)
