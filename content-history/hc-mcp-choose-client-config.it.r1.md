---
{
  "articleId": "hc-mcp-choose-client-config",
  "locale": "it",
  "revision": 1,
  "title": "Scegliere una configurazione client MCP dosya",
  "summary": "Scegli un client MCP remoto con OAuth, aggiungi l'URL del connettore dosya, approva uno spazio di lavoro e verifica gli strumenti per file di sola lettura senza chiavi API.",
  "category": "developers",
  "articleSlug": "mcp-choose-client-config",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente il 2026-10-15 rispetto a src/lib/mcp-integration.ts, src/lib/mcp-integration.unit.test.ts, apps/web/src/pages/profile/ai-apps.tsx, apps/mcp/src/index.ts, apps/mcp/src/server.ts, apps/mcp/src/tools/index.ts, apps/api/src/mcp-gateway.ts, apps/api/src/middleware.ts e apps/api/src/lib/oauth/token-shape.ts. OAuth in produzione non è stato autorizzato.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "MCP scegliere configurazione client",
    "dettagli operazioni client MCP",
    "guida di dosya",
    "API spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b307e7b022330179a0e05a6c90daf5404c0b001b766f9237376bd70e41f8b889"
}
---
dosya MCP è un connettore OAuth remoto ospitato su `https://mcp.dosya.dev/mcp`. Non è un server stdio locale e non accetta nella configurazione client una chiave API REST dosya, un segreto client o un comando shell.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la scelta di un client OAuth remoto, l'inserimento dell'unico URL MCP, l'approvazione di uno spazio di lavoro e una ricerca di prova in sola lettura." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma mostra la scelta di un client OAuth remoto, l'inserimento dell'unico URL MCP, l'approvazione di uno spazio di lavoro e una ricerca di prova in sola lettura. <a class="workflow-map-full" href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Scegli un client che supporti server MCP HTTP remoti e OAuth. Claude offre **Settings → Connectors → Add custom connector**. ChatGPT usa connettori o app personalizzati dopo l'attivazione della modalità sviluppatore, secondo la disponibilità del piano.
- L'autorizzazione vincola alla connessione uno spazio di lavoro dosya.
- Il connettore offre nove strumenti di sola lettura. Le operazioni di base sui file usano `files.read`; le informazioni sull'account richiedono l'autorizzazione aggiuntiva separata `account.read`.

## Passaggi

1. Apri le impostazioni dei connettori del client. Se accetta solo un comando locale, un eseguibile stdio o un token Bearer statico, scegli invece un client remoto con OAuth.
2. Aggiungi un connettore personalizzato il cui URL server sia esattamente `https://mcp.dosya.dev/mcp`. Lascia vuoti i campi per chiave API, segreto client, comando e ambiente.
3. Avvia il flusso OAuth, accedi a dosya, esamina gli ambiti richiesti e scegli lo spazio di lavoro desiderato. Non autorizzarne uno solo perché comodo senza controllarne il nome.
4. Torna al client e verifica che il connettore risulti connesso. Se mostra gli strumenti disponibili, verifica quelli di sola lettura previsti prima di condividere contesto con un modello.
5. Esegui un elenco di file o una ricerca a basso impatto. Verifica che i risultati appartengano allo spazio vincolato e che non siano offerti strumenti per creare, rinominare, spostare, caricare, condividere o eliminare.
6. Richiedi informazioni sull'account solo quando servono e approva consapevolmente l'autorizzazione aggiuntiva `account.read`. Rimuovi e riconnetti il connettore per cambiare lo spazio di lavoro associato.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Panoramica sviluppatori dosya con accessi API e SDK per scegliere una configurazione client MCP dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica sviluppatori offre gli accessi API e SDK citati in “Scegliere una configurazione client MCP dosya”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il client completa OAuth remoto, elenca gli strumenti di sola lettura dosya e restituisce dati solo dallo spazio di lavoro approvato durante la connessione. Nessuna chiave API REST compare nella configurazione client.

## Risoluzione dei problemi

**Il client chiede un comando o pacchetto stdio.** Non supporta il formato del connettore remoto dosya; usa un client con MCP HTTP remoto e OAuth.

**L'autenticazione API REST fallisce all'URL MCP.** Rimuovi la chiave API. I token MCP sono vincolati al destinatario `mcp.dosya.dev` e il middleware API REST li rifiuta nella direzione opposta.

**Appare lo spazio di lavoro sbagliato.** Disconnetti e autorizza di nuovo, scegliendo quello corretto durante OAuth. Un argomento dello strumento non può uscire dall'autorizzazione vincolata.

## Guide correlate

- [Collegare un client MCP](/developers/mcp-connect)
- [Risolvere problemi MCP](/troubleshooting/mcp)
