---
{
  "articleId": "hc-lightroom-connect-catalog",
  "locale": "it",
  "revision": 1,
  "title": "Collegare un catalogo Lightroom a dosya",
  "summary": "Collega Lightroom Classic con un’approvazione nel browser valida dieci minuti, verifica il codice di otto caratteri, scegli uno spazio di lavoro e conferma l’account salvato.",
  "category": "integrations",
  "articleSlug": "lightroom-connect-catalog",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/api/src/lib/lightroom/connect.ts, apps/web/src/pages/connect/lightroom.tsx, apps/api/src/pages/api/lightroom/connect/decide.ts il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "Lightroom collegare catalogo",
    "configurazione Lightroom Classic",
    "assistenza dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "72158d6b91ddce90cdd97338383e5c21bf679d00ca98be42aaaee5e340d15b9e"
}
---
Il plugin usa un flusso con codice dispositivo perché Lightroom Classic non può ricevere un reindirizzamento del browser. Una richiesta dura 600 secondi, il plugin verifica ogni 3 secondi e l’approvazione web crea una chiave API completa separata per lo spazio di lavoro scelto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" alt="Schema Lightroom in quattro passaggi: scegli Connect in Plug-in Manager e avvia una richiesta di dieci minuti. Accedi come titolare, evitando sessioni impersonate o con chiave. Lascia Lightroom in verifica dell’approvazione, con tre secondi tra i controlli. Leggi Connected as e spazio di lavoro, poi esegui Check connection una volta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Scegli Connect in Plug-in Manager e avvia una richiesta di dieci minuti” e termina con “Leggi Connected as e spazio di lavoro, poi esegui Check connection una volta”. <a class="workflow-map-full" href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. In Lightroom Classic apri **File > Plug-in Manager**, scegli **dosya.dev** e poi **Connect...** nella sezione **dosya account**.
2. Mantieni aperta la finestra di avanzamento **Connect to dosya**. Diventa `Waiting for approval in your browser, code XXXX-XXXX` dopo che dosya crea la richiesta.
3. Nel browser aperto accedi come titolare dell’account. Una sessione impersonata, l’autenticazione con chiave API o un’appartenenza confinata a una cartella non possono approvare la connessione.
4. Conferma che il codice di otto caratteri nel browser corrisponda esattamente a quello di Lightroom, scegli **Pubblica gallerie nello spazio di lavoro** e poi **Consenti**. Scegli **Nega** se la richiesta non è tua.
5. Attendi mentre Lightroom verifica. Errori temporanei di rete o server vengono ritentati fino alla scadenza di 10 minuti; una risposta di limitazione aumenta l’intervallo di 2 secondi, fino a 30 secondi.
6. Conferma **Connected to dosya**, poi leggi `Connected as <user>, workspace <name>`. Usa **Check connection** una volta se ti serve un nuovo controllo del server e dello stato dello spazio.

**Permessi richiesti.** L’approvazione richiede un’appartenenza senza restrizioni allo spazio di lavoro con `upload_files`, `create_folders` e `create_share_links`. La pagina rifiuta anche l’approvazione se l’account ha raggiunto il limite di chiavi API e rimanda a **Impostazioni → Chiavi API**.

**Ricezione sicura.** La prima verifica dopo l’approvazione riceve la chiave in chiaro una sola volta, la salva nell’archivio password di Lightroom e consuma la richiesta. dosya registra la creazione della chiave API e invia lo stesso avviso obbligatorio di integrazione usato per le altre nuove chiavi.

## Risultato previsto

Lightroom indica l’identità e lo spazio di lavoro desiderati come collegati, **Check connection** riesce e il browser indica: torna a Lightroom Classic e chiudi la scheda.

## Guide correlate

- [Creare e gestire chiavi API](/developers/api-key)
- [Scegliere un’app dosya](/account/choose-app)
