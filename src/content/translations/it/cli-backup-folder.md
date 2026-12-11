---
{
  "articleId": "hc-cli-backup-folder",
  "locale": "it",
  "revision": 1,
  "title": "Eseguire la copia di sicurezza di una cartella con la CLI dosya",
  "summary": "Configura una coppia di sincronizzazione che si limita a caricare, eseguila a intervalli pianificati, leggi codice di uscita e risultato JSON e verifica la copia con dosya verify.",
  "category": "developers",
  "articleSlug": "cli-backup-folder",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Verificato localmente il 2026-12-11 rispetto a apps/cli/src/commands/sync.ts, apps/cli/src/commands/verify.ts, apps/cli/src/sync/outcome.ts, apps/cli/src/sync/engine.ts, apps/cli/src/compare.ts e apps/cli/tests/unit/backup-ready-2026-12-11.test.ts per la CLI 1.2.0. Non sono stati eseguiti comandi in produzione.",
  "related": [
    "hc-api-key-backup",
    "hc-cli-handle-exit-codes",
    "hc-cli-verify-scheduled-job",
    "hc-cli-upload-directory"
  ],
  "keywords": [
    "copia di sicurezza CLI dosya",
    "backup pianificato",
    "sincronizzazione push-safe",
    "dosya verify",
    "backup cron archiviazione cloud",
    "assistenza dosya"
  ],
  "sourceRevision": 1,
  "sourceHash": "5a1e575ad1640a918cd3f26b816d6c9f5dce91b0dc62e5dea0252fd7622dea8e"
}
---
Con la CLI dosya puoi mantenere a intervalli regolari una copia esterna di una cartella. La configurazione qui sotto usa una coppia di sincronizzazione in modalità **push-safe**, che carica i file nuovi e modificati senza eliminare mai nulla su dosya, e poi controlla la copia con `dosya verify`. Serve la CLI 1.2.0 o successiva; per controllarlo esegui `dosya --version`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" alt="Quattro riquadri mostrano l'aggiunta di una coppia di sincronizzazione push-safe, la pianificazione di dosya sync run, la lettura dei codici di uscita 0, 6 e 1 e la verifica della copia con dosya verify." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma illustra l'aggiunta di una coppia push-safe, la pianificazione dell'esecuzione, la lettura del codice di uscita e la verifica della copia con <code>dosya verify</code>. <a class="workflow-map-full" href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Sulla macchina che contiene la cartella, accedi alla CLI con una [chiave API Copia di sicurezza](/developers/api-key-backup). Può caricare e controllare i file, ma non eliminarli né condividerli.
- Scegli la cartella di destinazione su dosya, per esempio `ws_example:Backups/Archive`. La coppia copia al suo interno il contenuto della cartella locale.
- Decidi ogni quanto deve girare il processo. Un'esecuzione notturna va bene per la maggior parte delle cartelle; la prima dura di più perché tutti i file sono nuovi.

## Passaggi

1. Aggiungi la coppia con `dosya sync add ~/Archive ws_example:Backups/Archive --mode push-safe`, poi annota l'ID della coppia mostrato da `dosya sync list`.
2. Esegui `dosya sync run --dry-run` per vedere il piano, poi lancia `dosya sync run` una volta a mano e aspetta che finisca il primo caricamento.
3. Pianifica `dosya sync run --json` con cron, launchd o Utilità di pianificazione, usando il percorso assoluto del binario `dosya` e salvando stdout in un file di log.
4. Fai reagire il processo al codice di uscita: 0 significa che tutto è stato caricato, 6 che una parte dell'esecuzione non è riuscita e va ripetuta, 1 che non è stato possibile fare nulla.
5. Esegui `dosya verify --pair <pair-id>` dopo la prima esecuzione completa e poi una volta a settimana, per confrontare tramite SHA-256 ogni file locale con la copia su dosya.
6. Se verify termina con 6, la copia di sicurezza è incompleta: esegui di nuovo `dosya sync run` e ripeti la verifica finché non termina con 0.

