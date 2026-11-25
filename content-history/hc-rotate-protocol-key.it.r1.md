---
{
  "articleId": "hc-rotate-protocol-key",
  "locale": "it",
  "revision": 1,
  "title": "Ruotare in sicurezza una credenziale di protocollo",
  "summary": "Duplica le restrizioni di una chiave di protocollo, prova il segreto sostitutivo sull’interfaccia prevista, migra tutti i client e revoca in sicurezza la vecchia chiave.",
  "category": "integrations",
  "articleSlug": "rotate-protocol-key",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Revisione locale di “Ruotare in sicurezza una credenziale di protocollo” rispetto all’implementazione rilasciata il 2026-10-14: `apps/web/src/components/api-keys/api-keys-section.tsx`, `apps/web/src/components/api-keys/create-key-dialog.tsx`, `apps/web/src/lib/api-keys.ts`, `apps/api/src/pages/api/me/api-keys/[id].ts`. L’interfaccia di produzione è instradata da `apps/web/src/router.tsx` e dai relativi gestori API; non sono descritti comportamenti non rilasciati. Correzione circoscritta alla cache di revoca verificata sul codice il 2026-10-22 rispetto a apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts e ai test mirati di chiavi API e cache. La data lastReviewed dell’intero articolo è invariata; non sono state usate credenziali di produzione.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "ruotare chiave di protocollo",
    "flussi client di protocollo",
    "guida dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "4ad775b6aebc804d87d2796d7d8ade0afc2a386dfd52f26a2890d9063b0efad5"
}
---
Le chiavi API di dosya non possono essere modificate. La rotazione usa **Duplica le impostazioni** per creare una chiave distinta, un test controllato del protocollo, la migrazione dei client e l’azione irreversibile **Revoca** sulla vecchia riga.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" alt="Mappa in quattro passaggi per ruotare una credenziale di protocollo: duplica la vecchia chiave dopo averne controllato le restrizioni e mantieni i limiti di protocollo necessari. Copia il segreto sostitutivo prima di uscire dalla finestra e salvalo nell’archivio protetto del client. Migra tutti i client e riprova una lettura o scrittura coerente con i permessi. Revoca la vecchia chiave dopo aver verificato la migrazione e accerta che la credenziale ritirata sia rifiutata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra la rotazione sicura: controlla le restrizioni e duplica la vecchia chiave mantenendo i limiti di protocollo necessari; copia il segreto sostitutivo prima di uscire dalla finestra e salvalo nell’archivio protetto del client; migra tutti i client e riprova una lettura o scrittura coerente con i permessi; infine, dopo aver verificato la migrazione, revoca la vecchia chiave e accerta che la credenziale ritirata sia rifiutata. <a class="workflow-map-full" href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Fai l’inventario di tutti i client che usano la vecchia chiave e individua se si autenticano con il segreto `dos_…` tramite REST, WebDAV o SFTP oppure con una coppia separata di chiavi di accesso S3. La finestra per la nuova chiave può mantenere permessi, protocolli, ambito di accesso allo spazio di lavoro o alla cartella, intervalli IP e orari attivi; i limiti di utilizzo tornano vuoti e la scadenza torna a **Non scade mai**, quindi controllali manualmente.

Ogni segreto della chiave API viene mostrato una sola volta. S3 crea inoltre un ID di accesso `DOSYA…` di 21 caratteri e un segreto di 40 caratteri, anch’esso mostrato una sola volta.

## Passaggi

1. Apri **Profilo → Chiavi API**, espandi la vecchia riga, annota le restrizioni visibili e il valore di **Ultimo utilizzo**, poi scegli **Duplica le impostazioni**.
2. Dai alla chiave sostitutiva un nome distinto, verifica **Cosa può fare?** e ogni voce in **Restrizioni e scadenza**, poi scegli **Genera la chiave**.
3. Copia il segreto mostrato una sola volta nell’archivio protetto delle credenziali del client; per S3 scegli **Attiva** sulla nuova riga e salva entrambi i valori da **Credenziali S3**.
4. Prova una lettura o scrittura consentita dalla nuova chiave nello spazio di lavoro, nella cartella, nel protocollo, dall’indirizzo e nella fascia oraria esatti per cui è prevista.
5. Aggiorna ogni processo pianificato e client interattivo, poi ripeti il test configurando solo la credenziale sostitutiva.
6. Apri la vecchia riga, scegli **Revoca**, leggi **Qualsiasi strumento che la usa smetterà subito di funzionare. Questa azione è irreversibile.** e conferma solo dopo aver verificato completamente la migrazione.

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Riferimento per la rotazione sicura di una credenziale: connessione Cyberduck configurata per l’endpoint WebDAV di dosya." width="1040" height="750" loading="lazy" decoding="async" /></a><figcaption>Riferimento per la rotazione sicura di una credenziale: connessione Cyberduck configurata per l’endpoint WebDAV di dosya. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La chiave sostitutiva si autentica entro gli stessi limiti previsti, tutti i client sono migrati e la vecchia chiave API è eliminata. La sua eliminazione avvia l’invalidazione sia della cache delle chiavi API sia di ogni cache delle credenziali S3 collegate. Un altro ambiente isolato del worker o una cache periferica può conservare brevemente l’autorizzazione dopo la conferma nell’interfaccia. Il TTL della cache delle chiavi API è di cinque minuti. Invia richieste innocue con la credenziale ritirata finché l’autenticazione non viene rifiutata, senza considerare la conferma nell’interfaccia una prova sufficiente.

Se **Genera la chiave** viene rifiutato, l’account potrebbe aver raggiunto il limite: in generale 20 chiavi e tre nel piano gratuito soggetto a uso equo. Revoca una vecchia chiave non correlata solo dopo aver verificato che non sia usata.

## Guide correlate

- [Connettersi con WebDAV](/integrations/webdav)
- [Limitare l’accesso ai protocolli](/developers/api-key-protocols)
