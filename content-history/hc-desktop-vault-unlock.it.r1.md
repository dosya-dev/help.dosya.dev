---
{
  "articleId": "hc-desktop-vault-unlock",
  "locale": "it",
  "revision": 1,
  "title": "Sbloccare Vault nell’app desktop",
  "summary": "Sblocca Vault con la password o la chiave di recupero da 32 byte, comprendi la gestione locale delle chiavi ed evita la distruzione e reimpostazione irreversibili su desktop.",
  "category": "desktop",
  "articleSlug": "desktop-vault-unlock",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/desktop/src/renderer/components/vault/UnlockGate.tsx, apps/desktop/src/renderer/lib/vault/store.ts, packages/e2ee-client/src/session.ts e apps/api/src/pages/api/e2ee/oprf-evaluate.ts. Il comportamento in produzione non è stato provato e non è stata eseguita alcuna azione in produzione.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "sbloccare Vault desktop",
    "Vault nell’app desktop",
    "guida dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "06d4ab08bd6c5440302a3328230ed4b9a07d53c38e4af91c2d3b39e09361a874"
}
---
Lo sblocco ricostruisce la sessione di cifratura su questo computer. dosya non riceve mai la password in chiaro: il client la oscura per uno scambio OPRF verificato, applica Argon2id localmente e apre le chiavi di identità private solo in memoria.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp" alt="Flusso di sblocco Vault desktop con modalità password, modalità chiave di recupero e navigazione degli spazi cifrati sbloccati." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa la password del Vault o la chiave di recupero mostrata una sola volta e salvata durante la configurazione. <a href="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Accedi all’account dosya corretto e mantieni una connessione a Internet per il record di identità e lo scambio che rafforza la password.
- Usa la password di cifratura del Vault, che non coincide necessariamente con quella dell’account. La password dell’account è richiesta solo per **Elimina il Vault e ricomincia**.
- Se la password del Vault non è disponibile, trova la chiave di recupero da 32 byte mostrata una sola volta durante la configurazione come 64 caratteri esadecimali. Spazi, trattini e ritorni a capo aggiunti quando l’hai salvata vengono ignorati.

## Passaggi

1. Apri **Vault** nella barra laterale desktop. Attendi mentre il client verifica se l’account ha già un’identità cifrata.
2. In **Sblocca Vault**, inserisci **La password del Vault per la cifratura** e fai clic su **Sblocca**. Il comando mostra **Sblocco in corso…** durante la derivazione locale delle chiavi.
3. Per il recupero, scegli **Usa la chiave di recupero**, incolla il valore in **Chiave di recupero** e fai clic su **Sblocca**. Scegli **Usa la password del Vault** per tornare indietro.
4. Quando appare il navigatore Vault, verifica che l’intestazione mostri **Cifratura end-to-end** e che gli spazi inizino a caricarsi.
5. Scegli **Blocca** quando lasci il computer. Il blocco rimuove dalla memoria dell’app la sessione attiva, lo spazio aperto, le voci delle cartelle e l’elenco dei membri.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Panoramica della sicurezza Vault con materiale di identità cifrato salvato in remoto e chiavi aperte sul dispositivo locale." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il servizio conserva materiale di identità cifrato; le chiavi private sbloccate restano nel motore di cifratura desktop. <a href="/screenshots/vault-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Errori e tempi di attesa

- **Couldn’t check encryption status** lascia sconosciuto lo stato dell’identità e offre **Riprova**. Non scegliere mai la configurazione come soluzione: sostituire le vere chiavi di identità renderebbe irraggiungibili i dati cifrati esistenti.
- Una password del Vault errata produce **Password del Vault errata o identità non trovata.** Una chiave di recupero errata produce **Questa chiave di recupero non ha sbloccato il Vault.** Questi messaggi non rivelano intenzionalmente dettagli crittografici interni.
- **Lo sblocco con chiave di recupero non è ancora disponibile in questa versione. Riprova dopo il prossimo aggiornamento.** Aggiorna l’app desktop prima di riprovare il recupero.
- L’endpoint OPRF autenticato applica un limite a finestra mobile per isolate di 10 valutazioni per account in 3.600 secondi; non è un contatore distribuito globalmente. Se una richiesta restituisce **Too many requests**, smetti di indovinare e rispetta i tempi di **Retry-After** o **X-RateLimit-Reset**, oppure usa la chiave di recupero salvata.

## Reimpostazione come ultima risorsa

Usa **Elimina il Vault e ricomincia** solo se entrambi i metodi di sblocco sono persi definitivamente. La finestra richiede la **Password dell’account** dosya e la conferma **I understand my encrypted files cannot be recovered after this**. Un account con autenticazione a due fattori tramite app di autenticazione richiede anche **Codice a due fattori**; il campo accetta fino a 10 caratteri senza spazi, anche se il segnaposto indica **Codice a 6 cifre**. L’autenticazione a due fattori via codice email non può completare questa nuova autenticazione in una sola richiesta e restituisce **Destroying a vault is not available on accounts using email codes for two-factor authentication. Switch to an authenticator app in your security settings, then try again.**

Fare clic su **Elimina il mio Vault** elimina identità Vault, autorizzazioni sigillate e voci di appartenenza di questo account. Lascia intatti i riferimenti principali degli spazi di lavoro, gli indici delle cartelle, i manifest, i blocchi cifrati e il registro delle appartenenze affinché gli altri membri di uno spazio condiviso conservino i propri dati. Il testo cifrato precedente diventa definitivamente illeggibile per questo account; una nuova impostazione crea chiavi indipendenti e non ripristina l’accesso precedente.

## Risultato previsto

Una password del Vault valida o una chiave di recupero valida sblocca la sessione e mostra solo gli spazi le cui chiavi possono essere aperte dall’account. I tentativi falliti lasciano Vault bloccato. Distruggere l’identità è l’unica procedura irreversibile descritta e non va mai usata per la normale risoluzione dei problemi.

## Guide correlate

- [Capire Vault](/files/vault-overview)
- [Recuperare Vault](/files/vault-recovery)
