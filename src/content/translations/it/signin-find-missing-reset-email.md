---
{
  "articleId": "hc-signin-find-missing-reset-email",
  "locale": "it",
  "revision": 1,
  "title": "Trovare un’email di reimpostazione password mancante",
  "summary": "Verifica l’indirizzo dell’account e la posta filtrata, rispetta l’attesa tra richieste e richiedi un messaggio di recupero dosya aggiornato senza rivelare se esiste un account.",
  "category": "account",
  "articleSlug": "signin-find-missing-reset-email",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminati nella fonte locale e nei test pertinenti il 2026-10-14 la pagina per la password dimenticata, la risposta generica di successo, il requisito dell’email verificata, l’attesa di 10 minuti tra invii, la durata del token di 30 minuti e la generazione dell’email. Lo screenshot usa un account isolato.",
  "related": [
    "hc-password-reset",
    "hc-signin-replace-expired-reset-link",
    "hc-identity-methods"
  ],
  "keywords": [
    "email reimpostazione password non ricevuta",
    "link dosya per reimpostare la password mancante",
    "email password dimenticata",
    "email recupero account",
    "email reimpostazione spam"
  ],
  "sourceRevision": 2,
  "sourceHash": "9dd365b24ed30effd7a6ed5908501222119f754ad5b9112a8823c3a11d370798"
}
---
dosya mostra sempre lo stesso messaggio di successo dopo una richiesta di reimpostazione, anche se l’indirizzo è sconosciuto o non verificato. Per tutelare la privacy, il messaggio conferma solo che la richiesta è stata accettata, non che sia stata inviata un’email.

## Prima di iniziare

- Scrivi l’indirizzo esatto usato normalmente per accedere, compresi ortografia e dominio.
- Verifica se l’account è stato creato solo con Google, Apple o un altro metodo di accesso.
- Mantieni l’accesso alla casella e alle regole di spam, posta indesiderata, quarantena e inoltro.
- Non condividere screenshot contenenti un URL di reimpostazione o dettagli di sicurezza dell’email.

## Passaggi: trovare o sostituire l’email di reimpostazione

1. Apri **Password dimenticata?**, inserisci l’email esatta dell’account e completa la verifica.
2. Scegli **Invia il link per reimpostare la password** una volta. La pagina dice che, se esiste un account per quell’indirizzo, un link è in arrivo.
3. Attendi alcuni minuti, poi cerca in tutta la posta l’oggetto **Reset your dosya.dev password** e il dominio del mittente `dosya.dev`.
4. Controlla spam, posta indesiderata, promozioni, schede prioritarie o altre schede della posta, quarantena dell’organizzazione e regole della casella.
5. Verifica che l’indirizzo sia confermato. dosya non invia reimpostazioni password agli indirizzi account non verificati.
6. Evita clic ripetuti. dosya consente un’email di reimpostazione per account ogni 10 minuti e ignora senza avviso le richieste più ravvicinate, mantenendo lo stesso messaggio di successo che protegge la privacy.
7. Dopo 10 minuti, se non è arrivato nulla, richiedi un nuovo messaggio. Apri solo il più recente: un nuovo token emesso invalida i precedenti token di reimpostazione non utilizzati.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Pagina dosya di recupero password aperta da un’email di reimpostazione valida." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Un messaggio di recupero valido apre il modulo password di dosya. Tratta il suo URL come un segreto e usa il messaggio più recente. <a href="/screenshots/account-password-reset-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Risultato previsto

Un messaggio di reimpostazione aggiornato raggiunge la casella verificata corretta e apre la pagina **Imposta una nuova password** di dosya. Il link resta privato e viene usato prima della scadenza di 30 minuti.

## Limiti e dettagli importanti

- I link di reimpostazione scadono dopo 30 minuti e sono monouso.
- La schermata di successo non può confermare se esista un account per l’indirizzo inserito.
- Il fornitore della casella può ritardare o mettere in quarantena il messaggio dopo che dosya ha accettato la richiesta.
- L’assistenza non dovrebbe mai chiedere l’URL di reimpostazione, la password o il codice a due fattori.

## Risoluzione dei problemi

**Potresti aver usato un altro indirizzo di accesso.** Controlla il gestore di password, le precedenti notifiche dosya e il fornitore di identità usato alla registrazione. Non provare indirizzi appartenenti ad altre persone.

**Il messaggio esiste ma il link è scaduto.** Attendi la fine dell’intervallo tra richieste, richiedi una sostituzione e usa l’email più recente.

**Non arriva alcun messaggio dopo un indirizzo corretto e verificato e un nuovo tentativo attento.** Contatta l’assistenza privata indicando indirizzo, ora indicativa della richiesta e fornitore della casella. Non includere la password della casella né link per reimpostare la password.

## Guide correlate

- [Reimpostare la password](/account/reset-password)
- [Sostituire un link per reimpostare la password scaduto](/account/signin-replace-expired-reset-link)
- [Conoscere i metodi di accesso](/account/identity-and-sign-in)
