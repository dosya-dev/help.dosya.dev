---
{
  "articleId": "hc-vault-verify-recovery-key",
  "locale": "it",
  "revision": 1,
  "title": "Verificare una chiave di recupero Vault",
  "summary": "Prova una chiave di recupero Vault con la procedura reale di sblocco su dispositivo mobile, individua il messaggio di errore esatto e conserva l’unica copia offline.",
  "category": "files",
  "articleSlug": "vault-verify-recovery-key",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminato localmente rispetto a apps/mobile/src/vault/ui/onboarding/RecoveryKeyStep.tsx, apps/mobile/src/vault/ui/UnlockCard.tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/engine.ts, packages/e2ee-client/src/session.ts e packages/e2ee-core/src/keys.ts. Il comportamento in produzione non è stato provato durante questo aggiornamento. Controllo circoscritto del codice il 2026-10-23: il riferimento rimosso a RecoveryKeyCard è stato sostituito con l’attuale onboarding/RecoveryKeyStep.tsx. Confermato che UnlockCard.tsx gestisce opzione, campo e invio della chiave di recupero e cancella il valore prima di ogni tentativo asincrono; RecoveryKeyStep.tsx mostra la chiave una sola volta e la cancella a Finish setup. Le istruzioni esistenti restano invariate. Data originale di revisione dell’intero articolo mantenuta; nessuna prova di recupero in produzione.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "verificare chiave di recupero Vault",
    "recupero e diagnostica Vault",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5028d36de1848d9739be34a5419f21bc95a46a2f9bc943cf10251458b1e109f"
}
---
dosya non dispone di uno strumento separato per verificare la chiave di recupero. La verifica supportata consiste nello sbloccare realmente l’identità Vault esistente con la chiave salvata. La riuscita dimostra che la chiave può sbloccare la stessa identità cifrata usata dai tuoi spazi; non sostituisce la chiave né verifica una copia stampata che non hai inserito.

<figure class="help-screenshot"><a href="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp"><img src="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp" alt="Procedura mobile di verifica della chiave di recupero con Use recovery key e Unlock with recovery key." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Verifica la chiave rispetto all’identità dell’account esistente, conservando il supporto originale offline. <a href="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Lascia al suo posto la chiave di recupero offline di riferimento. Prepara una copia temporanea da inserire; non spostare né distruggere l’unica copia durante il controllo.
- Verifica che l’account attivo sia quello che ha creato la chiave. Una chiave corretta di un altro account dosya non supera l’autenticazione.
- Il segreto di recupero generato è composto da 32 byte casuali mostrati come 64 caratteri esadecimali minuscoli. Il parser mobile accetta spazi, interruzioni di riga e trattini attorno al valore.
- Collegati alla rete affinché l’app possa recuperare il pacchetto di chiavi cifrate dell’account. Lo sblocco con recupero non invia la chiave a dosya e non chiama l’endpoint OPRF della password del Vault.

## Passaggi

1. Se Vault è aperto, tocca **Blocca**. L’azione cancella la sessione attiva e la cache decifrata del Vault senza modificare i dati nel cloud o l’involucro di recupero salvato.
2. In **Sblocca Vault**, tocca **Usa la chiave di recupero**.
3. Incolla la copia temporanea in **Chiave di recupero**. Confronta visivamente il primo e l’ultimo gruppo con l’originale offline.
4. Tocca **Sblocca con la chiave di recupero**. Il campo viene cancellato appena invii la chiave, sia in caso di riuscita sia di errore.
5. Verifica che compaiano le voci previste **I miei spazi** e **Condivisi con me**. Apri uno spazio noto e una cartella per verificare che l’identità recuperata possa usare le autorizzazioni esistenti.
6. Blocca di nuovo il Vault, rimuovi la copia temporanea dagli appunti o dalle note e conserva l’originale offline protetto.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Schermata di sblocco di dosya Vault con campo Recovery key e azione per inviare la chiave." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Uno sblocco con recupero riuscito ripristina in memoria la stessa identità per questa sessione. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il Vault si sblocca e i contenuti dello spazio noto vengono decifrati con l’identità esistente. La verifica non cambia password del Vault, involucro di recupero, chiavi pubbliche, appartenenze, file o piano. La chiave di recupero resta l’unica alternativa se in seguito perdi la password.

## Risoluzione dei problemi

**Vedi “La chiave di recupero non ha sbloccato Vault.”** Controlla l’account e tutti i 64 caratteri esadecimali. Spazi e trattini vengono rimossi automaticamente, ma un carattere esadecimale mancante o non valido, una chiave di un altro account o un involucro salvato alterato impediscono l’autenticazione.

**Vedi “Impossibile verificare lo stato della cifratura.”** Errore nel recupero delle chiavi dell’account prima della verifica. Ripristina la connessione e tocca **Riprova**; non scegliere la configurazione finché lo stato dell’identità è sconosciuto.

**Lo sblocco riesce ma manca uno spazio.** La chiave di recupero ripristina l’identità dell’account, non un’appartenenza revocata. Aggiorna l’elenco degli spazi e, se era condiviso, chiedi a un membro attuale di controllare l’accesso.

**Hai ignorato “Salva la chiave di recupero” durante la configurazione senza conservarla.** La scheda mostra il valore generato una sola volta, poi l’archivio mobile lo dimentica. dosya non può mostrarlo né ricostruirlo dopo. Conserva la password del Vault: se perdi entrambi i segreti, l’identità cifrata e i suoi dati sono irrecuperabili.

**Ti aspettavi che il recupero impostasse una nuova password.** La procedura mobile attuale sblocca solo una sessione con la chiave derivata dal recupero. Non ricifra l’identità con un nuovo involucro né sostituisce la vecchia password del Vault.

## Guide correlate

- [Recuperare il Vault](/files/vault-recovery)
- [Risolvere i problemi di sblocco del Vault](/troubleshooting/vault-unlock)
