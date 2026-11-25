---
{
  "articleId": "hc-sessions-verify-revoked-device",
  "locale": "it",
  "revision": 1,
  "title": "Verifica che una sessione revocata sia terminata",
  "summary": "Verifica che una credenziale dosya revocata per browser o dispositivo mobile scompaia e non consenta nuove richieste autenticate dopo l’invalidazione della cache.",
  "category": "account",
  "articleSlug": "sessions-verify-revoked-device",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente verificato localmente rispetto a apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/sessions/index.ts e apps/api/src/lib/mobile-auth.ts. Il comportamento delle sessioni in produzione non è stato provato. Correzione circoscritta del codice sorgente verificata il 2026-10-23 rispetto a apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts e apps/api/src/lib/kv-cache.ts. Precisata la verifica della revoca in base alla propagazione della cache, senza promettere il rifiuto alla richiesta immediatamente successiva. La data della revisione completa e le acquisizioni esistenti mantengono l’ambito originario. Non è stata eseguita alcuna azione su account di produzione.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "verificare sessioni dispositivo revocato",
    "gestione sessioni attive",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 6,
  "sourceHash": "bdfd6ad48d04b87c03cb6b3d06330b9d43b87c23ea0ce7b02eeea9f76f9e3959"
}
---
Quando la revoca di una sessione riesce, la riga del browser viene rimossa oppure la famiglia di token mobile viene contrassegnata come revocata. Si avvia poi l’invalidazione della cache di autenticazione corrispondente. Un altro worker isolate già attivo o una cache periferica può conservare brevemente l’autorizzazione. Non puoi revocare la credenziale usata per effettuare la richiesta.

<figure class="help-screenshot"><a href="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp" alt="Schema di verifica della revoca: elenco aggiornato delle sessioni, richiesta autenticata sul dispositivo rimosso e accesso non riuscito." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La verifica richiede sia l’assenza della riga interessata sia il rifiuto di una richiesta al server, perché una schermata già caricata può restare visibile. <a href="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Sul dispositivo attendibile, ricarica **Profilo → Sessioni** dopo la revoca e controlla che la riga interessata non compaia più.
2. Se hai usato **Revoca tutte le altre sessioni**, verifica che nell’elenco resti **Attuale**. Potrebbero rimanere anche le estensioni collegate alla sessione da cui hai richiesto la revoca, perché rappresentano lo stesso dispositivo.
3. Sul dispositivo revocato, aggiorna una pagina privata o prova un’altra azione autenticata. Una schermata già caricata può rimanere visibile fino al contatto con il server: la sola visibilità non dimostra l’accesso.
4. Dopo la propagazione dell’invalidazione della cache, una nuova richiesta dovrebbe richiedere l’accesso o restituire un errore di autenticazione. Un telefono revocato perde la sua famiglia di token, incluse le credenziali collegate dell’estensione File.
5. Controlla l’avviso nell’app o la notifica push **A session was signed out**. Identifica la sessione interessata in base al browser e al sistema operativo salvati, al tempo trascorso e alla posizione, oppure all’IP se la posizione manca; questo evento ordinario non viene notificato via email.
6. Se una riga ricompare dopo un nuovo accesso, confronta il nuovo orario. Un accesso legittimo crea una nuova credenziale.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Pagina delle sessioni attive con due righe relative a browser su dispositivi sconosciuti, badge della sessione corrente e pulsante per revocare tutte le altre." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>L’elenco illustrato contiene due credenziali Firefox con posizione, IP e attività attuale sotto il comando di revoca multipla. <a href="/screenshots/sessions-review-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

Dopo la propagazione dell’invalidazione della cache, la revoca impedisce i successivi accessi al server, ma non può eliminare i contenuti già nella cache o scaricati sul dispositivo. Se temi che qualcuno abbia il dispositivo, usa la cancellazione remota del dispositivo.

## Risultato previsto

La voce revocata non compare nell’elenco aggiornato. Dopo la propagazione dell’invalidazione della cache, la vecchia credenziale non consente nuove richieste autenticate ed è necessario accedere di nuovo. L’avviso per un singolo dispositivo descrive la credenziale revocata, non il dispositivo attendibile da cui hai avviato la revoca; la revoca multipla indica invece il numero complessivo di dispositivi.

## Guide correlate

- [Controllare le sessioni attive](/account/sessions)
- [Revocare le altre sessioni](/account/revoke-other-sessions)
