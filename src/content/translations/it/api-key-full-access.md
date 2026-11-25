---
{
  "articleId": "hc-api-key-full-access",
  "locale": "it",
  "revision": 1,
  "title": "Creare in sicurezza una chiave API con accesso completo",
  "summary": "Crea una chiave Full access con restrizioni esplicite su accesso, protocolli, origine, utilizzo e scadenza, poi verifica la modifica richiesta e un limite configurato.",
  "category": "developers",
  "articleSlug": "api-key-full-access",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts e apps/api/src/middleware.ts. Stato produzione: la procedura Full access rivista attende una verifica sul servizio attivo.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "chiave API accesso completo",
    "operazioni chiave API",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "0a8f282a19dc24e0e504a47534ff19d0a733fe6616060f4f491c41909529f3ee"
}
---
**Accesso completo** consente tutte le operazioni a cui la credenziale può accedere. Restano comunque validi il ruolo del membro dell’account e tutti i vincoli configurati.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano Full access, l’assenza di restrizioni IP per SFTP, l’attivazione di credenziali S3 separate, la prova delle operazioni richieste e la verifica di un limite configurato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano Full access, l’assenza di restrizioni IP per SFTP, l’attivazione di credenziali S3 separate, la prova delle operazioni richieste e la verifica di un limite configurato. <a class="workflow-map-full" href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Decidi se ti serve Full access

L’interfaccia descrive questo permesso come **Tutto ciò che il tuo account può fare: leggere, caricare, spostare, eliminare.** Sceglilo per un client che deve eseguire operazioni di gestione, come rinominare, spostare, creare condivisioni o eliminare. Per un client che legge dati o genera report o per un’attività di sola acquisizione, usa un permesso più limitato.

## Passaggi

1. Vai a **Profilo → Chiavi API**, premi **Crea una chiave API** e inserisci in **A cosa serve?** un nome che ne descriva lo scopo.
2. In **Cosa può fare?**, scegli **Accesso completo** e leggi l’indicatore **più permissivo** prima di continuare.
3. Apri **Restrizioni e scadenza**, scegli solo i protocolli usati dal client e limita l’accesso a uno spazio di lavoro se non serve l’intero account.
4. Configura intervalli IP consentiti, orari attivi, limiti di utilizzo e una scadenza a 30 o 90 giorni, se adatti al client; non aggiungere un intervallo IP a una chiave che deve usare SFTP.
5. Premi **Genera la chiave** e conserva il valore `dos_…`, mostrato una sola volta. Per S3, espandi la riga, scegli **Attiva** in **Credenziali S3** e salva l’ID della chiave di accesso separata, il segreto mostrato una sola volta, il punto di accesso e la regione prima della prova.
6. Prova a superare un limite configurato senza causare danni, per esempio usando un protocollo escluso o uno spazio di lavoro diverso. Verifica che la richiesta venga rifiutata prima di consentire l’accesso ai dati di produzione.

## Permesso effettivo

Full access non prevale sul ruolo del membro, sulle regole dello spazio di lavoro, sui vincoli a spazi o cartelle, sui dati nascosti o bloccati, sui protocolli scelti, sulle condizioni IP o orarie, sui limiti di utilizzo o del piano, né sui blocchi delle copie di sicurezza. Ogni regola applicabile limita la richiesta.

L’ancoraggio a una cartella è valido solo per WebDAV e S3. Per la gestione REST, limita l’accesso a uno spazio di lavoro senza ancorarlo a una cartella. Una chiave con restrizioni IP non può usare SFTP perché il proxy non può verificare l’indirizzo di origine. Le chiavi non possono essere modificate dopo la creazione; **Duplica le impostazioni** crea un nuovo segreto quando occorre cambiare le restrizioni.

Il valore `dos_…` appare solo nella finestra **is ready** e il segreto S3 solo quando attivi le relative credenziali. La revoca elimina definitivamente la riga della chiave e programma l’invalidazione delle voci di cache REST e S3. Un’autenticazione in cache può restare valida fino a cinque minuti: ferma il client e verifica che ogni credenziale revocata venga rifiutata prima di considerare interrotto l’accesso.

## Risultato previsto

La credenziale completa la modifica gestionale e la lettura specifiche richieste dal client, mentre restano inaccessibili gli spazi di lavoro, i protocolli, le origini o le finestre temporali esclusi.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Guida alla creazione sicura di una chiave API con accesso completo: pagina REST API di dosya con i link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Guida alla creazione sicura di una chiave API con accesso completo: pagina REST API di dosya con i link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Guide correlate

- [Creare una chiave API](/developers/api-key)
- [Scegliere gli ambiti della chiave](/developers/api-key-scopes)
