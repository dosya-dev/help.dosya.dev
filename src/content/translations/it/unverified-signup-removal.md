---
{
  "articleId": "hc-unverified-signup-removal",
  "locale": "it",
  "revision": 1,
  "title": "Verificare l’email entro 24 ore dalla registrazione",
  "summary": "Le registrazioni con email non verificata entro 24 ore vengono cancellate. Scopri a chi si applica, come verificare in tempo e come ricominciare se l’account è stato rimosso.",
  "category": "account",
  "articleSlug": "unverified-signup-removal",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Codice sorgente verificato localmente il 2026-11-27 rispetto a apps/api/src/pages/api/internal/accounts/sweep-unverified.ts (24 ore di tolleranza, elaborazione a blocchi ogni ora, esclusione degli account OAuth), apps/api/src/pages/api/auth/signup.ts (riutilizzo di una riga non verificata senza reimpostare created_at), apps/api/src/lib/oauth.ts e apps/api/src/lib/mobile-oauth.ts (verifyAccountAndClearInheritedPassword), apps/api/src/lib/account/purge.ts, apps/api/src/lib/email/templates.ts e apps/help/src/content/articles/signin-complete-email-verification.md. Nessun account è stato lasciato non verificato per 24 ore per osservare una rimozione reale.",
  "related": [
    "hc-signin-complete-email-verification",
    "hc-create-account",
    "hc-identity-methods"
  ],
  "keywords": [
    "account non verificato",
    "scadenza verifica email",
    "account rimosso dopo la registrazione",
    "codice di verifica",
    "registrarsi di nuovo",
    "verifica email"
  ],
  "sourceRevision": 1,
  "sourceHash": "dfd40654abcb0608e6304d637760186cb54a560151f1e46ee31058d3c9dd14df"
}
---
Se crei un account con indirizzo email e password, devi dimostrare che l’indirizzo è tuo. Finché non inserisci il codice che ti inviamo via email, non puoi accedere all’account. Se resta non verificato per 24 ore, lo cancelliamo.

La regola riguarda solo le registrazioni la cui email non è mai stata verificata. Gli account creati con **Google**, **GitHub** o **Apple** risultano verificati fin dal primo momento, perché il fornitore ha già confermato l’indirizzo. Un account verificato almeno una volta non viene mai rimosso da questa regola.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-light-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" alt="Quattro riquadri mostrano la registrazione, l’inserimento del codice ricevuto via email, il nuovo invio o il cambio di indirizzo e la verifica entro 24 ore." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verifica entro 24 ore. Dopo, le registrazioni con email non verificate vengono cancellate. <a class="workflow-map-full" href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-light-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Perché rimuoviamo le registrazioni non verificate

A un account non verificato non si può accedere, quindi non contiene file e nessuno può usarlo. Nella maggior parte dei casi si tratta di indirizzi digitati male o di tentativi abbandonati. Tenerli bloccherebbe anche l’indirizzo email: nessun altro, nemmeno il vero proprietario, potrebbe registrarlo. Rimuoverli dopo un giorno libera l’indirizzo e tiene fuori dai nostri sistemi dati personali che non possiamo usare.

## Passaggi: verifica prima della scadenza

1. Registrati con indirizzo email e password. Ti inviamo subito un codice a sei cifre a quell’indirizzo.
2. Apri l’email con oggetto **Your dosya.dev verification code** e controlla il mittente e l’indirizzo a cui è stata inviata.
3. Inserisci il codice in **Verifica la tua email** e scegli **Verifica l’email**. Il codice è valido per 10 minuti.
4. Se il codice è scaduto o non è mai arrivato, scegli **Reinvia il codice** e usa solo l’email più recente. Controlla anche le cartelle spam o quarantena.
5. Se hai digitato l’indirizzo sbagliato, scegli **Usa un’altra email** e registrati di nuovo con quello giusto.
6. Quando il codice viene accettato, dosya apre **Benvenuto** (o il riscatto del codice in sospeso). L’account ora è verificato e la regola delle 24 ore non si applica più.

La [guida alla verifica dell’email](/account/signin-complete-email-verification) spiega nel dettaglio i limiti per il nuovo invio e i blocchi del codice.

## Cosa conta per le 24 ore

Il conteggio parte quando l’account viene creato per la prima volta. Inviare di nuovo il modulo di registrazione con lo stesso indirizzo non lo fa ripartire: riutilizziamo l’account in sospeso e inviamo un nuovo codice, ma l’ora di inizio resta quella originale.

Controlliamo le registrazioni scadute una volta all’ora, quindi la rimozione può avvenire fino a circa un’ora dopo la scadenza. Se verifichi l’email prima che il controllo arrivi al tuo account, l’account resta.

Troppi codici errati possono bloccare la verifica fino a 24 ore. Se il blocco dura oltre la scadenza, l’account può essere cancellato prima che tu possa riprovare. In quel caso registrati semplicemente di nuovo quando l’indirizzo torna libero.

## Un modo più rapido: accedi con un fornitore

Se l’indirizzo appartiene a un account Google, GitHub o Apple, puoi accedere con quel fornitore invece di aspettare un codice. Con lo stesso indirizzo, l’account in sospeso viene verificato subito. La password scelta durante la registrazione viene sostituita, quindi da quel momento accedi con il fornitore, oppure imposti una nuova password in seguito. Consulta [metodi di accesso](/account/identity-and-sign-in).

## Risultato atteso

Un account verificato non scade mai. Uno non verificato viene cancellato dopo 24 ore, insieme allo spazio di lavoro vuoto che abbiamo creato per lui, e il suo indirizzo email torna disponibile per una nuova registrazione.

## Se il tuo account è stato rimosso

Non hai perso nulla: a quell’account non si poteva accedere, quindi non conteneva file. Ricomincia [creando un account](/account/create-and-verify-account). Puoi usare lo stesso indirizzo: verrà trattato come una nuova registrazione. Se avevi inserito un codice di licenza o promozionale, inseriscilo di nuovo dopo la verifica.

## Guide correlate

- [Verifica la tua email prima di accedere](/account/signin-complete-email-verification)
- [Creare un account e verificare l’email](/account/create-and-verify-account)
- [Capire i metodi di accesso](/account/identity-and-sign-in)