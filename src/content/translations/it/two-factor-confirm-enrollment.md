---
{
  "articleId": "hc-two-factor-confirm-enrollment",
  "locale": "it",
  "revision": 2,
  "title": "Conferma la configurazione della 2FA",
  "summary": "Conferma la configurazione di dosya nell’app di autenticazione con un nuovo codice a sei cifre, scopri quali intervalli di tempo sono accettati e conserva i codici di recupero offline in un luogo sicuro.",
  "category": "account",
  "articleSlug": "two-factor-confirm-enrollment",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente verificato localmente rispetto a apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me/2fa/verify-totp.ts, apps/api/src/lib/totp.ts e apps/api/src/lib/totp-consume.ts. Non sono state effettuate modifiche alla 2FA in produzione. Correzione circoscritta verificata il 2026-10-23 rispetto a apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts e src/pages/contact.astro. Precisate, dove applicabili, la propagazione della cache e la conservazione delle credenziali collegate al richiedente; allineate le istruzioni sulla revoca web e sul contatto dopo la disconnessione; distinta la finestra TOTP di tre intervalli dalla tolleranza allo sfasamento dell’orologio. La data della revisione completa e le acquisizioni esistenti mantengono l’ambito originario. Non è stata eseguita alcuna azione su account di produzione.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "confermare configurazione autenticazione a due fattori",
    "gestione autenticazione a due fattori",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 6,
  "sourceHash": "824b8b7138fdc5ba808cecc28a294a483e13898be71d834991fe015e7258e12c"
}
---
Con **Abilita autenticazione** si crea un segreto in attesa, ma l’autenticazione a due fattori con autenticatore non è attiva finché dosya non accetta un codice a sei cifre. Il segreto diventa attivo e i codici di recupero vengono creati in un’unica operazione sul database.

<figure class="help-screenshot"><a href="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp" alt="Schema di configurazione dell’autenticatore: attivazione, scansione QR, verifica e attivazione, poi dieci codici di recupero." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La configurazione si attiva solo dopo l’accettazione di un nuovo TOTP a sei cifre e la comparsa della schermata dei codici di recupero. <a href="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri **Profilo → Password e 2FA → Abilita autenticazione**.
2. Scansiona il QR o inserisci il segreto mostrato nell’autenticatore. La configurazione usa l’emittente **dosya.dev**, sei cifre, SHA-1 e un periodo di 30 secondi.
3. Se il codice corrente sta per cambiare, attendine uno nuovo, inserisci tutte e sei le cifre e scegli **Verifica e attiva**.
4. dosya accetta l’intervallo corrente di 30 secondi e uno adiacente prima o dopo. I tre intervalli coprono 90 secondi; questo non significa che sia consentito uno sfasamento dell’orologio di 90 secondi. Un valore non valido restituisce **Invalid code. Check your authenticator app and try again.**
5. Se la configurazione non è iniziata o manca il segreto in attesa, la risposta è **No TOTP secret found. Start setup first.**
6. Dopo la conferma, salva tutti i 10 codici di recupero con **Copia tutto** o **Scarica**, poi scegli **Fatto**.
7. Torna alla riga delle impostazioni e verifica il badge **App di autenticazione** e **10 of 10 codes remaining**.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Pagina password e autenticazione a due fattori con sezione password e 2FA selezionata, autenticatore non attivato e pulsante di attivazione." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>La schermata illustrata mostra il metodo con autenticatore ancora disattivato e il comando che avvia la configurazione. <a href="/screenshots/two-factor-start-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

L’intervallo del codice di configurazione viene registrato come usato, quindi lo stesso valore non può completare subito un accesso. Se chiudi la finestra prima della verifica, l’autenticazione a due fattori non cambia.

## Risultato previsto

Il segreto crittografato in attesa diventa il segreto attivo, il metodo diventa TOTP e dieci hash di codici di recupero monouso sostituiscono il gruppo precedente. Un avviso di sicurezza obbligatorio registra l’attivazione dell’autenticazione a due fattori con autenticatore.

## Guide correlate

- [Configurare l’autenticazione a due fattori](/account/two-factor)
- [Recuperare l’accesso con la 2FA](/account/two-factor-recovery)
