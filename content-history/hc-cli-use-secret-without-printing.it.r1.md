---
{
  "articleId": "hc-cli-use-secret-without-printing",
  "locale": "it",
  "revision": 1,
  "title": "Passare una credenziale CLI senza stamparla",
  "summary": "Fornisci una chiave API dosya tramite stdin o una variabile d’ambiente segreta, mantieni privati i permessi dei file e revoca le credenziali salvate senza registrarle.",
  "category": "developers",
  "articleSlug": "cli-use-secret-without-printing",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/cli/src/commands/auth.ts, apps/cli/src/config.ts, apps/cli/src/commands/config-cmd.ts e apps/cli/tests. Non sono state create o revocate credenziali in produzione.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "usare un segreto CLI senza stamparlo",
    "dettagli automazione CLI dosya",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebe1f0dc5e47ddabb37002517f9817f164c3f4f00b81e262111f3ff2d61e2984"
}
---
Le chiavi API dosya iniziano con `dos_`. Evita argomenti contenenti segreti letterali perché l’elenco dei processi e la cronologia della shell possono esporli; la CLI avvisa se passi una chiave direttamente sulla riga di comando.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano il caricamento privato della chiave, il passaggio fuori da argv, la cancellazione del segreto temporaneo e la scelta tra uscita locale e revoca sul server." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma illustra il caricamento privato della chiave, il passaggio fuori da argv, la cancellazione del segreto temporaneo e la scelta tra uscita locale e revoca sul server. <a class="workflow-map-full" href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Recupera la chiave da un gestore di segreti approvato al momento dell’esecuzione.
- Usa un `XDG_CONFIG_HOME` privato quando la salvi; la directory e il file di configurazione devono mantenere le modalità 0700 e 0600.
- `config get` oscura la chiave. Non creare flussi che tentino di rileggerla.

## Procedura

1. Carica il segreto in una variabile d’ambiente temporanea senza stamparlo. Disattiva il tracciamento dei comandi durante il recupero e l’esecuzione della CLI.
2. Per un solo comando, rendi `DOSYA_API_KEY` disponibile solo a quel processo. Per salvare l’autenticazione, passa il segreto tramite pipe al comando supportato che legge la chiave da stdin, usando `--key -`.
3. Esegui `dosya whoami --json` e verifica che l’identità sia quella prevista. Acquisisci stdout e stderr senza stampare l’ambiente.
4. Rimuovi subito la variabile della shell dopo il processo. Assicurati che i registri dei processi, i rapporti sugli arresti e i wrapper di debug non producano un dump dell’ambiente.
5. Usa l’uscita locale quando devi rimuovere solo la credenziale salvata sulla macchina. Usa `logout --revoke` quando devi invalidare anche la chiave sul server.
6. Controlla il risultato della revoca: se la revoca sul server non riesce, la chiave locale viene conservata per riprovare; un 401 invece cancella una credenziale locale già inutilizzabile. Verifica che l’output della configurazione resti oscurato.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Panoramica della CLI dosya con riferimenti per l’installazione e comandi per passare una credenziale senza stamparla." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica della CLI fornisce riferimenti per l’installazione e i comandi usati nella guida per passare una credenziale senza stamparla. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La CLI si autentica senza inserire la chiave in argv o nei registri, il file salvato resta privato e l’uscita corrisponde alla scelta tra rimozione solo locale e revoca sul server.

## Risoluzione dei problemi

**La CLI segnala una chiave letterale.** Sostituisci la credenziale esposta e passa a stdin o a una variabile d’ambiente segreta.

**La revoca non riesce per un errore di rete.** La chiave locale viene conservata per riprovare l’azione sul server; proteggi il file di configurazione fino ad allora.

**Un log CI contiene l’ambiente.** Rimuovi i passaggi che lo stampano e sostituisci la chiave. L’oscuramento di `config get` non protegge dai log di altri strumenti.

## Guide correlate

- [Autenticare la CLI dosya](/developers/cli-authenticate)
- [Usare l’output JSON della CLI](/developers/cli-json-output)
