---
{
  "articleId": "hc-cli-handle-exit-codes",
  "locale": "it",
  "revision": 1,
  "title": "Gestire i codici di uscita della CLI dosya",
  "summary": "Gestisci il flusso degli script in base ai codici di uscita della CLI dosya, conserva stderr e distingui errori di utilizzo, autenticazione, rete, permessi e manutenzione.",
  "category": "developers",
  "articleSlug": "cli-handle-exit-codes",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/cli/src/index.ts, apps/cli/src/output.ts, apps/cli/src/errors.ts, apps/cli/src/client.ts, apps/cli/src/commands/rm.ts, apps/cli/src/commands/mv.ts, apps/cli/src/commands/download.ts e apps/cli/src/commands/sync.ts. Non sono stati eseguiti comandi in produzione.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "gestire codici uscita CLI",
    "dettagli automazione CLI dosya",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b7330c2bfd19550370d46d3a48f6924867223838f6b151ec34d2cf6544cde19"
}
---
La CLI dosya usa codici di uscita stabili per l’automazione: 0 per successo, 1 per errore generico, 2 per utilizzo, 3 per autenticazione, 4 per rete, 5 per accesso negato e 75 per manutenzione. I codici di uscita per segnale restano 130 per SIGINT e 143 per SIGTERM.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano l’acquisizione di flussi e stato, l’analisi di un risultato collettivo con --json e uscita 1, la classificazione degli errori d’uso o autenticazione e la riprogrammazione della manutenzione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma illustra la raccolta dei flussi e dello stato, l’analisi del JSON collettivo specifico del comando prodotto da un’esecuzione `--json` che termina con il codice 1 in caso di errore parziale, la classificazione degli errori di utilizzo o autenticazione e la riprogrammazione della manutenzione. <a class="workflow-map-full" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Acquisisci stdout, stderr e `$?` separatamente. Il testo ordinario e il JSON usano stdout; diagnostica, avvisi, output di debug e avanzamento usano stderr.
- Decidi per quali categorie il processo può riprovare. Gli errori di autenticazione e permesso richiedono una correzione, non tentativi ripetuti ravvicinati.
- Una risposta 503 con codice `surface_disabled` corrisponde direttamente al codice di uscita 75 per manutenzione.

## Procedura

1. Esegui il comando senza passare stdout direttamente a un altro processo; prima conserva entrambi i flussi e il codice di uscita originale.
2. Considera il codice 0 come un comando riuscito. Se un comando collettivo è stato avviato con `--json`, uno o più elementi non riusciti producono normalmente JSON specifico del comando e il codice di uscita 1; analizza il risultato per conservare il conteggio dei successi e i dettagli degli errori.
3. Associa 2 a sintassi o argomenti non validi, 3 a una credenziale assente o rifiutata e 5 a un chiamante autenticato senza permesso.
4. Associa 4 a un errore di trasporto o connessione. Riprova un numero limitato di volte solo se è sicuro ripetere il comando.
5. Associa 75 alla manutenzione temporanea, incluso `surface_disabled`. Riprogramma dopo un intervallo approvato da un operatore, senza considerarlo un errore permanente di configurazione.
6. Registra stderr e il codice numerico. Mantieni 130 e 143 come annullamenti, così lo scheduler non classifica un processo interrotto come errore dell’applicazione.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Panoramica CLI dosya con riferimenti di installazione e comandi per gestire i codici di uscita." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica della CLI fornisce riferimenti per l’installazione e i comandi usati nella guida alla gestione dei codici di uscita della CLI dosya. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L’automazione sceglie il percorso in base al codice numerico originale, conserva la diagnostica leggibile da stderr e non analizza il messaggio di errore per indovinare se si tratta di utilizzo, autenticazione, rete, accesso negato o manutenzione.

## Risoluzione dei problemi

**Una pipeline riporta lo stato del parser.** Salva il codice del processo dosya prima di invocare `jq`, oppure abilita esplicitamente la gestione dello stato della pipeline nella shell.

**Il codice di uscita 1 fornisce pochi dettagli.** Controlla stderr: il codice 1 indica errori generici che non rientrano in un codice più specifico.

**Un nuovo tentativo potrebbe modificare i dati due volte.** Verifica prima lo stato remoto. Il codice identifica il tipo di errore, non se il server ha applicato la modifica prima della fine della connessione.

## Guide correlate

- [Autenticare la CLI dosya](/developers/cli-authenticate)
- [Usare l’output JSON della CLI](/developers/cli-json-output)
