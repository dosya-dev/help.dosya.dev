---
{
  "articleId": "hc-cli-json-output",
  "locale": "it",
  "revision": 1,
  "title": "Usare l’output JSON della CLI dosya",
  "summary": "Usa --json per i risultati specifici dei comandi CLI dosya, tieni gli avvisi fuori da stdout ed esamina l’oggetto documentato per ogni comando anziché uno schema unico.",
  "category": "developers",
  "articleSlug": "cli-json-output",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/cli/src/parse-args.ts, apps/cli/src/output.ts, apps/cli/src/commands/whoami.ts e apps/cli/src/commands/config-cmd.ts. Non sono stati eseguiti comandi in produzione.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer"
  ],
  "keywords": [
    "output json CLI",
    "flussi avanzati CLI dosya",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "1758e5edbd8d91a48c892e2b97f47fcdbb7f6c8fd0dfc9b53961b56ea9a568b1"
}
---
Passa `--json` o `-j` per richiedere output JSON formattato su stdout. dosya non racchiude ogni comando in uno schema universale `{ok,data}`: `whoami` restituisce l’oggetto utente, i comandi di elenco mantengono la struttura API e il comando usage crea il proprio rapporto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano come richiedere JSON separando i flussi, salvare lo stato del processo, analizzare la struttura del comando e verificare i campi richiesti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma mostra come richiedere JSON separando i flussi, salvare lo stato del processo, analizzare la struttura del comando e verificare i campi richiesti. <a class="workflow-map-full" href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Verifica che il comando scelto supporti i campi necessari allo script, eseguendolo una volta su dati temporanei o in sola lettura.
- Acquisisci stderr separatamente: avvisi e informazioni di debug restano lì anche in modalità JSON.
- `config get` oscura la chiave API salvata: il suo output JSON è sicuro per la diagnosi, ma non permette di recuperare la credenziale.

## Procedura

1. Esegui una prova in sola lettura, ad esempio `dosya whoami --json`, reindirizzando stdout e stderr in file separati.
2. Salva il codice di uscita prima dell’analisi. Un comando con codice di uscita diverso da zero può lasciare stdout vuoto o incompleto anche se stderr spiega chiaramente l’errore.
3. Analizza la struttura effettiva al livello principale. Per `whoami`, leggi direttamente i campi utente; per `ls`, esamina il contenitore dell’elenco invece di aspettarti le stesse chiavi.
4. Scegli solo i valori necessari con `jq -e`, così lo script segnala un errore se manca un campo. Evita di salvare l’intera risposta dell’account o del file quando basta un ID.
5. Conserva stderr nel registro del processo e l’output JSON di stdout come ricevuta per il sistema. Non unirli mai con `2>&1` prima di passarli a un parser JSON.
6. Verifica il significato del risultato, ad esempio l’ID dello spazio di lavoro desiderato o del file restituito, prima di avviare un comando che dipende da esso.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Panoramica della CLI dosya con riferimenti per l’installazione e comandi per usare l’output JSON." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica della CLI contiene riferimenti per l’installazione e i comandi usati in questa guida. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Un comando eseguito correttamente scrive su stdout un documento JSON valido specifico del comando, mentre avanzamento e avvisi restano su stderr. Lo script controlla sia il codice di uscita sia i campi richiesti.

## Risoluzione dei problemi

**`jq` segnala JSON non valido.** Verifica che stdout e stderr non siano stati uniti, poi controlla il codice di uscita originale.

**Manca un campo presente in un altro comando.** Leggi la struttura dell’output di questo comando: non esiste un contenitore universale dei risultati.

**Il valore della chiave è mascherato.** È previsto per `config get`. Recupera i segreti dall’archivio che li ha forniti, non dall’output diagnostico della CLI.

## Guide correlate

- [Installare la CLI](/developers/cli-install)
- [Trasferire file con la CLI](/developers/cli-transfer)
