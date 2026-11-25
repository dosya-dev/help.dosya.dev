---
{
  "articleId": "hc-cli-workspace",
  "locale": "it",
  "revision": 1,
  "title": "Scegli e verifica uno spazio di lavoro CLI dosya",
  "summary": "Elenca gli ID degli spazi di lavoro, imposta il valore predefinito CLI o ignoralo per un comando, scopri la precedenza e verifica la destinazione prima di caricare, spostare o eliminare.",
  "category": "developers",
  "articleSlug": "cli-workspace",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti esaminate il 2026-10-14. Verificati comandi workspace list/use, configurazione salvata, precedenza del risolutore, sintassi dei percorsi, comportamento degli elenchi ed errori esatti di contesto mancante in apps/cli/src/commands/workspace.ts; apps/cli/src/commands/config-cmd.ts; apps/cli/src/commands/ls.ts; apps/cli/src/resolver.ts; apps/cli/src/config.ts; apps/cli/tests/integration/workspace.test.ts; apps/cli/tests/unit/resolver.test.ts; e apps/cli/README.md. Solo prove dal repository locale; nessuna richiesta in produzione.",
  "related": [
    "hc-cli-auth",
    "hc-cli-review-config",
    "hc-switch-workspaces"
  ],
  "keywords": [
    "spazio di lavoro CLI dosya",
    "comando dosya workspace use",
    "impostazione default_workspace",
    "ID spazio di lavoro CLI",
    "prefisso percorso spazio di lavoro"
  ],
  "sourceRevision": 6,
  "sourceHash": "d1d9ad2bead972d9288e9eaa5436c36df992726feb96d6e914ebae239fe50b38"
}
---
La maggior parte dei percorsi CLI è relativa a uno spazio di lavoro. Impostane uno predefinito per i comandi abituali, usa `--workspace` per sceglierne un altro per un singolo comando oppure anteponi `ws_ID:` al percorso per indicarne lo spazio di lavoro. Verifica il contesto prima di caricare, spostare, copiare o eliminare.

## Procedura

Autenticati prima, poi elenca tutti gli spazi di lavoro visibili alla credenziale:

```bash
dosya workspace list
```

La tabella mostra **ID**, **NAME** e **STORAGE**. Usa il valore che inizia con `ws_`; i nomi visualizzati non sono accettati come identificativi. Per gli script, `dosya workspace list --json` restituisce la risposta del server con un array `workspaces`.

Una chiave API vincolata a uno spazio di lavoro può mostrare solo quello spazio. Una chiave valida per tutto l’account vede solo gli spazi di cui il proprietario è membro. Se manca la riga attesa, controlla **Ambito di accesso** della chiave API, l’appartenenza corrente e l’indirizzo del servizio prima di impostare un valore predefinito.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" alt="Scelta dello spazio di lavoro CLI dosya: elenco ID, contesto predefinito o per un comando e verifica della destinazione senza modifiche." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Copia un ID spazio di lavoro restituito, scegli quanto esplicitamente includerlo nel comando e confronta una cartella nota prima di scrivere dati. <a class="workflow-map-full" href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Imposta e controlla il valore predefinito

Salva l’ID scelto:

```bash
dosya workspace use ws_REPLACE_ME
dosya config get default_workspace
dosya ls
```

`workspace use` scrive `default_workspace` nella configurazione CLI e mostra `Default workspace set to …`. Non contatta l’API né verifica che l’ID esista. Il successivo `dosya ls` è il controllo decisivo: confronta una cartella o un file noto nella radice con lo stesso spazio di lavoro nell’app web.

Usa `dosya config path` per individuare il file di configurazione attivo. Di norma è `~/.dosya/config.json` o `$XDG_CONFIG_HOME/dosya/config.json`. Un nuovo accesso unisce i valori di autenticazione al file e conserva lo spazio di lavoro predefinito.

## Cambia il valore predefinito per un comando

Per i comandi che gestiscono percorsi, la precedenza dello spazio di lavoro è:

