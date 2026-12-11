---
{
  "articleId": "hc-cli-verify-scheduled-job",
  "locale": "it",
  "revision": 2,
  "title": "Verificare un processo CLI pianificato",
  "summary": "Esegui un processo CLI dosya con percorsi, segreto e spazio di lavoro espliciti; conserva JSON e codice di uscita, poi verifica il risultato remoto prima di dichiararlo riuscito.",
  "category": "developers",
  "articleSlug": "cli-verify-scheduled-job",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Verificato localmente il 2026-12-11 rispetto a apps/cli/src/index.ts, apps/cli/src/output.ts, apps/cli/src/commands/verify.ts, apps/cli/src/commands/sync.ts e apps/cli/src/sync/outcome.ts per la CLI 1.2.0. Non sono stati eseguiti comandi in produzione.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "verificare processo CLI pianificato",
    "dettagli automazione CLI dosya",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "45c782892780da9a3050e8b59bd4cdb2b4654101372d9005e49838fc423fbf0b"
}
---
Gli scheduler forniscono un ambiente essenziale e possono avviare i processi da una directory inattesa. Un processo dosya affidabile usa percorsi assoluti, credenziali isolate in modo esplicito, output strutturato e una lettura separata per la verifica.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" alt="Quattro riquadri mostrano registrazione del contesto dello scheduler, verifica di identità e spazio di lavoro, classificazione del codice di uscita originale e controllo dello stato remoto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma illustra la registrazione del contesto dello scheduler, la verifica di identità e spazio di lavoro, la classificazione del codice di uscita originale e il controllo dello stato remoto. <a class="workflow-map-full" href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Usa il percorso assoluto del binario CLI e dell’input locale. Il timeout predefinito delle richieste è di 30 secondi; imposta un valore positivo per `--timeout` solo se l’operazione richiede un limite diverso.
- Fornisci `DOSYA_API_KEY` dallo scheduler o assegna un `XDG_CONFIG_HOME` privato; non esiste un’opzione `--profile`.
- Specifica e verifica lo spazio di lavoro desiderato prima di modificare dati.

## Procedura

1. All’avvio registra ora UTC, versione CLI, percorso assoluto dell’eseguibile, nome non segreto del processo e spazio di lavoro atteso. Non registrare il segreto né l’intero ambiente.
2. Esegui `whoami --json` con la credenziale pianificata e rifiuta un account inatteso. Conferma lo spazio di lavoro di destinazione con una lettura esplicita.
3. Esegui il comando operativo con percorsi assoluti, `--json` e il timeout approvato. Reindirizza stdout e stderr in file protetti separati.
4. Salva il codice di uscita originale. Classifica 3 come autenticazione, 4 come rete, 5 come accesso negato, 6 come esecuzione parziale, 75 come manutenzione e 130 o 143 come annullamento; riprova solo operazioni sicure da ripetere.
5. Analizza la ricevuta specifica del comando ed estrai l’ID della risorsa. Controlla gli errori parziali delle operazioni collettive senza presumere un successo generico.
6. Esegui una verifica remota in sola lettura. Per il caricamento o la sincronizzazione di una cartella locale, esegui `dosya verify <local-folder> <ws_id:remote/path> --json` e pretendi l’uscita 0; per una singola risorsa, controlla ID, elemento superiore, nome, dimensione o stato di eliminazione. Segna la pianificazione come riuscita solo se questa condizione finale corrisponde.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Panoramica CLI dosya con riferimenti di installazione e comandi per verificare un processo CLI pianificato." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica CLI fornisce riferimenti per installazione e comandi usati nella guida alla verifica di un processo CLI pianificato. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Lo scheduler registra identità, ricevuta del comando, codice di uscita e condizione remota verificata in sola lettura. Un codice di uscita locale pari a zero senza lo stato remoto atteso non basta a considerare riuscita l’esecuzione.

## Risoluzione dei problemi

**Funziona in modo interattivo ma non in pianificazione.** Confronta percorso dell’eseguibile, directory di lavoro, radice XDG, inserimento del segreto e accesso alla rete.

**Il processo supera il timeout.** Aumenta un valore positivo di `--timeout` solo se verifichi che l’operazione e la scadenza dello scheduler lo consentano.

**Codice di uscita 4 durante una modifica.** Leggi lo stato remoto prima di riprovare. Un errore di trasporto non prova che il server abbia rifiutato la scrittura.

**`dosya verify` termina con 6.** Le liste `missing` e `different` indicano i file che non sono ancora al sicuro su dosya. Ripeti il caricamento o la sincronizzazione, poi esegui di nuovo la verifica. Un file nella lista `size_only` non è ancora stato sottoposto a hash da dosya; aggiungi `--strict` se il processo deve considerarlo un errore.

## Guide correlate

- [Autenticare la CLI dosya](/developers/cli-authenticate)
- [Usare l’output JSON della CLI](/developers/cli-json-output)
- [Eseguire la copia di sicurezza di una cartella con la CLI dosya](/developers/cli-backup-folder)
