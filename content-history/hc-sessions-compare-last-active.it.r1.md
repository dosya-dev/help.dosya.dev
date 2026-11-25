---
{
  "articleId": "hc-sessions-compare-last-active",
  "locale": "it",
  "revision": 1,
  "title": "Confronta gli orari di ultima attività delle sessioni",
  "summary": "Confronta la creazione delle sessioni browser con l’ultimo uso su dispositivi mobili per riconoscere i dispositivi senza confondere i tempi delle sessioni con l’attività attuale.",
  "category": "account",
  "articleSlug": "sessions-compare-last-active",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente verificato localmente rispetto a apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts e apps/api/src/lib/auth.ts. Il comportamento delle sessioni in produzione non è stato provato. Correzione circoscritta verificata il 2026-10-23 rispetto a apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts e apps/api/src/lib/kv-cache.ts. Corretta l’interpretazione di active now: formatTimeAgo restituisce questa etichetta anche per righe non correnti con meno di 60 secondi; Current identifica il richiedente. La data della revisione completa e le acquisizioni esistenti mantengono l’ambito originario. Non è stata eseguita alcuna azione su account di produzione.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "confrontare ultima attività sessioni",
    "gestione sessioni attive",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 6,
  "sourceHash": "aaa99e4851149b3cbf49e0ad1503325e5d77b74e67d76f0d26fc4b6b4ec1d040"
}
---
Il tempo mostrato in **Sessioni attive** non misura sempre l’ultima attività nello stesso modo. Una riga browser usa l’ora di creazione della sessione. Una riga mobile usa l’ultimo utilizzo registrato, se disponibile, altrimenti l’ora di creazione. La credenziale corrente è sempre indicata con **active now**.

<figure class="help-screenshot"><a href="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp" alt="Schema degli orari: tempo dalla creazione browser, ultimo uso mobile, attività attuale e passaggio alla data dopo sette giorni." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Il confronto degli orari parte da Current e interpreta poi i tempi browser e mobile secondo i diversi campi del server. <a href="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri **Profilo → Sessioni** e trova il badge **Attuale** prima di confrontare i tempi.
2. Le righe browser mostrano browser, posizione salvata, IP salvato e poi il tempo trascorso. Le righe mobile mostrano **dosya.dev app** e il tempo, senza i campi di posizione del browser.
3. Usa **Attuale** per verificare quale credenziale ha caricato questa richiesta. **active now** da solo non lo dimostra: compare anche per una sessione browser non corrente creata da meno di un minuto o per un token mobile la cui attività registrata risale a meno di un minuto fa.
4. Interpreta il tempo della sessione browser come il tempo trascorso dalla sua creazione. Non si aggiorna a ogni clic: un browser apparentemente vecchio può essere ancora in uso.
5. Per una riga mobile non corrente, il tempo indica l’ultimo uso registrato del token oppure l’ora di accesso se non è stato registrato alcun uso.
6. Confronta il tempo con la cronologia degli accessi e il tipo di dispositivo. Le sessioni web scadono dopo 30 giorni; i token di accesso mobile durano 1 ora e possono essere aggiornati entro una finestra di 60 giorni, salvo revoca.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Elenco delle sessioni attive con due righe browser di dispositivo sconosciuto, dati Firefox, Brisbane e IP, attività attuale e indicatore della sessione corrente." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>L’elenco mostra Firefox, Brisbane, un indirizzo IP e active now accanto a entrambe le righe browser; la seconda mostra anche Current. <a href="/screenshots/sessions-review-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

Il valore visualizzato viene arrotondato per difetto a minuti, ore o giorni e dopo sette giorni diventa una data. Aggiorna la pagina prima di basare una decisione di sicurezza su un valore vicino a una soglia.

## Risultato previsto

Puoi interpretare ogni tempo mostrato senza scambiare l’ora di creazione di una sessione browser per attività continua. Se non riconosci una sessione, tratta la credenziale come sconosciuta: cambia la password e revoca le altre sessioni.

## Guide correlate

- [Controllare le sessioni attive](/account/sessions)
- [Revocare le altre sessioni](/account/revoke-other-sessions)
