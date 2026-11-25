---
{
  "articleId": "hc-sessions",
  "locale": "it",
  "revision": 1,
  "title": "Controlla le sessioni attive",
  "summary": "Trova i dispositivi connessi nel Profilo, individua la sessione corrente e revoca le altre quando non ti servono più.",
  "category": "account",
  "articleSlug": "sessions",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Verificato il 2026-10-10 con l’app web corrente e l’API in un ambiente locale isolato: un altro accesso reale è stato revocato e ha restituito 401, mentre la sessione corrente è rimasta autenticata. Esaminati screenshot reali prima e dopo la revoca. Gli altri tipi di sessione sono stati controllati nel codice sorgente; la produzione non è stata verificata. Elementi visivi e testo ripetuto esaminati rispetto alle istruzioni esistenti e al soggetto degli screenshot di questa guida; migrazione: apps/help/scripts/rewrite-task-copy.mjs. Nessun comportamento del prodotto o immagine modificati. Correzione circoscritta del codice sorgente verificata il 2026-10-23 rispetto a apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts e apps/api/src/lib/kv-cache.ts. Chiarite la propagazione della cache e la verifica con una nuova richiesta, mantenendo le credenziali collegate al richiedente. La data della revisione completa e le acquisizioni esistenti mantengono l’ambito originario. Non è stata eseguita alcuna azione su account di produzione.",
  "related": [
    "hc-two-factor",
    "hc-api-key"
  ],
  "keywords": [
    "sessioni",
    "dispositivi",
    "esci",
    "revoca",
    "accesso",
    "account dosya"
  ],
  "sourceRevision": 3,
  "sourceHash": "a0baa4197f9ec613202f04b0729bb91bb949202bec6b9f30e9cbba47bdb19dec"
}
---
Apri **Profilo → Sessioni** per controllare i dispositivi connessi al tuo account. Il badge **Attuale** indica la sessione che stai usando. Scegli **Revoca tutte le altre sessioni** per disconnettere le altre sessioni mantenendo attiva questa.

## Prima di iniziare

- Accedi da un dispositivo che intendi continuare a usare. La revoca conserva la sessione corrente.
- Avvisa chiunque usi il tuo account su un altro dispositivo che potrebbe dover accedere di nuovo. Sui client desktop o mobile interessati potrebbe essere necessario accedere di nuovo per continuare a lavorare.
- Termina il lavoro necessario su un altro dispositivo connesso prima di revocarne la sessione.
- Se il problema riguarda uno script o un’integrazione collegata, controlla anche **Profilo → Chiavi API**. Le chiavi API sono gestite separatamente dalle sessioni connesse.

## Controlla i dispositivi

