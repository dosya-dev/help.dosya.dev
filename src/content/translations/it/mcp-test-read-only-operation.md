---
{
  "articleId": "hc-mcp-test-read-only-operation",
  "locale": "it",
  "revision": 1,
  "title": "Provare un’operazione MCP dosya di sola lettura",
  "summary": "Esegui list_workspaces e list_folder sullo spazio di lavoro vincolato, esamina i campi di paginazione strutturati e verifica che i contenuti non cambino.",
  "category": "developers",
  "articleSlug": "mcp-test-read-only-operation",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verifica locale del codice il 2026-10-14 rispetto a apps/mcp/src/tools/list-folder.ts, apps/mcp/src/tools/simple-tools.ts, apps/mcp/src/tools/paging.ts, apps/mcp/src/tools/result.ts, apps/mcp/src/tools/index.unit.test.ts, apps/mcp/src/index.ts, apps/api/src/mcp-gateway.ts, apps/api/src/lib/plans.ts. Il comportamento in produzione di “Test a read-only Dosya MCP operation” non è stato provato; revisione in attesa di pubblicazione. Controllo mirato il 2026-10-23: verificati listFolder in apps/api/src/mcp-gateway.ts e le chiamate folderListingCore/folderChildrenCore: omettere folder_id risolve un membro confinato all’ancoraggio consentito. Precisati passaggi di elenco e confronto e risultato previsto per quella radice accessibile. Data originale di revisione completa conservata; nessuna chiamata a client esterno o produzione.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "prova operazione MCP sola lettura",
    "dettagli operazioni client MCP",
    "guida di dosya",
    "API spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "c9bb894ebb4bd99f768b83a052ef8c4355cb8a74e238a350d8ea5618306c0d2b"
}
---
Usa una chiamata di elenco per la prima prova MCP. Dimostra autenticazione, confinamento allo spazio di lavoro, output strutturato e sola lettura senza scaricare byte dei file o consumare la quota giornaliera di lettura dei contenuti.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano list_workspaces, elenco della radice dello spazio scelto, campi di paginazione e verifica che i file restino invariati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano list_workspaces, elenco della radice dello spazio scelto, campi di paginazione e verifica che i file restino invariati. <a class="workflow-map-full" href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Nel client MCP collegato chiama `list_workspaces` senza argomenti. Annota `workspace_id` restituito; un’autorizzazione valida elenca solo lo spazio scelto nel consenso OAuth.
2. Chiama `list_folder` con quel `workspace_id` e ometti `folder_id` per richiedere la radice accessibile. Per un membro confinato a una cartella è l’ancoraggio consentito, non l’intera radice dello spazio di lavoro. Ometti anche i valori di paginazione per pagina 1 e 25 voci predefinite.
3. Esamina `structuredContent.entries`. Le righe di cartelle e file includono `kind`, `id`, `name`, `folder_id` e un URL dell’app; i file riportano anche dimensione in byte, tipo MIME e ora di modifica quando disponibili.
4. Leggi `page` e `next_page`. Se `next_page` è un numero, chiama lo stesso strumento con quella pagina; fermati quando è `null`. Un client può richiedere da 1 a 100 voci per pagina.
5. Apri dosya separatamente con lo stesso account e confronta i nomi restituiti con la radice accessibile nello spazio scelto. Per un membro confinato confronta l’ancoraggio consentito. Contenuti nascosti ed eliminati sono esclusi e la connessione non deve rivelare altri spazi o uno Space crittografato da un capo all’altro.
6. Aggiorna l’elenco web e verifica che nessun file, cartella, condivisione o versione sia cambiato. Il server MCP non espone strumenti di modifica e ogni operazione registrata si dichiara di sola lettura e non distruttiva.

`list_folder` usa capacità di richieste API ma non conta come lettura di contenuto. Se provi poi `read_file`, i valori predefiniti attuali sono una finestra di 100.000 caratteri, limite di conversione di 25 MiB e termine di 45 secondi. Il piano gratuito prevede 100 letture di file e 25 conversioni di immagini per giorno UTC; i valori predefiniti a pagamento sono illimitati.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per la prova MCP in sola lettura: panoramica API REST dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per la prova MCP in sola lettura: panoramica API REST dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

`list_workspaces` restituisce lo spazio vincolato e `list_folder` un’istantanea strutturata e paginata della radice accessibile al membro, incluso l’ancoraggio consentito per chi è confinato a una cartella. Un controllo in dosya mostra che l’operazione non ha creato, modificato, condiviso o eliminato nulla.

**Il risultato indica `Not visible to this connection.`** Verifica che l’identificativo appartenga allo spazio scelto nel consenso OAuth e che il membro autenticato abbia ancora accesso.

**Il servizio risulta indisponibile.** Riprova tra poco senza ricollegarti; errori temporanei del gateway producono intenzionalmente `dosya could not be reached just now` invece di invalidare la credenziale.

## Guide correlate

- [Collegare un client MCP](/developers/mcp-connect)
- [Risolvere problemi MCP](/troubleshooting/mcp)
