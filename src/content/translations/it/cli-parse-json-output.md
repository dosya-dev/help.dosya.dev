---
{
  "articleId": "hc-cli-parse-json-output",
  "locale": "it",
  "revision": 2,
  "title": "Analizzare il JSON della CLI dosya in uno script",
  "summary": "Conserva il codice di uscita della CLI dosya, analizza il JSON valido del comando anche in caso di errori parziali e avvia le attività dipendenti solo dopo aver verificato il successo.",
  "category": "developers",
  "articleSlug": "cli-parse-json-output",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Verificato localmente il 2026-12-11 rispetto a apps/cli/src/output.ts, apps/cli/src/commands/sync.ts, apps/cli/src/sync/outcome.ts e apps/cli/src/commands/upload.ts per la CLI 1.2.0. Non sono stati eseguiti comandi in produzione.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "analizzare output JSON CLI",
    "dettagli automazione CLI dosya",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "9f16c794848ec1fca25553232a57b985b18277230a00ab1967aee4d262f26219"
}
---
Uno script wrapper affidabile conserva lo stato del processo dosya prima di eseguire `jq`. L’output JSON dipende dal comando e i comandi collettivi normalmente producono risultati utilizzabili per successi ed errori prima di terminare con un codice diverso da zero se almeno un elemento non è riuscito: 1 per la maggior parte dei comandi collettivi, 6 per un `dosya sync run` parziale.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano separazione dell’output, conservazione della categoria di uscita CLI, verifica del JSON specifico e analisi delle ricevute di errori nelle operazioni collettive." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma illustra la separazione dell’output, la conservazione della categoria di uscita della CLI, la verifica del JSON specifico del comando e l’esame delle ricevute di errori nelle operazioni collettive prima delle attività dipendenti. <a class="workflow-map-full" href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Usa file temporanei con permessi restrittivi per gli output che possono contenere nomi o ID.
- Mantieni `set -o pipefail` quando usi una pipeline, oppure evita la pipeline affinché il parser non possa nascondere lo stato della CLI.
- Scegli un’asserzione `jq -e` precisa per la risposta documentata del comando.

## Procedura

1. Crea file separati per stdout e stderr, poi esegui il comando con `--json`; ad esempio `dosya whoami --json >result.json 2>result.err`.
2. Acquisisci subito `status=$?` e classificalo senza sostituirlo con lo stato di `jq`. Conserva stderr insieme al risultato numerico originale.
3. Se stdout non è vuoto, esegui `jq -e . result.json` anche dopo un’uscita diversa da zero. Conserva l’output valido del comando; se l’analisi non riesce, segnalalo separatamente senza perdere lo stato di dosya.
4. Applica un selettore specifico del comando, ad esempio l’identificativo utente richiesto da `whoami` o la raccolta di elementi attesa da `ls`. Non esiste un contenitore universale delle risposte.
5. Per i comandi collettivi `mv`, `rm`, caricamento o download ricorsivo, cestino o preferiti, esamina le voci `failures` e il numero di successi del comando; un’operazione parziale normalmente produce JSON valido e termina con 1. `dosya sync run --json` stampa un oggetto per ogni coppia di sincronizzazione con uno `status` pari a `ok`, `partial` o `failed` e una lista `files` che riporta ogni azione prevista, il suo `path` e `done` o `failed` con il motivo indicato dal server; un’esecuzione parziale termina con 6.
6. Avvia le attività dipendenti solo se lo stato di dosya è 0 e la condizione finale specifica del comando è soddisfatta. Conserva un risultato parziale depurato per il recupero, poi elimina i file temporanei sensibili.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Panoramica CLI dosya con riferimenti di installazione e comandi per analizzare il JSON della CLI in uno script." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica CLI fornisce riferimenti per l’installazione e i comandi usati nella guida all’analisi del JSON della CLI dosya in uno script. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il wrapper conserva la categoria di errore della CLI, estrae risultati utili da JSON valido anche con codice di uscita diverso da zero e avvia le attività dipendenti solo dopo l’uscita 0 e il superamento della condizione finale del comando.

## Risoluzione dei problemi

**Il file JSON è vuoto.** Leggi stderr e lo stato del processo salvato; evita di segnalare `jq` come causa dell’errore.

**Un comando collettivo termina con 1 o 6 e produce JSON valido.** Conserva il numero di successi e le voci di errore, correggi o segnala ogni elemento non riuscito e considera l’attività complessiva non riuscita. Per una sincronizzazione, `jq -r '.[].files[] | select(.status=="failed") | .path'` elenca i file da riprovare.

**Gli avvisi interrompono l’analisi.** Dovrebbero essere su stderr. Non unire i flussi e verifica che il wrapper invochi il binario CLI corrente.

## Guide correlate

- [Autenticare la CLI dosya](/developers/cli-authenticate)
- [Usare l’output JSON della CLI](/developers/cli-json-output)
- [Eseguire la copia di sicurezza di una cartella con la CLI dosya](/developers/cli-backup-folder)