1. Un prefisso esplicito `ws_ID:path/to/item` nel riferimento.
2. `--workspace ws_ID` o `-w ws_ID` nel comando.
3. Il valore salvato `default_workspace`.

Esempi:

```bash
# Uses the saved default.
dosya info reports/q3.pdf

# Overrides the default for this command.
dosya info reports/q3.pdf --workspace ws_OTHER

# The prefix belongs to the reference and wins over --workspace.
dosya info ws_EXPLICIT:reports/q3.pdf --workspace ws_OTHER
```

Gli ID file grezzi come `file_…` identificano i file globalmente e non richiedono uno spazio di lavoro per la ricerca. Gli ID cartella grezzi e i nomi usati da comandi che richiedono uno spazio di lavoro possono invece richiedere un contesto. Se manca, il risolutore segnala `No workspace for "PATH". Use ws_id:path, --workspace <id>, or set a default workspace.`

`dosya ls` accetta lo spazio di lavoro come argomento posizionale: in `dosya ls ws_ID` il primo argomento prevale su `--workspace` e sul valore predefinito salvato. Usa un solo metodo per indicare il contesto in ogni comando, per evitare valori in conflitto.

## Controlla prima di scrivere o eliminare

Esegui una lettura senza modifiche con lo stesso contesto previsto:

```bash
TARGET_WORKSPACE='ws_REPLACE_ME'
dosya ls --workspace "$TARGET_WORKSPACE" --json > workspace-check.json
```

Controlla `workspace_id`, i nomi delle cartelle note e gli ID file restituiti. Poi usa lo stesso valore `--workspace` per la scrittura:

```bash
dosya upload ./sample.txt --workspace "$TARGET_WORKSPACE" --folder fld_REPLACE_ME
```

Per l’automazione, è più facile verificare un’opzione esplicita `--workspace` o un prefisso `ws_ID:` che un valore predefinito della macchina, che può cambiare. Cambiare il valore predefinito influisce sui successivi comandi basati su percorsi, ma non sposta file esistenti né cambia lo spazio attivo nell’app web.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Elenco chiavi API dosya per confrontare l’ambito di accesso della credenziale con lo spazio di lavoro scelto dalla CLI." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Lo spazio di lavoro CLI non può ampliare l’ambito di accesso salvato della chiave API; controlla entrambi quando uno spazio atteso manca o viene rifiutato. <a href="/screenshots/api-key-listed-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risolvi i problemi di contesto

**`Workspace ID required.`** Usa `dosya ls ws_ID`, aggiungi `--workspace ws_ID` o imposta `default_workspace`.

**Un percorso punta allo spazio di lavoro sbagliato.** Controlla prima il prefisso `ws_ID:`, poi le opzioni del comando e infine `dosya config get default_workspace`.

**Il valore predefinito è stato accettato, ma è impossibile mostrare l’elenco.** `workspace use` salva il testo localmente senza convalidarlo. Copia l’ID attuale da `dosya workspace list` e impostalo di nuovo.

**Lo spazio di lavoro è elencato, ma un’operazione restituisce 403.** La selezione è riuscita; controlla i permessi della chiave, l’accesso al protocollo, il ruolo, i vincoli alla cartella, i blocchi e le condizioni di origine per l’operazione tentata.

**Due spazi di lavoro contengono lo stesso percorso file.** Usa `ws_ID:path` o un ID file grezzo negli script da ripetere. I soli nomi di cartelle e file non identificano gli elementi in tutto l’account.

## Risultato previsto

L’elenco senza modifiche e l’app web mostrano lo stesso spazio di lavoro e gli stessi contenuti noti. I comandi successivi indicano esplicitamente lo spazio desiderato o usano un valore predefinito verificato, senza ricerche ambigue per nome visualizzato.

## Guide correlate

- [Autenticare la CLI](/developers/cli-authenticate)
- [Controllare indirizzo e configurazione CLI](/developers/cli-review-config)
- [Cambiare spazio di lavoro nell’app web](/account/switch-workspaces)
