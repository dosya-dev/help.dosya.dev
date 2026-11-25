---
{
  "articleId": "hc-sessions-identify-current-session",
  "locale": "it",
  "revision": 1,
  "title": "Individua la sessione dosya corrente",
  "summary": "Trova il badge della sessione corrente in dosya, scopri come vengono riconosciuti i cookie e i token mobili ed evita di revocare la credenziale in uso su questo dispositivo.",
  "category": "account",
  "articleSlug": "sessions-identify-current-session",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente verificato localmente rispetto a apps/web/src/pages/profile/sessions.tsx e apps/api/src/pages/api/me/sessions/index.ts. Il comportamento delle sessioni in produzione non è stato provato.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "individuare sessione corrente",
    "gestione sessioni attive",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "b2adf15fa79bd4900366576e4bd0af7f752ef0dfc5a4bec70dca879f94168aac"
}
---
dosya contrassegna la credenziale usata per caricare **Sessioni attive** con il badge verde **Attuale**. Il server verifica separatamente il cookie di sessione del browser e il bearer token mobile, quindi la riga corrente può riferirsi a un browser o all’app dosya.

<figure class="help-screenshot"><a href="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp" alt="Schema per riconoscere la sessione corrente tramite badge, attività, etichetta del dispositivo e regola di uscita." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La procedura individua la credenziale che ha caricato la pagina prima di revocare una singola sessione o più sessioni insieme. <a href="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri **Profilo → Sessioni** dal dispositivo su cui vuoi mantenere l’accesso.
2. Cerca **Attuale** accanto all’etichetta di un dispositivo. I metadati terminano con **active now**.
3. Per un browser, confronta il nome del browser e l’etichetta ricavata dalla piattaforma: **Mac**, **Windows PC**, **Linux**, **iPhone**, **iPad**, **Android Phone** o **Android Tablet**. Gli agenti non riconosciuti mostrano **Unknown device**.
4. Una credenziale dell’app nativa su telefono può apparire come **app mobile** e **dosya.dev app** quando lo user agent non riesce a indicare il modello del telefono.
5. Se dopo il caricamento nessuna riga risulta corrente, non presumere che la più recente sia la tua. Ricarica e accedi di nuovo; la revoca multipla può restituire **No active session** se nessuna delle due credenziali è valida.
6. Per terminare la sessione corrente, esci normalmente. Se provi a revocarla direttamente, compare **Cannot revoke your current session. Use logout instead.**

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Pagina delle sessioni attive con due browser: il secondo, sconosciuto, ha un badge verde di sessione corrente. Entrambi risultano attivi ora." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Nell’immagine la seconda riga del browser è contrassegnata come Current; ogni riga include Firefox, Brisbane, un indirizzo IP e l’indicazione active now. <a href="/screenshots/sessions-review-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

Una credenziale collegata a File su iOS o a File Provider su macOS appartiene al dispositivo principale. La revoca multipla conserva quelle create dalla credenziale usata per la richiesta e rimuove quelle associate agli altri dispositivi.

## Risultato previsto

La credenziale che effettua la richiesta è indicata come **Attuale** e mostra **active now**. Puoi scegliere il dispositivo da mantenere prima di usare **Revoca tutte le altre sessioni**, senza basarti solo sulla data più recente.

## Guide correlate

- [Controllare le sessioni attive](/account/sessions)
- [Revocare le altre sessioni](/account/revoke-other-sessions)
