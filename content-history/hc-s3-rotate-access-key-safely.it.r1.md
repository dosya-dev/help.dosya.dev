---
{
  "articleId": "hc-s3-rotate-access-key-safely",
  "locale": "it",
  "revision": 1,
  "title": "Ruotare una chiave di accesso S3 senza interruzioni",
  "summary": "Crea e abilita una chiave API distinta con accesso S3, salva il segreto mostrato una sola volta, migra e verifica ogni client, poi revoca in sicurezza la vecchia chiave.",
  "category": "integrations",
  "articleSlug": "s3-rotate-access-key-safely",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Revisione locale di “Ruotare una chiave di accesso S3 senza interruzioni” rispetto all’implementazione rilasciata il 2026-10-14: `apps/web/src/components/api-keys/api-keys-section.tsx`, `apps/api/src/pages/api/me/api-keys/s3-credentials.ts`, `apps/api/src/pages/api/me/api-keys/[id].ts`, `apps/web/src/lib/api-keys.ts`. L’interfaccia di produzione è instradata da `apps/web/src/router.tsx` e dai relativi gestori API; non sono descritti comportamenti non rilasciati. Correzione circoscritta alla cache di revoca verificata sul codice il 2026-10-22 rispetto a apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts e ai test mirati delle chiavi API e della cache. La data lastReviewed dell’intero articolo è invariata; non sono state usate credenziali di produzione.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "ruotare chiave accesso s3 in sicurezza",
    "dettagli affidabilità connessione compatibile S3",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe1360d800e7368e8ad7ca17083468f78fc2e3e40d9535bb27ba1ee5d52e808b"
}
---
Una credenziale S3 appartiene a una sola chiave API dosya e non può essere rigenerata direttamente. La rotazione sicura crea un’altra chiave API, abilita una nuova coppia S3, la verifica, migra i client e solo allora revoca la vecchia riga.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" alt="Mappa S3 in quattro passaggi: duplica le restrizioni della vecchia chiave API, mantenendo ambito dello spazio di lavoro o della cartella e limiti. Abilita S3 sulla sostituta, genera le credenziali e salva ID di accesso e segreto mostrato una sola volta. Migra tutti i client S3 e verifica una richiesta consentita. Revoca la vecchia chiave dopo la migrazione e accerta che il suo ID di accesso sia rifiutato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra come ruotare una chiave di accesso S3 senza interruzioni: duplica le restrizioni della vecchia chiave API mantenendo ambito dello spazio di lavoro o della cartella e limiti; abilita S3 sulla sostituta, genera le credenziali e salva ID di accesso e segreto mostrato una sola volta; migra tutti i client S3 e verifica una richiesta consentita; infine revoca la vecchia chiave dopo la migrazione e accerta che il suo ID di accesso sia rifiutato. <a class="workflow-map-full" href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Elenca ogni uso del vecchio ID della chiave di accesso. Annota i permessi della chiave principale, l’accesso S3, lo spazio di lavoro o la cartella di ancoraggio, gli intervalli IP, gli orari attivi, la scadenza e i limiti d’uso. **Duplica le impostazioni** copia le restrizioni visibili, ma i limiti d’uso partono vuoti e la scadenza torna a **Non scade mai**.

Il nuovo segreto S3 di 40 caratteri viene mostrato una sola volta. Salvalo nel gestore dei segreti del client, non in una riga di comando, uno screenshot o un ticket.

## Passaggi

1. Apri **Profilo → Chiavi API**, espandi la vecchia chiave e scegli **Duplica le impostazioni**.
2. Dai alla nuova chiave un nome specifico per la rotazione, ripristina eventuali limiti d’uso e scadenza necessari, mantieni abilitato **Gateway S3** e scegli **Genera la chiave**.
3. Espandi la nuova riga, scegli **Attiva** e salva i nuovi **ID chiave di accesso**, **Chiave di accesso segreta**, endpoint e regione da **Credenziali S3**.
4. Configura un client di prova con la nuova coppia e verifica un’operazione consentita dai suoi permessi nello spazio di lavoro o prefisso previsto.
5. Sostituisci la vecchia coppia in tutti i client di produzione, riavvia o ricarica ogni client secondo necessità e verifica che le richieste riuscite usino la nuova chiave.
6. Nella riga della vecchia chiave API scegli **Revoca** e conferma la finestra che segnala l’irreversibilità; poi verifica con richieste innocue che il vecchio ID S3 sia rifiutato con **InvalidAccessKeyId**, tenendo conto della durata della cache descritta sotto.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Riferimento per ruotare una chiave di accesso S3 senza interruzioni: pagina panoramica dell’accesso compatibile con S3 di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per ruotare una chiave di accesso S3 senza interruzioni: pagina panoramica dell’accesso compatibile con S3 di dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Le nuove richieste si autenticano con la coppia sostitutiva. L’eliminazione della vecchia chiave API avvia l’invalidazione sia della normale cache delle chiavi API sia della cache delle credenziali S3 associate, ma un altro ambiente isolato del worker o una cache periferica può conservare brevemente l’autorizzazione dopo la conferma nell’interfaccia. Il TTL della cache delle chiavi API è di cinque minuti. Continua a usare la sostituta verificata e invia richieste innocue con la vecchia coppia finché non viene rifiutata. Non c’è interruzione se mantieni la sovrapposizione fino al termine delle verifiche.

Se non riesci ad abilitare una nuova coppia S3, verifica che la sostituta includa S3, non sia scaduta e sia vincolata a uno spazio di lavoro in cui il ruolo dell’utente consente S3. **S3 credentials already exist for this API key. Delete and recreate to regenerate.** conferma che la rotazione diretta del segreto non è supportata.

## Guide correlate

- [Connettersi con strumenti compatibili con S3](/integrations/s3-connect)
- [Risolvere i problemi di accesso S3](/troubleshooting/s3)