1. **Apri il profilo.** Scegli **Menu dell’account** dell’avatar nella barra superiore, poi **Profilo**.
2. **Trova le sessioni.** Scegli **Sessioni** nella navigazione del profilo oppure apri [la pagina delle sessioni](https://app.dosya.dev/profile/sessions). Cerca l’intestazione **Sessioni attive**.
3. **Individua questa sessione.** Trova la riga con il badge **Attuale**. Usala come riferimento prima di terminare altre sessioni.
4. **Controlla le altre righe.** Esamina le etichette dei dispositivi e i dettagli sottostanti. Se disponibili, i dettagli delle sessioni del browser possono includere browser, posizione, indirizzo IP e tempo relativo. Le righe dell’app mobile identificano l’app dosya.
5. **Decidi se mantenere le altre sessioni.** Accessi separati dal browser possono creare righe distinte anche sullo stesso dispositivo fisico. Un’etichetta sconosciuta richiede un controllo, ma non prova l’identità di una persona specifica.

<figure class="help-screenshot">
  <a href="/screenshots/sessions-review-2026-10-10.webp">
    <img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sessioni attive con due accessi: il richiamo 1 indica il badge della sessione corrente e il 2 il comando per revocare tutte le altre." width="1160" height="730" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Individua la sessione da mantenere tramite il badge Current. <strong>2.</strong> Scegli Revoke all other sessions per terminare gli altri accessi. <a href="/screenshots/sessions-review-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption>
</figure>

## Disconnetti le altre sessioni

1. **Resta sul dispositivo da mantenere.** Verifica che la sua riga mostri **Attuale**.
2. **Scegli Revoca tutte le altre sessioni.** Il pulsante compare sotto l’elenco quando è presente più di una sessione. Nell’attuale interfaccia web la selezione avvia subito la revoca, senza un’ulteriore finestra di conferma.
3. **Attendi il risultato.** Se la richiesta riesce, compaiono **Sessioni revocate** e **Ora sei disconnesso da tutte le altre sessioni.** L’elenco si ricarica.
4. **Controlla l’accesso rimasto.** La sessione corrente resta disponibile. Dopo la propagazione dell’invalidazione della cache, i dispositivi le cui sessioni sono state revocate devono autenticarsi di nuovo alla richiesta successiva. Può essere conservata anche un’estensione di sistema collegata al dispositivo corrente.

Per uscire invece dal browser corrente, apri **Menu dell’account** e scegli **Esci**.

<figure class="help-screenshot">
  <a href="/screenshots/sessions-revoked-2026-10-10.webp">
    <img src="/screenshots/sessions-revoked-2026-10-10.webp" alt="Sessioni attive dopo la revoca, con una riga rimasta; il richiamo 1 indica il badge della sessione corrente." width="1160" height="730" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> La sessione corrente resta disponibile dopo la revoca dell’altro accesso di prova. <a href="/screenshots/sessions-revoked-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption>
</figure>

## Risultato previsto

Hai controllato l’elenco delle sessioni attive e, se richiesto, terminato gli altri accessi. La revoca riguarda le altre sessioni del browser e le credenziali dell’app mobile gestite da questa azione dell’account. Non elimina l’account né i file archiviati.

## Limitazioni

- L’attuale pagina web offre **Revoca tutte le altre sessioni**, ma non un comando **Revoca** individuale accanto a ogni dispositivo.
- Le etichette sono dedotte dalle informazioni del client. Una riga può mostrare **Unknown device** o **app mobile** se i dati disponibili non la identificano con maggiore precisione.
- L’elenco non è uno storico completo di accessi o attività. Per una sessione del browser diversa da quella corrente, il tempo relativo si basa sulla creazione della sessione: non considerarlo prova dell’ultima azione del dispositivo.
- L’azione conserva la sessione corrente e può conservare le estensioni collegate. Non significa che debba restare esattamente una riga.
- L’invalidazione della cache inizia con la revoca, ma un altro worker isolate già attivo o una cache periferica può conservare brevemente l’autorizzazione. Verifica il rifiuto con una nuova richiesta autenticata su un dispositivo controllato da revocare.
- Revocare una sessione non cancella i file già scaricati sul dispositivo. Chiavi API e link di condivisione hanno controlli di accesso propri.

## Risoluzione dei problemi

Se manca il pulsante di revoca, controlla se è elencata una sola sessione. In questo caso è normale: non ci sono altre sessioni da revocare.

Se compare **Revoca non riuscita.**, leggi il messaggio associato e controlla la connessione. Se l’accesso corrente è scaduto, accedi di nuovo, torna a **Sessioni** e controlla l’elenco prima di riprovare.

Se la pagina mostra inaspettatamente **Nessuna sessione**, ricaricala dopo aver controllato la connessione. Una schermata vuota da sola non dimostra che tutti gli altri dispositivi siano disconnessi: verifica il risultato dopo il caricamento corretto.

Usa l’[assistenza privata](https://app.dosya.dev/support) se non riconosci un dispositivo o la revoca continua a non riuscire. Comunica privatamente l’etichetta del dispositivo e il messaggio di errore. Oscura indirizzi IP e altri dati personali negli screenshot pubblicati.

## Domande frequenti

### La revoca delle altre sessioni mi disconnette da qui?

L’azione è progettata per conservare la sessione corrente. Usa **Esci** in **Menu dell’account** se vuoi terminare l’accesso dal browser corrente.

### Perché vedo più righe per lo stesso tipo di dispositivo?

Le righe rappresentano sessioni o credenziali dell’app, non un inventario univoco dei dispositivi fisici. Più accessi su un Mac, per esempio, possono produrre più righe **Mac**.

### Questo ferma anche uno strumento che usa una chiave API?

Le chiavi API hanno una pagina di gestione separata. Vai a **Profilo → Chiavi API**, trova la chiave interessata e usa **Revoca** se quella credenziale deve smettere di funzionare. Consulta la [guida alla gestione delle chiavi API](/developers/api-key).

## Guide correlate

- [Attivare l’autenticazione a due fattori](/account/two-factor)
- [Gestire le chiavi API](/developers/api-key)
- [Guardare il tutorial esistente sulle sessioni](https://dosya.dev/tutorials/review-your-sessions/)
