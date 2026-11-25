---
{
  "articleId": "hc-revoke-other-sessions",
  "locale": "it",
  "revision": 1,
  "title": "Revocare tutte le altre sessioni attive",
  "summary": "Usa Revoca tutte le altre sessioni per terminare gli accessi da browser e app su tutti gli altri dispositivi, conservando la credenziale del dispositivo attuale.",
  "category": "account",
  "articleSlug": "revoke-other-sessions",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato seguendo apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/lib/auth/credential-revocation.ts e packages/test-harness/tests/me-sessions.int.test.ts. Non sono stati contattati account di produzione, canali di notifica o fornitori esterni. Correzione circoscritta alla cache di revoca verificata il 2026-10-23 rispetto a apps/api/src/pages/api/me/sessions/index.ts e apps/api/src/lib/kv-cache.ts: l’invalidazione svuota l’ambiente isolato corrente e richiede l’eliminazione da KV, mentre un altro ambiente già attivo o una cache periferica può conservare brevemente l’autorizzazione memorizzata. Verifica il rifiuto con una nuova richiesta da un dispositivo controllato dopo il completamento dell’invalidazione. La data di revisione dell’intero articolo e le immagini mantengono l’ambito originale. Nessuna sessione di produzione è stata revocata.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "revocare altre sessioni",
    "disconnettere altri dispositivi",
    "sicurezza account dosya",
    "archiviazione cloud sicura"
  ],
  "sourceRevision": 7,
  "sourceHash": "9f8a58ed07def494ace5ca2aee90ef93c8cb161c740bb8e37b380855998d7c67"
}
---
**Revoca tutte le altre sessioni** disconnette tutte le altre sessioni attive nel browser e revoca i token delle app mobili del tuo account. La credenziale che invia la richiesta rimane attiva: esegui l’operazione da un dispositivo attendibile. È un’azione di sicurezza dell’account e non dipende dallo spazio di lavoro attivo o dal relativo ruolo.

L’elenco **Sessioni attive** riunisce gli accessi da browser e app mobili. Le righe del browser possono mostrare il tipo di dispositivo, il browser, la posizione o l’indirizzo IP salvati e l’ora di accesso. Le righe delle app mostrano **dosya.dev app** e l’ultima attività. Nell’app web la riga corrente ha l’indicazione **Attuale**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" alt="Procedura delle sessioni attive che individua la riga Current e revoca le credenziali di browser e app degli altri dispositivi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verifica la sessione <strong>Current</strong> su un dispositivo attendibile prima di terminare tutti gli altri accessi da browser e app. <a class="workflow-map-full" href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Sul dispositivo attendibile che vuoi mantenere, apri **Profilo → Sessioni**.
2. Trova la riga contrassegnata con **Attuale** e confronta dispositivo, browser, posizione o IP e attività indicata con il dispositivo che stai usando.
3. Controlla le altre righe. Se esiste più di una sessione, la pagina web mostra **Revoca tutte le altre sessioni** sotto l’elenco.
4. Scegli **Revoca tutte le altre sessioni**. L’azione sul web viene eseguita subito, senza aprire una finestra di conferma.
5. Attendi **Sessioni revocate — Ora sei disconnesso da tutte le altre sessioni.**
6. Lascia ricaricare la pagina e verifica che il dispositivo attuale sia ancora presente. Dopo il completamento dell’invalidazione della cache, un browser o un’app controllati su un altro dispositivo dovrebbero richiedere l’accesso a una nuova richiesta autenticata.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Riferimento di navigazione nel profilo per raggiungere la pagina di sicurezza delle sessioni attive dell’account." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La revoca delle sessioni riguarda l’account connesso mostrato nel profilo; cambiare spazio di lavoro non modifica i dispositivi disconnessi. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa viene revocato

L’operazione rimuove le altre sessioni del browser e contrassegna come revocati gli altri token mobili, poi avvia l’invalidazione delle rispettive cache di autenticazione. Un altro ambiente isolato del worker o una cache periferica può conservare brevemente un’autorizzazione memorizzata; dopo il completamento dell’invalidazione, verifica che una nuova richiesta autenticata da un dispositivo controllato revocato venga rifiutata. Le credenziali collegate dell’estensione Files create da un dispositivo revocato vengono revocate insieme al dispositivo. Quelle collegate alla sessione corrente del browser o dell’app mobile restano valide perché rappresentano il dispositivo che hai scelto di mantenere.

L’azione riesce anche se non restano altre sessioni. Nell’interfaccia web il pulsante è nascosto quando l’elenco contiene una sola voce.

L’azione non cambia la password, non disattiva le chiavi API, non revoca i link di condivisione pubblici e non rimuove le appartenenze agli spazi di lavoro. Se un accesso è sospetto, cambia la password dopo aver controllato l’elenco dei dispositivi; anche il cambio della password termina le altre sessioni dell’account.

## Risoluzione dei problemi

**Revoca non riuscita.** indica che il server non ha completato l’operazione. Se la richiesta non dispone più di un cookie o token mobile utilizzabile, l’API può restituire **No active session**. Accedi di nuovo sul dispositivo attendibile e ripeti il controllo.

Se il dispositivo attuale scompare dall’elenco o viene disconnesso, accedi di nuovo e verifica se hai eseguito l’azione da un profilo del browser o da un’installazione dell’app diversi da quelli previsti.

## Risultato previsto

Dopo l’invalidazione della cache, restano utilizzabili solo il dispositivo che ha inviato la richiesta e le sue credenziali locali collegate direttamente; tutti gli altri dispositivi elencati con browser o app devono autenticarsi di nuovo.

## Guide correlate

- [Aggiornare le impostazioni del profilo](/account/profile-settings)
- [Controllare le sessioni attive](/account/sessions)
