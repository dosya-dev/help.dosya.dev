---
{
  "articleId": "hc-identity-methods",
  "locale": "it",
  "revision": 2,
  "title": "Controlla l’identità dell’account e i metodi di accesso",
  "summary": "Conferma l’email dell’account, verifica se è impostata una password e aggiungi l’accesso con email e password a un account creato con OAuth senza perdere quello attuale.",
  "category": "account",
  "articleSlug": "identity-and-sign-in",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato in locale su apps/web/src/pages/profile/identity.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me.ts, apps/api/src/pages/api/me/password.ts e apps/web/src/pages/login.tsx. Il controllo riguarda solo il codice: non sono stati eseguiti accessi reali né richieste ai fornitori.",
  "related": [
    "hc-profile-settings",
    "hc-password-reset",
    "hc-two-factor"
  ],
  "keywords": [
    "metodi di accesso dosya",
    "impostare password account",
    "accesso con Google GitHub Apple",
    "identità account"
  ],
  "sourceRevision": 7,
  "sourceHash": "ba74d1fc537808c74ef5dc1d32ed0b80732c28862248c42d0b6959bc96a07f4a"
}
---
dosya supporta email e password oltre a **Continua con Google**, **Continua con GitHub** e **Continua con Apple** nella pagina di accesso. Nel profilo non trovi un elenco dei fornitori collegati né un pulsante per scollegarli: vedi solo l’email verificata dell’account e se al momento ha una password utilizzabile.

Un account creato tramite Google, GitHub o Apple può mostrare **Password — Non impostato**. In questo stato, **Imposta una password** aggiunge l’accesso con email e password allo stesso account, senza rimuovere l’accesso tramite fornitore. La password deve contenere **da 8 a 256 caratteri**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" alt="Schema del controllo dell’identità: email verificata, stato della password e prova di accesso in una finestra privata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conferma l’email in <strong>Identity</strong>, controlla <strong>Password & 2FA</strong> e prova l’eventuale nuova password in una finestra privata. <a class="workflow-map-full" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Profilo → Identità** e leggi **Indirizzo email**. L’indicatore **Verificato** significa che l’indirizzo salvato è stato verificato; **Non verificato** indica che non lo è.
2. Apri **Profilo → Password e 2FA**.
3. Se la riga **Password** mostra **Cambia password**, l’account supporta già l’accesso con email e password.
4. Se mostra **Non impostato**, scegli **Imposta una password**. Compila **Nuova password** e **Conferma la nuova password** con una password da 8 a 256 caratteri.
5. Scegli **Imposta una password** nella finestra. Se tutto va a buon fine, compare **Password impostata — Ora puoi accedere anche con email e password.**
6. Lascia aperta la sessione attuale e accedi da una finestra privata del browser con l’email di **Identità** e la nuova password.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Schermata Profile Identity con l’email che deve coincidere con quella usata nella prova di accesso." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Per provare la password usa esattamente l’<strong>Email address</strong> mostrato qui; cambiare il nome visualizzato non modifica questa identità. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Regole ed effetti

Per gli account creati con OAuth non serve la password attuale quando ne imposti una per la prima volta. Se l’account ne ha già una, usa **Cambia password** e inserisci **Password attuale**. Dopo la modifica resta attiva la sessione da cui l’hai fatta e le altre sessioni browser e mobile vengono revocate: preparati ad accedere di nuovo su quei dispositivi.

Non puoi attivare l’autenticazione a due fattori dal profilo web senza una password, perché disattivarla in seguito richiede la verifica della password. Imposta prima la password, poi configura la 2FA via email o app di autenticazione.

L’indicatore dell’ultimo metodo usato nella pagina di accesso è salvato nel browser ed è solo un promemoria. Non indica con certezza quali fornitori di identità sono collegati all’account.

## Risoluzione dei problemi

**Le password non coincidono** significa che i due nuovi valori differiscono. **Password troppo corta** compare se la password ha meno di 8 caratteri. Se la prova nella finestra privata fallisce, lascia aperta la sessione originale, ricontrolla l’email e usa [Reimpostare una password](/account/reset-password) invece di continuare a tentare.

## Risultato previsto

Sai qual è l’email verificata e se l’account ha una password; l’eventuale nuova password ti fa accedere allo stesso account senza togliere l’accesso con Google, GitHub o Apple.

Puoi anche accedere con una passkey invece che con una password. Consulta [Aggiungi una passkey e usala per accedere](/account/passkeys).

## Guide correlate

- [Aggiornare le impostazioni del profilo](/account/profile-settings)
- [Reimpostare una password](/account/reset-password)
- [Usare l’autenticazione a due fattori](/account/two-factor)
