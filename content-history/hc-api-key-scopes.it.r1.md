---
{
  "articleId": "hc-api-key-scopes",
  "locale": "it",
  "revision": 1,
  "title": "Scegli il permesso di lettura, caricamento o accesso completo per la chiave API",
  "summary": "Scegli Read only, Upload only o Full access in base alle operazioni richieste dal client, poi verifica una richiesta consentita e una non consentita.",
  "category": "developers",
  "articleSlug": "api-key-scopes",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.unit.test.ts e apps/api/src/middleware.ts. Stato produzione: gli esempi di permesso rivisti non sono ancora verificati sul servizio attivo.",
  "related": [
    "hc-api-key",
    "hc-api-key-folder",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "ambito chiave API",
    "chiave di lettura",
    "chiave di caricamento",
    "accesso completo",
    "privilegio minimo",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "acbb72215dd340b24f9550bce9dce558fc301893ceddf207175b545fbf7f1bd5"
}
---
I permessi dosya identificano classi di operazioni distinte, non livelli progressivi. **Solo caricamento** non include la lettura e i protocolli attivati non aggiungono mai capacità mancanti.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" alt="Quattro pannelli confrontano Read only, Upload only e Full access, associano i metodi del client a una classe, provano una richiesta consentita e verificano il rifiuto di un'operazione fuori ambito." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli confrontano Read only, Upload only e Full access, associano i metodi del client a una classe, provano una richiesta consentita e verificano il rifiuto di un'operazione fuori ambito. <a class="workflow-map-full" href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Modello dei permessi

**Read only** permette di elencare e scaricare. **Solo caricamento** gestisce le operazioni di caricamento e può creare cartelle di destinazione, ma non elencare o eliminare dati esistenti. **Accesso completo** copre lettura, caricamento, spostamento, eliminazione e altre modifiche gestionali, sempre entro i limiti del ruolo e delle restrizioni del membro.

Per REST, GET, HEAD e OPTIONS richiedono di norma la lettura. Ogni percorso `/api/upload/*` e `POST /api/folders` richiede la scrittura. Le modifiche non classificate sono trattate in modo restrittivo come operazioni Full access.

## Passaggi

1. Annota i punti di accesso e i metodi esatti che il client userà, incluse le richieste di verifica o pulizia.
2. Scegli **Read only** se devi solo elencare o scaricare, oppure **Solo caricamento** se devi solo acquisire dati e puoi verificarli altrove.
3. Scegli **Accesso completo** solo se la procedura deve rinominare, spostare, condividere, eliminare o combinare letture e scritture limitate.
4. Aggiungi vincoli di protocollo, spazio di lavoro, origine, utilizzo e scadenza senza presumere che sostituiscano il permesso per l'operazione.
5. Genera la chiave ed esegui una richiesta prevista il cui stato e risultato dimostrino che la capacità scelta funziona.
6. Esegui una richiesta innocua fuori da quella classe e verifica che restituisca `This credential's scope is '<scope>' and cannot perform METHOD /path`.

## Dettaglio importante sul caricamento

Il riquadro Upload only indica **Può caricare nuovi file. Non può leggere o eliminare quelli già presenti.** Nel punto di accesso del caricamento, una destinazione attiva con lo stesso nome può essere adottata come nuova versione. Usa un nome file univoco se l'integrazione non deve mai alterare la cronologia delle versioni di un file esistente.

L'accesso effettivo della chiave è l'intersezione fra permesso, superficie scelta, ambito di accesso allo spazio di lavoro o alla cartella, ruolo attuale, condizioni IP e orarie, limiti di utilizzo, regole del piano e blocchi dei contenuti. Full access non aggira nessuno di questi controlli.

Le chiavi non possono essere modificate dopo la creazione. Per restringere o ampliare una credenziale in produzione, duplica le impostazioni disponibili, genera un nuovo segreto, migra il client e revoca la vecchia chiave dopo la verifica.

## Risultato previsto

La chiave scelta esegue la classe di operazioni richiesta, la richiesta di prova fuori da tale classe riceve il messaggio esatto di rifiuto relativo all'ambito e nessuna restrizione viene scambiata per un permesso aggiuntivo.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="Permessi di una chiave API dosya con opzioni di lettura, caricamento e accesso completo per una credenziale a privilegi minimi." width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>Scegli il permesso più limitato e verifica sia le operazioni consentite sia quelle non consentite. <a href="/screenshots/api-key-permission-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Guide correlate

- [Creare e gestire una chiave API](/developers/api-key)
- [Limitare una chiave a una cartella](/developers/api-key-folder-access)
- [Limitare i protocolli](/developers/api-key-protocols)
