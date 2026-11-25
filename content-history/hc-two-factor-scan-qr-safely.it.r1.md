---
{
  "articleId": "hc-two-factor-scan-qr-safely",
  "locale": "it",
  "revision": 1,
  "title": "Scansiona in sicurezza il codice QR dell’app di autenticazione",
  "summary": "Scansiona localmente il codice QR di dosya, proteggi il segreto condiviso incorporato e conferma il codice di configurazione a sei cifre senza esporre le credenziali.",
  "category": "account",
  "articleSlug": "two-factor-scan-qr-safely",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente verificato localmente rispetto a apps/web/src/pages/profile/password.tsx e apps/api/src/lib/totp.ts. Non sono state effettuate modifiche alla 2FA in produzione.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "scansionare codice QR autenticazione a due fattori in sicurezza",
    "gestione dell’autenticazione a due fattori",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "835ec83b5f986ff9e276672a69f87ebb3f6e2fd13d184c51f5a0585d4ea4e166"
}
---
Il codice QR dell’app di autenticazione contiene lo stesso segreto condiviso mostrato in chiaro sotto il codice. Chiunque copi il codice QR o il segreto può generare i tuoi codici futuri: proteggi la schermata come una password.

<figure class="help-screenshot"><a href="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp" alt="Schema: attivazione dell’autenticatore, generazione locale del codice QR, scansione controllata, verifica e attivazione, custodia separata dei codici." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Durante la configurazione, il segreto riutilizzabile del codice QR rimane su dispositivi controllati. Per attivare l’autenticazione serve un nuovo codice a sei cifre. <a href="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Usa un dispositivo privato e apri **Profilo → Password e 2FA → Abilita autenticazione**.
2. dosya genera il codice QR nel browser dall’URI otpauth; non lo invia a un servizio di immagini QR di terze parti.
3. Scansionalo con un’app di autenticazione sotto il tuo controllo. Se la scansione non riesce, inserisci manualmente il segreto mostrato.
4. Verifica che la voce nell’app di autenticazione indichi **dosya.dev** e l’email del tuo account. L’URI specifica SHA-1, sei cifre e un periodo di 30 secondi.
5. Non inviare il codice QR o il segreto tramite chat, email, richieste di assistenza o screenshot. L’immagine del codice QR è una credenziale riutilizzabile, non un codice di accesso monouso.
6. Inserisci un nuovo codice in **Codice a 6 cifre** e scegli **Verifica e attiva**. Per compensare lo sfasamento degli orologi, dosya accetta anche il codice del periodo di 30 secondi precedente o successivo.
7. Quando compaiono i codici di recupero, conservali separatamente e chiudi la finestra con **Fatto**.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Pagina delle impostazioni dell’autenticazione a due fattori prima della configurazione: autenticatore non attivato e pulsante di attivazione evidenziato in verde." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>La schermata delle impostazioni per password e 2FA mostra l’autenticatore come non attivato, sopra il pulsante verde di configurazione. <a href="/screenshots/two-factor-start-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

Se hai esposto il codice QR prima della conferma, annulla e riavvia la configurazione per generare un nuovo segreto. Se lo hai esposto dopo l’attivazione, disattiva e riattiva il fattore in modo controllato.

## Risultato previsto

L’app di autenticazione genera codici che dosya verifica, il codice QR rimane sui dispositivi controllati usati per la configurazione e la pagina delle impostazioni mostra il badge **App di autenticazione**. La scansione da sola non attiva la 2FA: devi selezionare **Verifica e attiva**.

## Guide correlate

- [Configurare l’autenticazione a due fattori](/account/two-factor)
- [Recuperare l’accesso con la 2FA](/account/two-factor-recovery)
