---
{
  "articleId": "hc-signin-complete-email-verification",
  "locale": "it",
  "revision": 1,
  "title": "Verificare un’email prima di accedere",
  "summary": "Completa la verifica dell’email dosya con il codice più recente a sei cifre, scopri i limiti di scadenza e tentativi e risolvi in sicurezza i problemi di consegna.",
  "category": "account",
  "articleSlug": "signin-complete-email-verification",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente rispetto a apps/web/src/pages/verify.tsx, apps/api/src/pages/api/auth/verify.ts, apps/api/src/pages/api/auth/resend-verification.ts e apps/api/src/lib/verification-lockout.ts. L’autenticazione in produzione non è stata tentata.",
  "related": [
    "hc-password-reset",
    "hc-identity-methods"
  ],
  "keywords": [
    "accesso completare verifica email",
    "dettagli recupero accesso account",
    "Guida di dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "eab4640eb9ae23537be436fea1176a83c762d221bcecd9b8b6e51418b486263c"
}
---
L’accesso con password rifiuta un account non verificato con **Please verify your email before signing in.** La pagina di verifica accetta il codice a sei cifre inviato all’indirizzo in sospeso; ogni codice scade dopo 10 minuti.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" alt="Schema della verifica email in quattro passaggi: controllo dell’indirizzo, codice a sei cifre, nuovo invio dopo 30 secondi e destinazione dopo l’accesso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>L’immagine mostra il controllo dell’indirizzo, il codice a sei cifre più recente, l’attesa per il nuovo invio e la pagina di benvenuto oppure il percorso di riscatto in sospeso. <a class="workflow-map-full" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri **Verifica la tua email** dalla registrazione o dal link di verifica e controlla l’indirizzo mostrato.
2. Inserisci esattamente sei cifre e scegli **Verifica l’email**. Gli altri input sono bloccati localmente con **Inserisci il codice a 6 cifre ricevuto via email.**
3. Usa solo il messaggio più recente. **Reinvia il codice** invalida tutti i codici precedenti non usati, crea un nuovo codice valido 10 minuti e mostra **È stato inviato un nuovo codice alla tua email.**
4. Attendi almeno 30 secondi tra gli invii. Una richiesta anticipata restituisce **Please wait Ns before requesting another code.** I nuovi invii sono limitati a 5 per indirizzo IP all’ora.
5. Un codice consente 5 tentativi inviati. Le verifiche scadute o mancanti mostrano **This code has expired. Request a new one.** oppure **No active verification code. Request a new one.**
6. Tra codici diversi, i tentativi errati attivano blocchi per tutto l’account: 10 errori per 15 minuti, 20 per 1 ora e 30 o più per 24 ore.
7. Se l’email non arriva, controlla spam e quarantena, poi usa **Contatta l’assistenza** o **Usa un’altra email**.

<figure class="help-screenshot"><a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="Schermata di verifica email con campo a sei cifre e comandi per verificare, inviare un nuovo codice, contattare l’assistenza o usare un’altra email." width="448" height="468" loading="lazy" decoding="async" /></a><figcaption>Il modulo visibile indica l’indirizzo di destinazione e colloca i link di recupero sotto i controlli per codice, verifica e nuovo invio. <a href="/screenshots/account-email-verification-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

Le richieste di verifica sono anche limitate a 20 per IP ogni 15 minuti. Un codice usato con successo viene consumato e non può essere riutilizzato.

## Risultato previsto

dosya contrassegna l’email come verificata, cancella il blocco per verifiche fallite, crea una sessione browser di 30 giorni ed elimina il cookie dell’email in sospeso. L’API di verifica restituisce `/welcome`, ma la pagina web controlla prima il percorso salvato dopo l’autenticazione: un riscatto in sospeso prosegue verso `/redeem`; altrimenti il browser apre **Benvenuto**. I successivi accessi con password non restituiscono più l’errore di email non verificata.

## Guide correlate

- [Reimpostare la password](/account/reset-password)
- [Capire i metodi di accesso](/account/identity-and-sign-in)
