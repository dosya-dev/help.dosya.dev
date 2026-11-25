---
{
  "articleId": "hc-cli-separate-profiles",
  "locale": "it",
  "revision": 1,
  "title": "Separare i profili della CLI dosya",
  "summary": "Isola le credenziali della CLI dosya con directory XDG separate o chiavi nell’ambiente, poi verifica account e spazio di lavoro di destinazione prima di ogni processo.",
  "category": "developers",
  "articleSlug": "cli-separate-profiles",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/cli/src/config.ts, apps/cli/src/parse-args.ts, apps/cli/src/commands/config-cmd.ts e apps/cli/src/commands/whoami.ts. I profili in produzione non sono stati modificati.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "separare profili CLI",
    "automazione della CLI dosya",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "6ce28624c74eac3d3d1af501de7c3c582de5e02ecc82644d745569ca5d6dcd61"
}
---
La CLI non dispone di un archivio di profili con nome né dell’opzione `--profile`. Isola le identità con directory `XDG_CONFIG_HOME` diverse oppure fornisci valori `DOSYA_API_KEY` diversi a ogni processo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la creazione di radici XDG private, l’accesso senza opzione profilo non supportata, il controllo di whoami e il vincolo allo spazio di lavoro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma illustra la creazione di radici XDG private, l’accesso senza opzione profilo non supportata, il controllo di whoami e il vincolo allo spazio di lavoro. <a class="workflow-map-full" href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Il file di configurazione XDG si trova in `$XDG_CONFIG_HOME/dosya/config.json`; senza configurazione XDG si usa `~/.dosya/config.json`.
- La precedenza della chiave è `--key` da riga di comando, poi `DOSYA_API_KEY`, quindi la configurazione. L’URL base nell’ambiente prevale sul valore salvato e sul valore predefinito incorporato.
- La CLI crea la directory di configurazione con permessi 0700 e il file con permessi 0600; permessi esistenti meno restrittivi producono un avviso.

## Procedura

1. Crea una radice di configurazione privata per ogni identità, ad esempio `~/.config/dosya-work` e `~/.config/dosya-personal`, e limita ogni directory superiore al proprietario dell’account.
2. Imposta `XDG_CONFIG_HOME` per l’identità desiderata, poi salva la chiave tramite stdin invece di un argomento letterale. Non usare `--profile`: l’analisi degli argomenti non lo supporta.
3. Esegui `XDG_CONFIG_HOME=… dosya whoami --json` e verifica che l’identificativo dell’account sia quello previsto prima di apportare modifiche.
4. Passa esplicitamente lo spazio di lavoro desiderato ai comandi che lo accettano oppure verifica quello corrente restituito dal comando di lettura pertinente. L’isolamento della configurazione non sceglie uno spazio di lavoro per te.
5. Per processi temporanei, preferisci `DOSYA_API_KEY` dall’archivio dei segreti dello scheduler e una radice XDG vuota e isolata. Ricorda che `--key` prevale su entrambi.
6. Registra l’etichetta non segreta del profilo, la radice di configurazione, l’ID account verificato e l’ID dello spazio di lavoro. Rifiuta l’esecuzione se un valore differisce dalla definizione del processo.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Panoramica CLI dosya con riferimenti di installazione e comandi per separare i profili CLI." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica CLI fornisce riferimenti per installazione e comandi usati nella guida alla separazione dei profili CLI dosya. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Ogni processo usa la chiave prevista da una radice di configurazione privata o dall’ambiente, verifica il proprio account e opera solo nello spazio di lavoro verificato esplicitamente. Non serve un’opzione profilo non supportata.

## Risoluzione dei problemi

**Compare l’account sbagliato.** Controlla se `--key` o `DOSYA_API_KEY` hanno precedenza prima di modificare il file di configurazione.

**La CLI segnala un problema con i permessi.** Ripristina 0700 sulla directory e 0600 su `config.json`, poi verifica il proprietario.

**Due processi interferiscono ancora.** Assegna loro valori `XDG_CONFIG_HOME` diversi ed evita di esportare una chiave condivisa nella shell principale.

## Guide correlate

- [Autenticare la CLI dosya](/developers/cli-authenticate)
- [Usare l’output JSON della CLI](/developers/cli-json-output)
