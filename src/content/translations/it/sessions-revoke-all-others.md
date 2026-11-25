---
{
  "articleId": "hc-sessions-revoke-all-others",
  "locale": "it",
  "revision": 1,
  "title": "Revoca tutte le altre sessioni attive",
  "summary": "Mantieni la credenziale dosya corrente e revoca tutte le altre sessioni del browser, mobile e dei dispositivi collegati, poi verifica l’elenco aggiornato e l’accesso.",
  "category": "account",
  "articleSlug": "sessions-revoke-all-others",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente verificato localmente rispetto a apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts e apps/api/src/lib/notifications/catalog.ts. Il comportamento delle sessioni in produzione non è stato provato. Correzione circoscritta del codice sorgente verificata il 2026-10-23 rispetto a apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts e apps/api/src/lib/kv-cache.ts. Precisati la conservazione delle credenziali collegate al richiedente e la propagazione della cache durante la revoca multipla. La data della revisione completa e le acquisizioni esistenti mantengono l’ambito originario. Non è stata eseguita alcuna azione su account di produzione.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "revocare tutte le altre sessioni",
    "gestione sessioni attive",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 6,
  "sourceHash": "4850c04d558014106f4519ae2554543e6b7ff95dcfa10dac942c37d8ac834089"
}
---
**Revoca tutte le altre sessioni** rimuove le altre sessioni attive del browser e le credenziali mobile, mantenendo la credenziale usata per la richiesta e quelle direttamente collegate sullo stesso dispositivo. Il pulsante compare solo se l’elenco caricato contiene più di una riga.

<figure class="help-screenshot"><a href="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: sessioni attive, revoca delle altre, la sessione da mantenere rimasta attiva e controllo dopo l’aggiornamento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La sequenza illustra come aprire le sessioni attive, leggere e confermare il comando di revoca multipla, controllare la sessione da mantenere rimasta attiva e riaprire la schermata. <a href="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Dal dispositivo che vuoi mantenere, apri **Profilo → Sessioni** e verifica il badge verde **Attuale**.
2. Controlla quante altre righe sono presenti. Se resta solo la credenziale usata per la richiesta, il pulsante di revoca multipla è nascosto.
3. Scegli **Revoca tutte le altre sessioni**. L’interfaccia disattiva il comando durante la richiesta.
4. Se la revoca va a buon fine, leggi **Sessions revoked — You are now signed out everywhere else.** La pagina ricarica l’elenco.
5. Se compare **Revoca non riuscita.**, conserva il messaggio del server; il messaggio alternativo è **Impossibile revocare le altre sessioni.** Se la richiesta non contiene un cookie o un bearer token valido, compare **No active session**.
6. Verifica che il dispositivo corrente e le sue estensioni collegate funzionino ancora. Gli altri cookie di sessione vengono eliminati e i token mobile revocati, poi inizia l’invalidazione della cache. Un altro worker isolate o una cache periferica può mantenere brevemente l’autorizzazione; dopo che l’invalidazione si è propagata, verifica il rifiuto con una nuova richiesta autenticata da un dispositivo revocato sotto il tuo controllo.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sessioni attive con comando di revoca delle altre sessioni, due righe di browser sconosciuti, la seconda relativa alla sessione corrente." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot mostra il pulsante di revoca multipla sopra due credenziali del browser, con la riga inferiore contrassegnata come Current. <a href="/screenshots/sessions-review-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

Questa azione non elimina file nel cloud, contenuti dello spazio di lavoro o copie già scaricate. La revoca delle credenziali è irreversibile: ogni dispositivo rimosso deve accedere di nuovo.

## Risultato previsto

Il browser o l’app mobile corrente e le relative credenziali locali direttamente collegate continuano a funzionare. Gli altri dispositivi perdono l’accesso autenticato quando l’invalidazione della cache si è propagata. dosya invia sempre l’avviso di sicurezza **All sessions were signed out**, il cui conteggio include sessioni del browser e token mobile.

## Guide correlate

- [Controllare le sessioni attive](/account/sessions)
- [Revocare le altre sessioni](/account/revoke-other-sessions)
