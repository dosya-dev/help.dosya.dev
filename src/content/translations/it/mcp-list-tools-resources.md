---
{
  "articleId": "hc-mcp-list-tools-resources",
  "locale": "it",
  "revision": 1,
  "title": "Elencare strumenti e risorse MCP dosya",
  "summary": "Esamina i nove strumenti MCP dosya di sola lettura, i relativi schemi e ambiti richiesti e scopri perché il server non pubblica attualmente risorse MCP.",
  "category": "developers",
  "articleSlug": "mcp-list-tools-resources",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verifica locale del codice il 2026-10-14 rispetto a apps/mcp/src/server.ts, apps/mcp/src/tools/index.ts, apps/mcp/src/tools/simple-tools.ts, apps/mcp/src/tools/list-folder.ts, apps/mcp/src/tools/search-files.ts, apps/mcp/src/tools/read-file.ts, apps/mcp/src/tools/research.ts, apps/mcp/src/tools/paging.ts, apps/mcp/src/index.ts, apps/api/src/mcp-gateway.ts. Il comportamento in produzione di “List Dosya MCP tools and resources” non è stato provato; revisione in attesa di pubblicazione.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "elencare strumenti e risorse MCP",
    "dettagli operazioni client MCP",
    "guida di dosya",
    "API spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "172b56858dbb989f31d17305bf044de2a1eed10a93473d5efc5afdd63f72bbfd"
}
---
dosya pubblica attualmente strumenti MCP, non oggetti risorsa MCP. L’URL della risorsa protetta `https://mcp.dosya.dev/mcp` identifica il destinatario OAuth; non implica che `resources/list` contenga file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano aggiornamento delle capacità MCP dosya, controllo dei nove nomi, annotazioni di sola lettura e assenza di risorse MCP pubblicate." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano aggiornamento delle capacità MCP dosya, controllo dei nove nomi, annotazioni di sola lettura e assenza di risorse MCP pubblicate. <a class="workflow-map-full" href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri il server dosya collegato nel client MCP e aggiorna le capacità. Verifica che il server si identifichi come **dosya** e che la connessione sia autenticata con l’accesso obbligatorio `files.read`.
2. Controlla gli strumenti principali di navigazione: `list_workspaces`, `list_folder`, `search_files` e `get_file_info`. `list_folder` accetta l’omissione di `folder_id` per il livello principale e un `workspace_id` facoltativo restituito da `list_workspaces`.
3. Controlla gli strumenti per i contenuti: `read_file` e `get_download_link`. `read_file` restituisce testo limitato con cursore di continuazione; `get_download_link` crea un nuovo URL bearer valido cinque minuti, quindi è di sola lettura ma non idempotente.
4. Controlla `get_account_info`. È l’unico strumento attuale che richiede `account.read` facoltativo; il client può chiedere un ambito OAuth se non era stato concesso inizialmente.
5. Controlla gli adattatori di ricerca `search` e `fetch`. Espongono ricerca per nome e testo dei documenti nei formati richiesti dai client di ricerca; non aggiungono scrittura oltre a `search_files` e `read_file`.
6. Esamina annotazioni e vista risorse. Tutti e nove dichiarano `readOnlyHint: true` e `destructiveHint: false`; una vista delle risorse MCP vuota o non supportata è prevista perché il server non registra risorse.

Gli elenchi predefiniti sono limitati. `list_folder` restituisce normalmente 25 voci combinate e ne accetta al massimo 100. `search_files` pagina cartelle e file separatamente: il valore predefinito è fino a 25 cartelle più 25 file e il massimo è 100 più 100.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per strumenti e risorse MCP dosya: panoramica API REST con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per strumenti e risorse MCP dosya: panoramica API REST con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il client mostra nove strumenti dosya con schemi di input e annotazioni di sola lettura. Nessuno strumento modifica i dati e l’assenza di oggetti risorsa MCP è riconosciuta come scelta attuale del server, non come errore di connessione.

**Manca uno strumento.** Aggiorna la definizione del server o ricollega il client. Se fallisce solo `get_account_info`, concedi **Lettura del piano e dello spazio di archiviazione** invece di sostituire alla cieca l’intera connessione.

**I file non appaiono in Resources.** Usa `list_folder` o `search_files`; in questa versione i file dosya vengono restituiti tramite strumenti.

## Guide correlate

- [Collegare un client MCP](/developers/mcp-connect)
- [Risolvere problemi MCP](/troubleshooting/mcp)
