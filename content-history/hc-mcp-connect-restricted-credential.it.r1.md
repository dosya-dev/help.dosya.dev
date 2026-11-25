---
{
  "articleId": "hc-mcp-connect-restricted-credential",
  "locale": "it",
  "revision": 1,
  "title": "Collegare MCP con una credenziale limitata",
  "summary": "Collega un client IA tramite OAuth dosya, vincolalo a uno spazio di lavoro leggibile, limita i dati facoltativi dell’account e verifica il confine di lettura concesso.",
  "category": "developers",
  "articleSlug": "mcp-connect-restricted-credential",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verifica locale del codice il 2026-10-14 rispetto a apps/web/src/pages/connect/ai.tsx, apps/web/src/pages/profile/ai-apps.tsx, apps/api/src/lib/oauth/consent.ts, apps/api/src/pages/api/oauth/consent.ts, apps/api/src/lib/oauth/server.ts, apps/api/src/mcp-principal.ts, apps/api/src/mcp-gateway.ts, apps/mcp/src/tools/index.ts. Il comportamento in produzione di “Connect MCP with a restricted credential” non è stato provato; revisione in attesa di pubblicazione.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "collegare MCP credenziale limitata",
    "dettagli operazioni client MCP",
    "guida di dosya",
    "API spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "1370e546737330a0c4ccf8e93f7416da4f1d05ee5ec05a1fc5d4a00e2e37f7c7"
}
---
MCP dosya usa OAuth anziché una chiave API incollata. L’autorizzazione risultante è vincolata a uno spazio di lavoro leggibile, richiede accesso in lettura ai file e non può modificare, condividere o eliminare contenuti archiviati.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano l’inserimento dell’URL MCP dosya, la scelta di uno spazio leggibile, il limite ai dati facoltativi e il consenso OAuth." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano l’inserimento dell’URL MCP dosya, la scelta di uno spazio leggibile, il limite ai dati facoltativi e il consenso OAuth. <a class="workflow-map-full" href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Nel client MCP aggiungi l’URL del server `https://mcp.dosya.dev/mcp`. Segui l’accesso nel browser aperto dal client; non creare né incollare una chiave API `dos_…`, perché dosya rifiuta chiavi API e token mobile come credenziali MCP.
2. Nella schermata di consenso controlla app richiedente e destinazione. Un callback riconosciuto mostra **Verificato**; un client locale avverte che l’accesso va a un’app sul computer, mentre ogni altra app autoregistrata mostra **Not verified** e il proprio host di reindirizzamento.
3. In **Spazio di lavoro accessibile in lettura**, scegli l’unico spazio di lavoro necessario. Gli spazi crittografati da un capo all’altro sono esclusi perché dosya non può decifrarne i file; la versione attuale non offre autorizzazioni MCP a livello di cartella.
4. Mantieni il permesso obbligatorio **Find and read files in _workspace_**. Deseleziona l’opzione facoltativa **Lettura del piano e dello spazio di archiviazione** a meno che il client non richieda `get_account_info`; selezionarla aggiunge `account.read` all’ambito obbligatorio `files.read`.
5. Scegli **Allow _app_** prima che la richiesta di consenso scada dopo dieci minuti. **Nega** restituisce il controllo senza creare un’autorizzazione e una richiesta scaduta mostra `This request expired. Go back to your AI app and connect again.`
6. Torna al client ed esegui `list_workspaces`. Il risultato strutturato dovrebbe nominare solo lo spazio scelto nel consenso, dimostrando che la connessione non può elencare altri spazi di lavoro o il Vault.

Il token di accesso OAuth resta nel client MCP. La pagina di consenso dosya non rivela mai un segreto riutilizzabile da conservare manualmente e gli ambiti sconosciuti inviati dal client vengono scartati, non concessi.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per la connessione MCP limitata: panoramica API REST dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per la connessione MCP limitata: panoramica API REST dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il client si collega alla risorsa MCP dosya con `files.read`, vede un solo spazio di lavoro non crittografato scelto e non può eseguire modifiche. `get_account_info` funziona solo se è stato concesso **Lettura del piano e dello spazio di archiviazione**.

**Nessuno spazio di lavoro disponibile.** La pagina di consenso indica `You have no workspace this app can read. End-to-end encrypted Spaces cannot be connected.` Entra in uno spazio standard o creane uno prima di ripartire dal client IA.

**Il callback non è familiare.** Scegli **Nega**. Riparti solo da un client e una destinazione di reindirizzamento riconosciuti.

## Guide correlate

- [Collegare un client MCP](/developers/mcp-connect)
- [Risolvere problemi MCP](/troubleshooting/mcp)
