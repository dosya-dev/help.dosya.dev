---
{
  "articleId": "hc-cli-handle-exit-codes",
  "locale": "it",
  "revision": 2,
  "title": "Gestire i codici di uscita della CLI dosya",
  "summary": "Gestisci il flusso degli script in base ai codici di uscita della CLI dosya, conserva stderr e distingui i casi di utilizzo, autenticazione, rete, permessi, esecuzione parziale e manutenzione.",
  "category": "developers",
  "articleSlug": "cli-handle-exit-codes",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Verificato localmente il 2026-12-11 rispetto a apps/cli/src/index.ts, apps/cli/src/output.ts, apps/cli/src/errors.ts, apps/cli/src/sync/outcome.ts, apps/cli/src/commands/sync.ts, apps/cli/src/commands/verify.ts e apps/cli/src/commands/upload.ts per la CLI 1.2.0. Non sono stati eseguiti comandi in produzione.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "gestire codici uscita CLI",
    "dettagli automazione CLI dosya",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "633692c4c2bc62297d578cb2148c84cd60fc997730da23a9f4d96ea8cd700e1f"
}
---
La CLI dosya usa codici di uscita stabili per l’automazione: 0 per successo, 1 per errore generico, 2 per utilizzo, 3 per autenticazione, 4 per rete, 5 per accesso negato, 6 per esecuzione parziale e 75 per manutenzione. I codici di uscita per segnale restano 130 per SIGINT e 143 per SIGTERM. Il codice 6 è arrivato con la CLI 1.2.0; per controllare la tua versione esegui `dosya --version`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" alt="Quattro riquadri mostrano l’acquisizione di flussi e stato, la distinzione tra un’esecuzione parziale con uscita 6 e un errore con uscita 1, la classificazione degli errori d’uso o autenticazione e la riprogrammazione della manutenzione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma illustra la raccolta dei flussi e dello stato, la distinzione tra un’esecuzione parziale (uscita 6) e una non riuscita (uscita 1), la classificazione degli errori di utilizzo o autenticazione e la riprogrammazione della manutenzione. <a class="workflow-map-full" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Acquisisci stdout, stderr e `$?` separatamente. Il testo ordinario e il JSON usano stdout; diagnostica, avvisi, output di debug e avanzamento usano stderr.
- Decidi per quali categorie il processo può riprovare. Gli errori di autenticazione e permesso richiedono una correzione, non tentativi ripetuti ravvicinati.
- Una risposta 503 con codice `surface_disabled` corrisponde direttamente al codice di uscita 75 per manutenzione.

## Procedura

1. Esegui il comando senza passare stdout direttamente a un altro processo; prima conserva entrambi i flussi e il codice di uscita originale.
2. Considera il codice 0 come un comando riuscito. Considera il 6 un risultato parziale: `dosya sync run` ha svolto una parte del lavoro ma alcuni file non sono riusciti o alcune eliminazioni sono state trattenute, oppure `dosya verify` ha trovato file mancanti o diversi. Esegui di nuovo lo stesso comando, oppure leggi il suo output `--json` per sapere quali file sono coinvolti. Un `dosya upload` ricorsivo termina ancora con 1 se un file non è riuscito; con `--json` la sua ricevuta elenca i file caricati e quelli non riusciti.
3. Associa 2 a sintassi o argomenti non validi, 3 a una credenziale assente o rifiutata e 5 a un chiamante autenticato senza permesso.
4. Associa 4 a un errore di trasporto o connessione. Riprova un numero limitato di volte solo se è sicuro ripetere il comando.
5. Associa 75 alla manutenzione temporanea, incluso `surface_disabled`. Riprogramma dopo un intervallo approvato da un operatore, senza considerarlo un errore permanente di configurazione.
6. Registra stderr e il codice numerico. Mantieni 130 e 143 come annullamenti, così lo scheduler non classifica un processo interrotto come errore dell’applicazione.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Panoramica CLI dosya con riferimenti di installazione e comandi per gestire i codici di uscita." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica della CLI fornisce riferimenti per l’installazione e i comandi usati nella guida alla gestione dei codici di uscita della CLI dosya. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L’automazione sceglie il percorso in base al codice numerico originale, conserva la diagnostica leggibile da stderr e non analizza il messaggio di errore per indovinare se si tratta di utilizzo, autenticazione, rete, accesso negato o manutenzione.

## Risoluzione dei problemi

**Una pipeline riporta lo stato del parser.** Salva il codice del processo dosya prima di invocare `jq`, oppure abilita esplicitamente la gestione dello stato della pipeline nella shell.

**Il codice di uscita 1 fornisce pochi dettagli.** Controlla stderr: il codice 1 indica errori generici che non rientrano in un codice più specifico. Per `dosya sync run`, il codice 1 significa che nessuna delle operazioni previste è stata eseguita, mentre il 6 significa che una parte lo è stata.

**Un processo ha considerato riuscita un’uscita 6.** Il codice 6 non indica mai un successo. Uno scheduler che controlla solo i valori diversi da zero lo intercetta già; uno che controlla solo il valore 1 non lo vede.

**Un nuovo tentativo potrebbe modificare i dati due volte.** Verifica prima lo stato remoto. Il codice identifica il tipo di errore, non se il server ha applicato la modifica prima della fine della connessione.

## Guide correlate

- [Autenticare la CLI dosya](/developers/cli-authenticate)
- [Usare l’output JSON della CLI](/developers/cli-json-output)
- [Eseguire la copia di sicurezza di una cartella con la CLI dosya](/developers/cli-backup-folder)
