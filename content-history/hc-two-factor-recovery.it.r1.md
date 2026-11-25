---
{
  "articleId": "hc-two-factor-recovery",
  "locale": "it",
  "revision": 1,
  "title": "Recupera l’accesso quando il secondo fattore non è disponibile",
  "summary": "Usa un codice di recupero monouso salvato quando il dispositivo di autenticazione non è disponibile, poi sostituisci i codici e controlla la sicurezza dell’account.",
  "category": "account",
  "articleSlug": "two-factor-recovery",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Esaminati il percorso corrente di accesso con codice di recupero 2FA, l’uso singolo del codice e i comandi di rigenerazione rispetto all’app web e all’API locali correnti e ai test automatici il 2026-10-12. Nessun codice di recupero reale inserito o acquisito. Correzione circoscritta verificata il 2026-10-23 rispetto a apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts e src/pages/contact.astro. Precisate, dove applicabili, la propagazione della cache e la conservazione delle credenziali collegate al richiedente; allineate le istruzioni sulla revoca web e sul contatto dopo la disconnessione; distinta la finestra TOTP di tre intervalli dalla tolleranza allo sfasamento dell’orologio. La data della revisione completa e le acquisizioni esistenti mantengono l’ambito originario. Non è stata eseguita alcuna azione su account di produzione.",
  "related": [
    "hc-two-factor",
    "hc-password-reset",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "autenticatore perso",
    "codice di recupero",
    "recupero 2FA",
    "secondo fattore",
    "telefono perso"
  ],
  "sourceRevision": 2,
  "sourceHash": "4eb96e1637004ea2b0356f652d4894f78346e5e98de08911edf631e455b4d4e2"
}
---
Durante la configurazione dell’autenticazione a due fattori con autenticatore ricevi codici di recupero monouso. Usane uno se conosci la password dell’account ma non puoi accedere al dispositivo di autenticazione.

La 2FA via email non usa codici di recupero dell’autenticatore. Ripristina l’accesso alla posta in arrivo o contatta privatamente l’assistenza fornendo dati dell’account non segreti.

## Prima di iniziare

- Completa prima il normale accesso con email e password.
- Trova i codici di recupero salvati durante la configurazione dell’autenticatore. Non inviarli mai all’assistenza o a un’altra persona.
- Usa un dispositivo attendibile e una connessione privata.
- Ogni codice di recupero funziona una sola volta.

## Accedi con un codice di recupero

1. In **Autenticazione a due fattori**, scegli **Usa invece un codice di recupero**.
2. Inserisci un codice non usato nel formato mostrato.
3. Scegli **Usa un codice di recupero**.
4. Dopo l’accesso, apri **Profilo → Password e 2FA**.
5. Controlla il numero di codici di recupero rimasti.
6. Se i codici sono stati esposti o stanno finendo, scegli l’azione di rigenerazione e conferma con la password attuale.
7. Conserva offline i codici sostitutivi. La rigenerazione invalida il gruppo precedente.
8. Configura un autenticatore sostitutivo se il dispositivo originale non è più disponibile in modo permanente.

<figure class="help-screenshot"><a href="/screenshots/account-two-factor-recovery-2026-10-12.webp"><img src="/screenshots/account-two-factor-recovery-2026-10-12.webp" alt="Pagina dosya di autenticazione a due fattori con il campo per il codice di recupero e il pulsante per usarlo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Scegli Use a recovery code instead, inserisci un codice non usato e continua. Non includere un codice reale negli screenshot o nei messaggi all’assistenza. <a href="/screenshots/account-two-factor-recovery-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Un codice di recupero valido e non usato completa la verifica del secondo fattore e crea una sessione autenticata. Il codice viene segnato come usato e non può essere usato per un altro accesso.

<figure class="help-screenshot"><a href="/screenshots/two-factor-enabled-2026-10-10.webp"><img src="/screenshots/two-factor-enabled-2026-10-10.webp" alt="Impostazioni dosya di password e autenticazione a due fattori, con autenticatore attivo e numero di codici di recupero rimasti." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Dopo il recupero, torna a Password & 2FA per controllare il metodo e sostituire i codici di recupero se necessario. <a href="/screenshots/two-factor-enabled-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Limiti e sicurezza

- I codici di recupero sono monouso e si usano con l’autenticazione a due fattori tramite autenticatore.
- Rigenerarli invalida ogni codice non usato del gruppo precedente.
- Reimpostare la password dell’account non elimina l’obbligo del secondo fattore.
- L’assistenza non dovrebbe mai chiedere password, codice dell’autenticatore o codice di recupero.
- Se perdi sia l’autenticatore sia tutti i codici di recupero, potrebbe essere necessaria una verifica privata per recuperare l’account; il recupero non è garantito sulla base di informazioni pubbliche.

## Risoluzione dei problemi

**Il codice viene rifiutato.** Controlla eventuali errori di trascrizione e prova un altro codice non usato dello stesso gruppo. Un codice già usato o invalidato dalla rigenerazione non funziona.

**La pagina richiede sei cifre.** Scegli **Usa invece un codice di recupero** prima di inserire il codice di recupero alfanumerico.

**L’account usa la 2FA via email.** I codici di recupero non vengono usati. Ripristina l’accesso alla posta in arrivo e richiedi un nuovo codice via email durante l’accesso.

**Non hai più materiale di recupero.** Da una sessione attendibile ancora connessa, apri **Password e 2FA** e rigenera i codici. Senza una sessione attendibile, usa il [modulo di contatto pubblico](https://dosya.dev/contact/) e non condividere segreti.

## Guide correlate

- [Attivare l’autenticazione a due fattori](/account/two-factor)
- [Accedere e reimpostare una password dimenticata](/account/reset-password)
- [Rispondere ad attività sospette nell’account](/account/suspicious-activity)
