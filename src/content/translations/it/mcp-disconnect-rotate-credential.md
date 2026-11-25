---
{
  "articleId": "hc-mcp-disconnect-rotate-credential",
  "locale": "it",
  "revision": 3,
  "title": "Disconnettere MCP e sostituirne la credenziale",
  "summary": "Revoca un'autorizzazione OAuth MCP da App IA collegate, attendi che scada il breve periodo di validità della cache di convalida e riconnetti in sicurezza con una nuova autorizzazione.",
  "category": "developers",
  "articleSlug": "mcp-disconnect-rotate-credential",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/profile/ai-apps.tsx, apps/api/src/pages/api/me/ai-connections/[id].ts, apps/api/src/lib/oauth/token-cache.ts, apps/mcp/src/tools/result.ts, apps/api/src/lib/oauth/connections.ts. Il comportamento in produzione per “Disconnettere MCP e sostituirne la credenziale” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "MCP disconnettere sostituire credenziale",
    "dettagli operazioni client MCP",
    "guida di dosya",
    "API spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "05147ff912aefe719ec74ba54930640bf6b47e10fa9aa6218bcea38f4ae33cd7"
}
---
Una connessione MCP è un'autorizzazione OAuth, non una chiave API. Rimuovere una voce locale del client non revoca l'accesso a dosya; usa **App IA collegate** per invalidare l'autorizzazione sul server, poi riconnetti se l'integrazione deve continuare.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la ricerca della riga Connected AI apps esatta, la disconnessione OAuth, l'attesa della scadenza della cache di convalida e la riconnessione con nuovo consenso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano la ricerca della riga Connected AI apps esatta, la disconnessione OAuth, l'attesa della scadenza della cache di convalida e la riconnessione con nuovo consenso. <a class="workflow-map-full" href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Impostazioni → App IA collegate** in una sessione browser interattiva. Le chiavi API e le app IA connesse non possono elencare o gestire queste autorizzazioni per tuo conto.
2. Individua la riga tramite nome del client, nome dello spazio di lavoro, durata della connessione ed etichette di ambito come **Lettura dei file** o **Piano e spazio di archiviazione**. Ogni riga rappresenta un'autorizzazione vincolata a uno spazio di lavoro.
3. Interrompi il lavoro in corso nel client IA, poi scegli **Scollega** sulla riga esatta. dosya revoca l'autorizzazione e mostra **App scollegata** con `_client_ can no longer read _workspace_.`
4. Attendi fino a 60 secondi prima di provare il token revocato. Un worker che lo ha convalidato di recente può usare la convalida nella cache finché la voce di un minuto non scade; dopo, una chiamata allo strumento restituisce `This connection is not authenticated. Sign in to dosya again to reconnect.`
5. Se serve ancora l'accesso, avvia una nuova connessione dal client MCP usando `https://mcp.dosya.dev/mcp`. Scegli di nuovo lo spazio di lavoro desiderato e l'eventuale ambito dell'account; non esiste un'operazione di sostituzione sul posto.
6. Esegui `list_workspaces` tramite la nuova connessione, poi riprova quella vecchia dopo l'intervallo della cache. La nuova autorizzazione dovrebbe elencare lo spazio di lavoro scelto mentre quella revocata resta non autenticata.

La disconnessione è reversibile solo fornendo un nuovo consenso. Non elimina file né cambia altre chiavi API, ma la vecchia autorizzazione OAuth non può essere ripristinata.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per “Disconnettere MCP e sostituirne la credenziale”: panoramica API REST di dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Disconnettere MCP e sostituirne la credenziale”: panoramica API REST di dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L'autorizzazione scelta scompare da **App IA collegate** e smette di autorizzare chiamate MCP entro l'intervallo della cache di convalida. La connessione sostitutiva ha un'autorizzazione distinta con spazio di lavoro e ambiti scelti di nuovo.

**Impossibile scollegare.** significa che dosya non ha potuto revocare l'autorizzazione in quel momento. Lascia fermo il client, ricarica **App IA collegate** e riprova solo se la riga è ancora presente.

**Il vecchio client funziona ancora brevemente.** Attendi tutti i 60 secondi prima di considerare fallita la revoca; l'implementazione memorizza intenzionalmente per un minuto la convalida riuscita del token.

## Guide correlate

- [Collegare un client MCP](/developers/mcp-connect)
- [Risolvere problemi MCP](/troubleshooting/mcp)
