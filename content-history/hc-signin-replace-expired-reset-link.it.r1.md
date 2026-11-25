---
{
  "articleId": "hc-signin-replace-expired-reset-link",
  "locale": "it",
  "revision": 1,
  "title": "Sostituire un link scaduto per reimpostare la password",
  "summary": "Richiedi un nuovo link dopo il tempo di attesa, ignora i messaggi precedenti e usa l'ultimo link monouso entro i suoi 30 minuti di validità.",
  "category": "account",
  "articleSlug": "signin-replace-expired-reset-link",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificate le pagine attuali per password dimenticata e reimpostazione, la scadenza del token dopo 30 minuti, l'uso singolo, l'invalidazione dei token precedenti, l'attesa di 10 minuti tra invii e la continuazione con autenticazione a due fattori rispetto al codice sorgente locale e ai test pertinenti il 2026-10-14. Lo screenshot usa un account isolato. Correzione mirata verificata sul codice sorgente il 2026-10-23 rispetto a apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts e src/pages/contact.astro. Precisate la propagazione della cache e la conservazione delle credenziali collegate al chiamante ove applicabile, allineate la revoca sul web e le istruzioni per contattare l'assistenza senza accesso, e distinta la finestra TOTP di tre intervalli dalla tolleranza allo scostamento dell'orologio. La data di revisione completa e le immagini esistenti mantengono l'ambito originale. Nessuna operazione su account di produzione.",
  "related": [
    "hc-password-reset",
    "hc-signin-find-missing-reset-email",
    "hc-two-factor"
  ],
  "keywords": [
    "link scaduto per reimpostare la password",
    "richiedere nuova email per reimpostare la password",
    "link di recupero dosya scaduto",
    "reimpostazione password monouso",
    "recupero account"
  ],
  "sourceRevision": 3,
  "sourceHash": "f7fcaa62061d8f1bac11c6c52fc6cc777f3e12f42db7cd80823344153e6e131e"
}
---
Un link dosya per reimpostare la password scade 30 minuti dopo l'emissione e funziona una sola volta. Un nuovo token invalida anche quelli precedenti non utilizzati per lo stesso account. Sostituisci un link scaduto invece di riaprire ripetutamente i vecchi messaggi.

## Prima di iniziare

- Verifica che l'errore provenga da una pagina di reimpostazione `dosya.dev`.
- Tieni a disposizione l'email verificata corretta dell'account.
- Chiudi le vecchie schede di reimpostazione ed evita di copiare i loro URL in chat, note o richieste di assistenza.
- Attendi 10 minuti dalla richiesta di reimpostazione più recente prima di chiedere un altro messaggio.

## Passaggi: richiedere e usare un nuovo link

1. Dal messaggio del link scaduto, segui **richiedi un nuovo link** oppure apri direttamente **Forgot password**.
2. Inserisci l'email esatta dell'account e completa la verifica.
3. Scegli **Invia il link per reimpostare la password** una volta. Le richieste durante l'attesa di 10 minuti dell'account restituiscono il normale messaggio di conferma, ma non inviano un'altra email.
4. Trova il messaggio più recente con oggetto **Reset your dosya.dev password**. Confronta gli orari di consegna e ignora tutti i messaggi di reimpostazione precedenti.
5. Apri il link più recente su un dispositivo attendibile. dosya legge il token in memoria e lo rimuove dalla barra degli indirizzi per ridurre l'esposizione accidentale.
6. Inserisci e conferma una nuova password robusta, poi invia il modulo una sola volta.
7. Completa la verifica a due fattori se richiesta. La reimpostazione è già completata prima di questa verifica; il secondo fattore autorizza la nuova sessione.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Pagina dosya Set a new password aperta da un'email di recupero valida." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il link valido più recente apre questo modulo. Completalo entro 30 minuti e invialo una sola volta. <a href="/screenshots/account-password-reset-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il link più recente apre il modulo della password, la nuova password viene accettata e il token non può essere riutilizzato. dosya avvia una nuova sessione o passa alla verifica a due fattori.

## Limiti e dettagli importanti

- I link scaduti, già usati o invalidati non possono essere riattivati.
- Richiedere un'altra reimpostazione troppo presto non prolunga il token esistente né invia un secondo messaggio.
- La reimpostazione della password revoca le credenziali precedenti dei browser e dei dispositivi mobili e avvia l'invalidazione della cache. Un altro worker isolato ancora attivo o una cache periferica può mantenere brevemente l'autorizzazione; dopo la propagazione verifica il rifiuto con una nuova richiesta autenticata su un altro dispositivo controllato.
- Se la consegna del secondo fattore non riesce dopo la reimpostazione, accedi normalmente con la nuova password per avviare un'altra verifica.

## Risoluzione dei problemi

**Il messaggio più recente dice che il link è scaduto.** Verifica l'ora di consegna e l'orologio del dispositivo, poi attendi la fine dell'intervallo tra richieste e chiedi un ultimo link.

**Il link risulta già usato.** Prova ad accedere con la password impostata durante quel tentativo. Se non funziona, richiedi un nuovo link.

**Il modulo indica che il link manca o non è valido.** Apri il link completo direttamente dall'email. Un prodotto di sicurezza o la copia manuale potrebbe aver rimosso il frammento del token.

## Guide correlate

- [Reimpostare la password](/account/reset-password)
- [Trovare un'email di reimpostazione mancante](/account/signin-find-missing-reset-email)
- [Usare l'autenticazione a due fattori](/account/two-factor)
