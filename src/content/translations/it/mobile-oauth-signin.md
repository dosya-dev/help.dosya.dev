---
{
  "articleId": "hc-mobile-oauth-signin",
  "locale": "it",
  "revision": 1,
  "title": "Accedere da mobile con Google, Apple o GitHub",
  "summary": "Accedi da mobile con Google, GitHub o Apple, completa le verifiche del fornitore e l’autenticazione a due fattori e riprova in sicurezza se il callback viene annullato o rifiutato.",
  "category": "account",
  "articleSlug": "mobile-oauth-signin",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 con apps/mobile/app/(auth)/login.tsx, apps/mobile/src/ui/AuthProviders.tsx, apps/mobile/src/ui/OAuthButton.tsx, apps/mobile/src/auth/oauth.ts, apps/mobile/src/auth/authStore.ts e le rotte e i test di autenticazione mobile. Non sono stati contattati fornitori di identità né usate sessioni di produzione.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions"
  ],
  "keywords": [
    "accesso OAuth mobile",
    "sicurezza account mobile",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "eeacbb1a990c2a8f8eec104755559e28e0b136447d3fce396669f18371fc5d94"
}
---
dosya mobile offre **Continua con Google**, **Continua con GitHub** e **Accedi con Apple** sia per l’accesso sia per la registrazione. iOS usa la schermata nativa di Apple; Android usa un flusso protetto nel browser.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" alt="Mappa dell’accesso OAuth mobile: scelta del fornitore, convalida del callback PKCE, autenticazione a due fattori facoltativa e verifica dell’account." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Avvia ogni tentativo con il fornitore in dosya, così è possibile verificare il nonce e il callback monouso. <a class="workflow-map-full" href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. In **Bentornato**, controlla l’indicatore facoltativo **Ultimo utilizzo**, poi scegli il fornitore collegato all’account dosya desiderato.
2. Per Google, GitHub o Apple su Android, completa la procedura nella pagina del fornitore durante la sessione di autenticazione di sistema. Per Apple su iOS, approva la schermata nativa Apple.
3. Torna tramite il link `dosya://auth/callback`. L’app confronta il nonce del callback con il flusso in attesa e scambia il codice monouso usando PKCE.
4. Se dosya richiede l’autenticazione a due fattori, inserisci il codice dell’app di autenticazione o dell’email, oppure scegli il percorso con codice di recupero. OAuth non aggira l’autenticazione a due fattori richiesta dall’account.
5. Quando si apre la schermata File, controlla l’email nella scheda account di **Impostazioni** e verifica **I miei spazi di lavoro**.

Se chiudi il browser o annulli la schermata nativa Apple, si torna all’app senza errori e senza creare una sessione. Apple può fornire un nome solo alla prima autorizzazione. Le credenziali del fornitore e il verificatore PKCE non sono mostrati nell’interfaccia dell’app.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identità nel profilo dosya per verificare l’account restituito da un fornitore OAuth su mobile." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confronta l’email autenticata con l’identità del fornitore prima di accedere agli spazi di lavoro. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Quando accedi, dosya salva i token di accesso e aggiornamento mobile nell’archiviazione sicura. Le sessioni di aggiornamento possono durare fino al limite previsto dal server; quando esci, dosya tenta di revocare la sessione del dispositivo, senza garanzia di riuscita. Se un altro account sostituisce l’identità salvata, dosya cancella subito le risposte nella cache ed elimina i dati locali dell’account.

## Risultato previsto

Il fornitore ti riporta a dosya, completi l’eventuale autenticazione a due fattori richiesta e la scheda Impostazioni mostra l’account desiderato. La sola autenticazione non modifica i file dello spazio di lavoro.

## Risoluzione dei problemi

**Il browser non si apre.** L’app mostra **Impossibile aprire la pagina di accesso.** Controlla il browser predefinito, la connessione e le restrizioni sui contenuti, poi riprova.

**Il callback è stato interrotto.** Se compare **Accesso interrotto. Riprova.**, riprova. Il codice del fornitore è monouso e, dopo uno scambio accettato, l’app ignora eventuali invii duplicati dal browser Android e dal deep link.

**L’app rifiuta il link.** Il messaggio **Questo link di accesso non proviene da questa app. Prova ad accedere di nuovo.** indica che il nonce salvato è assente o diverso. Avvia un nuovo accesso con il fornitore da dosya invece di riaprire un vecchio URL di ritorno.

**Apple non completa l’accesso.** Se manca un token, compare **Impossibile accedere con Apple. Riprova.**; se l’accesso nativo non è disponibile, compare **Accesso con Apple non disponibile su questo dispositivo.**

## Guide correlate

- [Usare la procedura completa di accesso mobile](/account/mobile-sign-in)
- [Controllare le sessioni attive](/account/sessions)
