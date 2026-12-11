---
{
  "articleId": "hc-api-key-scopes",
  "locale": "it",
  "revision": 2,
  "title": "Scegli il permesso di lettura, caricamento, copia di sicurezza o accesso completo per la chiave API",
  "summary": "Scegli Solo lettura, Solo caricamento, Copia di sicurezza o Accesso completo in base alle operazioni richieste dal client, poi verifica una richiesta consentita e una non consentita.",
  "category": "developers",
  "articleSlug": "api-key-scopes",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Verificato localmente il 2026-12-11 rispetto a apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.backup.unit.test.ts, apps/api/src/lib/access/create-only.ts e apps/api/src/middleware.ts. Stato produzione: il permesso Copia di sicurezza e il rifiuto dei caricamenti con lo stesso nome da parte di Solo caricamento sono attivi; per questa revisione gli esempi non sono stati eseguiti sul servizio attivo.",
  "related": [
    "hc-api-key",
    "hc-api-key-backup",
    "hc-api-key-folder",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "ambito chiave API",
    "chiave di lettura",
    "chiave di caricamento",
    "chiave per copie di sicurezza",
    "accesso completo",
    "privilegio minimo",
    "archiviazione cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "c3d7b0d96358c5234f7033561264ef4cd66d724726768f3804c8af56b6cda33d"
}
---
I permessi dosya identificano classi di operazioni distinte, non livelli progressivi. **Solo caricamento** non include la lettura, **Copia di sicurezza** aggiunge lettura e nuove versioni ma mai la rimozione, e i protocolli attivati non aggiungono mai capacità mancanti.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" alt="Quattro pannelli confrontano i quattro permessi, riservano Accesso completo a rimozione e condivisione, provano una richiesta consentita e verificano il rifiuto di un'operazione fuori ambito." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli confrontano Solo lettura, Solo caricamento, Copia di sicurezza e Accesso completo, riservano Accesso completo a rimozione e condivisione, provano una richiesta consentita e verificano il rifiuto di un'operazione fuori ambito. <a class="workflow-map-full" href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Modello dei permessi

**Solo lettura** permette di elencare e scaricare. **Solo caricamento** gestisce le operazioni di caricamento e può creare cartelle di destinazione, ma non può elencare i dati esistenti né modificare un file già presente. **Copia di sicurezza** unisce le due cose e può anche aggiungere una nuova versione di un file esistente; non può eliminare, spostare nel cestino, rinominare, spostare, copiare, condividere né gestire membri, chiavi o impostazioni. **Accesso completo** copre ogni operazione consentita dal ruolo del membro, sempre entro i limiti delle restrizioni della chiave.

Per REST, GET, HEAD e OPTIONS richiedono di norma la lettura. Ogni percorso `/api/upload/*` e `POST /api/folders` richiede la scrittura. I percorsi di sincronizzazione usati da `dosya sync` e `dosya upload --skip-existing` (`/api/sync/manifest`, `/api/sync/commit`, `/api/folders/batch` e `/api/sync/chunks/*`) richiedono insieme lettura e scrittura, che hanno solo Copia di sicurezza e Accesso completo. Le modifiche non classificate sono trattate in modo restrittivo come operazioni di Accesso completo.

## Passaggi

1. Annota i punti di accesso e i metodi esatti che il client userà, incluse le richieste di verifica o pulizia.
2. Scegli **Solo lettura** se devi solo elencare o scaricare, **Solo caricamento** se il processo aggiunge soltanto nuovi file e la verifica avviene altrove, oppure **Copia di sicurezza** se un processo automatico carica file, rinvia come versioni quelli modificati e controlla da solo il risultato.
3. Scegli **Accesso completo** solo se la procedura deve rinominare, spostare, condividere, eliminare o gestire lo spazio di lavoro.
4. Aggiungi vincoli di protocollo, spazio di lavoro, origine, utilizzo e scadenza senza presumere che sostituiscano il permesso per l'operazione.
5. Genera la chiave ed esegui una richiesta prevista il cui stato e risultato dimostrino che la capacità scelta funziona.
6. Esegui una richiesta innocua fuori da quella classe e verifica che restituisca `This credential's scope is '<scope>' and cannot perform METHOD /path`.

## Dettaglio importante sul caricamento

Il riquadro Solo caricamento indica **Può caricare nuovi file. Non può leggere o eliminare quelli già presenti.** Un caricamento diretto a un file attivo, tramite il suo ID o con un nome già presente nella cartella, viene rifiutato con `This API key can only upload new files; it cannot replace an existing file.` Un file nel cestino non conta: in quel caso il caricamento crea un nuovo file accanto a esso.

Il riquadro Copia di sicurezza indica **Può leggere, caricare e aggiungere nuove versioni. Non può eliminare, rinominare, spostare o condividere.** Con una chiave Copia di sicurezza lo stesso caricamento diventa una nuova versione e i byte precedenti restano nella cronologia delle versioni del file. Ogni spazio di lavoro conserva un numero limitato di versioni per file, quindi dopo molti nuovi caricamenti dello stesso file la versione più vecchia esce dalla cronologia.

L'accesso effettivo della chiave è l'intersezione fra permesso, superficie scelta, ambito di accesso allo spazio di lavoro o alla cartella, ruolo attuale, condizioni IP e orarie, limiti di utilizzo, regole del piano e blocchi dei contenuti. Accesso completo non aggira nessuno di questi controlli.

Le chiavi non possono essere modificate dopo la creazione. Per restringere o ampliare una credenziale in produzione, duplica le impostazioni disponibili, genera un nuovo segreto, migra il client e revoca la vecchia chiave dopo la verifica.

## Risultato previsto

La chiave scelta esegue la classe di operazioni richiesta, la richiesta di prova fuori da tale classe riceve il messaggio esatto di rifiuto relativo all'ambito e nessuna restrizione viene scambiata per un permesso aggiuntivo.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-12-11.webp"><img src="/screenshots/api-key-permission-2026-12-11.webp" alt="Permessi di una chiave API dosya con le opzioni Solo lettura, Solo caricamento, Copia di sicurezza e Accesso completo per una credenziale a privilegi minimi." width="580" height="737" loading="lazy" decoding="async" /></a><figcaption>Scegli il permesso più limitato e verifica sia le operazioni consentite sia quelle non consentite. <a href="/screenshots/api-key-permission-2026-12-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Guide correlate

- [Creare e gestire una chiave API](/developers/api-key)
- [Creare una chiave API per le copie di sicurezza](/developers/api-key-backup)
- [Limitare una chiave a una cartella](/developers/api-key-folder-access)
- [Limitare i protocolli](/developers/api-key-protocols)
