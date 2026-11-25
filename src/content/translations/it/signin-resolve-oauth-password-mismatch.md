---
{
  "articleId": "hc-signin-resolve-oauth-password-mismatch",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere una discrepanza di identità tra OAuth e password",
  "summary": "Risolvi i dubbi sull'accesso a dosya con Google, GitHub, Apple o password identificando il metodo originale dell'account e aggiungendo una password.",
  "category": "account",
  "articleSlug": "signin-resolve-oauth-password-mismatch",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente rispetto a apps/web/src/pages/login.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/lib/oauth-accounts.ts e apps/api/src/pages/api/me/password.ts. Non è stata tentata l'autenticazione in produzione. Correzione mirata verificata sul codice sorgente il 2026-10-23 rispetto a apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts e src/pages/contact.astro. Precisate la propagazione della cache e la conservazione delle credenziali collegate al chiamante ove applicabile, allineate la revoca sul web e le istruzioni per contattare l'assistenza senza accesso, e distinta la finestra TOTP di tre intervalli dalla tolleranza allo scostamento dell'orologio. La data di revisione completa e le immagini esistenti mantengono l'ambito originale. Nessuna operazione su account di produzione.",
  "related": [
    "hc-password-reset",
    "hc-identity-methods"
  ],
  "keywords": [
    "accesso risolvere discrepanza OAuth password",
    "dettagli recupero accesso account",
    "guida di dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 6,
  "sourceHash": "08979a56397571c48c4b666cd710887973a0c6ea2d9ac0a8a471a620f75aff31"
}
---
Un account creato con Google, GitHub o Apple inizialmente non ha una password dosya utilizzabile. Inserire una presunta password del fornitore produce la stessa risposta **Invalid email or password** di qualsiasi accesso con password non riuscito.

<figure class="help-screenshot"><a href="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp"><img src="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp" alt="Schema di accesso OAuth da Continue with Google, GitHub o Apple fino a Password Not set e Set a password." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Il percorso torna prima al fornitore collegato, poi aggiunge, se desiderato, una password dosya in Password and 2FA. <a href="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. In **Log In**, usa il fornitore scelto inizialmente: **Continua con Google**, **Continua con GitHub** o **Continua con Apple**. Il contrassegno **Ultimo utilizzo** riflette solo la scelta salvata in questo browser, non la cronologia dell'account confermata dal server.
2. Per gli errori del fornitore, segui il messaggio esatto. Se manca l'email, viene richiesta un'email verificata o pubblica presso il fornitore e l'accesso alla casella; in caso di annullamento viene indicato che l'accesso è stato annullato; altri errori propongono un altro metodo.
3. Dopo l'accesso tramite fornitore, apri **Profilo → Password e 2FA**. Un account solo OAuth mostra **Password — Not set** e **Imposta una password**.
4. Imposta una password di almeno 8 caratteri. Non viene richiesta una password attuale perché non esiste. In caso di successo compare **Password set — You can now sign in with your email and password too.**
5. In seguito, sia l'identità del fornitore collegato sia la nuova combinazione email e password consentono di accedere allo stesso account dosya.
6. Se l'email del fornitore cambia, l'identificativo stabile del soggetto presso il fornitore resta collegato all'account esistente. Al primo collegamento, una corrispondenza dell'email canonica può associare il fornitore a un utente dosya esistente.
7. Contatta l'assistenza prima di creare un secondo account se il fornitore restituisce un'identità diversa o un indirizzo di inoltro inaccessibile.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Schermata dosya di recupero dell'autenticazione con campo email per tornare all'account desiderato anziché crearne uno duplicato." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Usa il recupero dell'account o il fornitore originale quando un indirizzo di inoltro inaccessibile o un'identità diversa del fornitore impedisce l'accesso. <a href="/screenshots/account-password-reset-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Impostare una password è una modifica di sicurezza: il chiamante e le sue credenziali direttamente collegate sullo stesso dispositivo restano connessi, le altre credenziali di browser e dispositivi mobili vengono revocate e inizia l'invalidazione della cache. Un altro worker isolato o una cache periferica può mantenere brevemente l'autorizzazione; dopo la propagazione verifica il rifiuto con una nuova richiesta autenticata su un altro dispositivo controllato. La password del fornitore non cambia.

## Risultato previsto

Il fornitore originale consente l'accesso all'account dosya desiderato e **Imposta una password** aggiunge, se richiesto, un secondo metodo funzionante. Appartenenza agli spazi di lavoro e file restano nell'account individuato anziché passare tra identità.

## Guide correlate

- [Reimpostare la password](/account/reset-password)
- [Capire i metodi di accesso](/account/identity-and-sign-in)
