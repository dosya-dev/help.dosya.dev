---
{
  "articleId": "hc-api-key-last-used",
  "locale": "it",
  "revision": 1,
  "title": "Verificare l'ultimo utilizzo di una chiave API dosya",
  "summary": "Usa Last used nella tabella delle chiavi API come indicazione approssimativa, confrontala con i dati del client e revoca la chiave solo dopo aver verificato che non sia usata.",
  "category": "developers",
  "articleSlug": "api-key-last-used",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/middleware.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/usage-throttle.ts e apps/api/src/lib/usage-throttle.unit.test.ts. Stato produzione: i tempi di visualizzazione di Last used non sono ancora stati misurati sul servizio attivo per questa revisione.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "ultimo utilizzo chiave API",
    "operazioni chiave API",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "7c97946f6aeb8e9c69e6097af6f57aaeffb802807d6c82ac915f5128ce3ba9a7"
}
---
La colonna **Ultimo utilizzo** serve alla gestione delle credenziali. È un indizio di attività ritardato, non un registro di ogni richiesta né una prova che il client sia stato dismesso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano la ricerca della riga esatta, l'espansione della configurazione, il confronto del valore approssimativo Last used con i dati del client e la revoca solo dopo un periodo senza attività." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano la ricerca della riga esatta, l'espansione della configurazione, il confronto del valore approssimativo Last used con i dati del client e la revoca solo dopo un periodo senza attività. <a class="workflow-map-full" href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa mostra la tabella

Apri **Profilo → Chiavi API**. Ogni riga mostra nome, permesso, protocolli, ambito di accesso e ultimo utilizzo. Espandi una riga per vedere anche creazione, scadenza, elenco di IP consentiti, orari attivi e impronta mascherata della chiave.

`Never` significa che il server non ha un valore `last_used_at`. Il riepilogo contrassegna una chiave come **inutilizzata da almeno 90 giorni** se l'ultimo utilizzo registrato risale a più di 90 giorni; per una credenziale mai usata confronta invece `created_at`.

## Passaggi

1. Cerca per nome o prefisso mascherato ed espandi la riga corrispondente invece di valutare una credenziale dal nome simile.
2. Confronta permesso, protocolli, ambito di accesso, creazione, scadenza e vincoli con l'inventario dei client mantenuto dal responsabile.
3. Leggi **Ultimo utilizzo** come data e ora approssimative e annota l'eventuale indicatore di inattività da 90 giorni.
4. Controlla i log dell'integrazione e Analytics delle chiavi API dosya per le chiamate recenti previste senza copiare il segreto nei dati diagnostici.
5. Disattiva o sostituisci prima la credenziale nel client, poi osserva un periodo senza attività adeguato ai lavori pianificati o poco frequenti.
6. Scegli **Revoca** solo dopo aver chiarito a chi appartiene la chiave, accetta l'avviso di irreversibilità e controlla eventuali rifiuti inattesi nel client.

## Perché il valore può essere in ritardo

REST, SFTP, WebDAV e S3 aggiornano `last_used_at` tramite una telemetria in background che non garantisce l'aggiornamento. SFTP raggiunge il middleware REST tramite la sua richiesta classificata del gateway, quindi il traffico accettato aggiorna lo stesso campo della chiave. Le scritture sono limitate a una per chiave ogni 15 minuti in ogni istanza isolata attiva. Una richiesta può quindi riuscire senza aggiornare subito il valore mostrato e istanze separate possono scrivere nei propri intervalli.

Usa Analytics o i dati dell'applicazione quando ti serve la cronologia esatta delle richieste. Last used aiuta a individuare le chiavi da esaminare, ma non dimostra che siano inutilizzate.

## Risultato previsto

Per ogni chiave segnalata come inutilizzata da tempo o inattesa hai identificato un responsabile e raccolto i dati del client. Hai revocato solo le chiavi delle integrazioni confermate inattive o già migrate a una credenziale sostitutiva.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per verificare l'ultimo utilizzo di una chiave API dosya: pagina REST API dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per verificare l'ultimo utilizzo di una chiave API dosya: pagina REST API dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Guide correlate

- [Creare una chiave API](/developers/api-key)
- [Scegliere gli ambiti della chiave](/developers/api-key-scopes)