## Esempi di pianificazione

Su Linux o macOS con cron, un'esecuzione notturna alle 02:30 ha questo aspetto:

```sh
30 2 * * * /usr/local/bin/dosya sync run --json >> "$HOME/dosya-backup.log" 2>> "$HOME/dosya-backup.err"; echo "exit $?" >> "$HOME/dosya-backup.log"
```

Su macOS, launchd può eseguire lo stesso comando da un LaunchAgent con `StartCalendarInterval`. Su Windows, Utilità di pianificazione può avviare `dosya.exe sync run --json` e registrare l'ultimo risultato dell'attività, che corrisponde al codice di uscita.

## Cosa fa push-safe

Una coppia push-safe carica i file nuovi in locale e carica un file modificato come nuova versione della copia su dosya. Non elimina, rinomina o sposta mai nulla su dosya, quindi un file che elimini o rinomini in locale resta nella copia con il vecchio nome. Un file eliminato su dosya da un'altra persona viene caricato di nuovo all'esecuzione successiva, purché la sua cartella esista ancora; se è stata rimossa l'intera cartella, l'esecuzione segnala quei file invece di ricreare la cartella. Se vuoi replicare anche le eliminazioni locali, ti serve la modalità **push**, che richiede una chiave in grado di eliminare.

Quando aggiungi la coppia, usa `--exclude '<glob>'` oppure un file `.dosyaignore` nella cartella per escludere cache e file temporanei. Aggiungi `--one-file-system` se la cartella è un intero disco, così le unità montate e le cartelle di sistema vengono saltate.

## Leggere il risultato

Con `--json`, l'esecuzione stampa un oggetto per ogni coppia. Il suo `status` vale `ok`, `partial` o `failed`, `failures` elenca ogni problema con il motivo indicato dal server e `files` elenca ogni azione prevista con il relativo percorso e `done` o `failed`. Per elencare i file che non sono arrivati:

```sh
jq -r '.[].files[] | select(.status=="failed") | .path' run.json
```

`dosya verify` classifica i file come identici, con sola dimensione uguale (dosya non ha ancora calcolato l'hash di quel file), diversi, mancanti su dosya o presenti solo su dosya. I file presenti solo su dosya sono normali con push-safe, perché le eliminazioni locali vengono mantenute. Aggiungi `--strict` se il processo deve fallire anche per le corrispondenze basate solo sulla dimensione e per i file in più.

## Risultato previsto

L'esecuzione pianificata termina con 0, il suo JSON riporta `"status": "ok"` e `dosya verify --pair <pair-id>` termina con 0 indicando come identico ogni file locale.

## Risoluzione dei problemi

**L'esecuzione termina con 6 ogni notte.** Leggi `failures` nel JSON. Un file che cambia mentre viene letto, o uno rifiutato dalle regole di caricamento dello spazio di lavoro, non riesce a ogni esecuzione finché non ne elimini la causa.

**`dosya verify` indica molti file con sola dimensione uguale.** Alcuni caricamenti, come i file multipart di grandi dimensioni, vengono sottoposti a hash in background dopo l'arrivo. Ripeti la verifica più tardi; il numero scende man mano che il calcolo degli hash procede.

**L'esecuzione pianificata non trova la credenziale.** Il processo gira con un altro utente o con un'altra cartella home. Accedi con quell'utente, oppure passa la chiave tramite la variabile d'ambiente `DOSYA_API_KEY` dall'archivio dei segreti dello scheduler.

**Un file è stato sovrascritto per errore.** Apri il file in dosya e ripristina la versione precedente dalla sua cronologia delle versioni con il tuo account.

## Guide correlate

- [Creare una chiave API per le copie di sicurezza](/developers/api-key-backup)
- [Gestire i codici di uscita della CLI dosya](/developers/cli-handle-exit-codes)
- [Verificare un processo CLI pianificato](/developers/cli-verify-scheduled-job)
- [Caricare una directory con la CLI dosya](/developers/cli-upload-directory)
