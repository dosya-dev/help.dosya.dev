---
{
  "articleId": "hc-identity-methods",
  "locale": "it",
  "revision": 1,
  "title": "Controllare identità e metodi di accesso",
  "summary": "Conferma l’email dell’account, verifica se esiste una password e aggiungi in sicurezza l’accesso con email e password a un account creato con OAuth senza perdere l’accesso.",
  "category": "account",
  "articleSlug": "identity-and-sign-in",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verifica locale rispetto a apps/web/src/pages/profile/identity.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me.ts, apps/api/src/pages/api/me/password.ts e apps/web/src/pages/login.tsx. Questo controllo del solo codice non ha eseguito accessi o richieste reali ai fornitori.",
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
  "sourceRevision": 6,
  "sourceHash": "66735c4313bad699f6e05a4832995311f683919741e479d488dd760f46bf0c5f"
}
---
dosya supporta email e password oltre a **Continua con Google**, **Continua con GitHub** e **Continua con Apple** nella pagina di accesso. Il profilo non offre un elenco dei fornitori collegati né un pulsante per scollegarli. Mostra l’email verificata dell’account e se questo dispone attualmente di una password utilizzabile.

Un account creato tramite Google, GitHub o Apple può mostrare **Password — Non impostato**. In questo stato, **Imposta una password** aggiunge l’accesso con email e password allo stesso account, senza rimuovere l’accesso tramite fornitore. La password deve contenere **da 8 a 256 caratteri**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" alt="Controllo dell’identità che collega l’email verificata allo stato Password e a una prova di accesso sicura in finestra privata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conferma l’email in <strong>Identity</strong>, controlla <strong>Password & 2FA</strong> e prova l’eventuale nuova password in una finestra privata. <a class="workflow-map-full" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Profilo → Identità** e leggi **Indirizzo email**. L’indicatore **Verificato** significa che l’indirizzo salvato è stato verificato; **Non verificato** indica che non lo è.
2. Apri **Profilo → Password e 2FA**.
3. Se la riga **Password** offre **Cambia password**, l’account supporta già l’accesso con email e password.
4. Se mostra **Non impostato**, scegli **Imposta una password**. Inserisci **Nuova password** e **Conferma la nuova password**, usando almeno 8 e al massimo 256 caratteri.
5. Scegli **Imposta una password** nella finestra. Il messaggio di successo dice **Password impostata — Ora puoi accedere anche con email e password.**
6. Lascia aperta la sessione attuale e usa una finestra privata del browser per accedere con l’email di **Identità** e la nuova password.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Riferimento Profile Identity con l’email che deve corrispondere all’account usato nella prova di accesso." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Usa l’esatto <strong>Email address</strong> mostrato qui per provare la password; cambiare il nome visualizzato non cambia questa identità. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Regole ed effetti

Gli account creati con OAuth non richiedono una password corrente quando ne impostano una per la prima volta. Gli account che ne hanno già una devono usare **Cambia password** e fornire **Password attuale**. Un aggiornamento riuscito mantiene la credenziale che ha effettuato la richiesta e revoca le altre sessioni browser e mobile; preparati ad accedere di nuovo su quei dispositivi.

Non puoi attivare l’autenticazione a due fattori dal profilo web senza una password, perché disattivarla in seguito richiede la verifica della password. Imposta prima la password, poi configura la 2FA via email o app di autenticazione.

L’indicatore dell’ultimo metodo usato nella pagina di accesso è salvato nel browser ed è solo un promemoria. Non è un elenco autorevole dei fornitori di identità collegati all’account.

## Risoluzione dei problemi

**Le password non coincidono** significa che i due nuovi valori differiscono. **Password troppo corta** appare sotto gli 8 caratteri. Se la prova nella finestra privata fallisce, lascia aperta la sessione originale, ricontrolla l’email e usa [Reimpostare una password](/account/reset-password) invece di tentare ripetutamente a indovinare.

## Risultato previsto

Conosci l’email verificata e lo stato della password dell’account; l’eventuale nuova password permette di accedere allo stesso account senza rimuovere l’accesso con Google, GitHub o Apple.

## Guide correlate

- [Aggiornare le impostazioni del profilo](/account/profile-settings)
- [Reimpostare una password](/account/reset-password)
- [Usare l’autenticazione a due fattori](/account/two-factor)
