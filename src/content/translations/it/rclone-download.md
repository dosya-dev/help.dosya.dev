---
{
  "articleId": "hc-rclone-download",
  "locale": "it",
  "revision": 1,
  "title": "Scaricare file con rclone",
  "summary": "Scarica file cloud con una connessione rclone WebDAV in sola lettura, controlla i percorsi in anteprima, gestisci i conflitti locali e verifica il contenuto.",
  "category": "integrations",
  "articleSlug": "rclone-download",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Fonti verificate il 2026-10-14: apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/get.conditional.unit.test.ts; apps/api/src/lib/webdav/methods/get.ancestor-lock.unit.test.ts; apps/api/src/lib/webdav/xml.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/plans.ts; apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; src/pages/developer/rclone.astro. Riferimenti ufficiali controllati: https://rclone.org/webdav/; https://rclone.org/commands/rclone_copy/; https://rclone.org/commands/rclone_check/; https://rclone.org/local/; https://rclone.org/docs/; https://rclone.org/commands/rclone_obscure/. Rimossa un’immagine Cyberduck non pertinente e riutilizzati screenshot reale rclone-download-complete del 2026-10-11 e confronti dei byte verificati nella cronologia hc-rclone-copy. Mappa della procedura mantenuta; nuovi controlli e opzioni solo documentali, provati su dati locali anziché in produzione. Revisione del repository locale; comandi verificati senza credenziali di produzione. Correzione: acquisizione dello slot per ogni GET verificata in apps/api/src/lib/webdav/methods/get.ts; file paralleli e flussi di intervallo per file controllati su https://rclone.org/docs/#multi-thread-streams-int e #multi-thread-cutoff-sizesuffix. Sintassi e contenuto del comando seriale verificati su dati locali temporanei, non da remoto in produzione.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "scaricare file cloud con rclone",
    "download rclone WebDAV",
    "copia da remoto a locale",
    "verifica rclone check",
    "chiave API sola lettura",
    "download file"
  ],
  "sourceRevision": 6,
  "sourceHash": "43ee537b264f63e493d012306cf6ac020ebf0f3cbbe76e612dfa975612ba844a"
}
---
Per scaricare file dall’archiviazione cloud dosya con rclone, metti il percorso remoto per primo e la directory locale per seconda. Questo esempio recupera il contenuto di `All/rclone-checks` in `./sample-download`, lasciando gli originali nel cloud:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress
```

Inizia con una nuova destinazione locale. Controlla configurazione e anteprima prima di eseguire il comando sui tuoi file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-download-workflow-map-2026-10-14.webp" alt="Procedura per scaricare file con rclone: copia dalla connessione remota a una cartella locale vuota e verifica che i file locali corrispondano alla selezione remota." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procedura per scaricare file con rclone: copia dalla connessione remota a una cartella locale vuota e verifica che i file locali corrispondano alla selezione remota. <a class="workflow-map-full" href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prepara una connessione WebDAV in sola lettura

Installa rclone dai [download ufficiali](https://rclone.org/downloads/) ed esegui `rclone version`. Accedi a dosya con l’account proprietario della chiave e scegli lo spazio di lavoro contenente i file. L’account deve avere i permessi di accesso ai file e download e il ruolo deve consentire WebDAV.

In [Profilo → Chiavi API](https://app.dosya.dev/profile/api), scegli **Crea una chiave API**, **Solo lettura** per questo download e consenti **WebDAV** in **Restrizioni e scadenza → Protocolli**. Controlla l’ambito di accesso a spazi di lavoro e cartelle e salva la chiave completa dopo **Genera la chiave**. Una credenziale **Solo caricamento** viene rifiutata per la lettura. In **Integrazioni → WebDAV** dello spazio di lavoro scelto, copia l’indirizzo HTTPS completo sotto **Indirizzo del servizio e credenziali**, inclusi percorso di montaggio e barra finale.

Esegui `rclone config`, crea una connessione remota chiamata `dosya-webdav` e inserisci:

| Impostazione | Valore |
| --- | --- |
| Storage | `webdav` |
| URL | L’indirizzo di montaggio WebDAV dello spazio di lavoro copiato |
| Vendor | `other` |
| User | L’email del proprietario della chiave API |
| Password | Inserisci la chiave API completa nelle richieste nascoste della password |
| Bearer token | Vuoto |
| Configurazione avanzata | No per questa configurazione |
| Mantieni la connessione | Sì |

Il [riferimento ufficiale del backend WebDAV](https://rclone.org/webdav/) documenta queste impostazioni. Proteggi il file di configurazione e non esporre la credenziale negli argomenti dei processi. L’offuscamento della password è reversibile; consulta [rclone obscure](https://rclone.org/commands/rclone_obscure/).

## Passaggi: trova l’origine corretta e controlla l’anteprima

```sh
rclone listremotes
rclone lsf dosya-webdav:
rclone lsf dosya-webdav:All/rclone-checks --recursive
rclone copy dosya-webdav:All/rclone-checks ./sample-download --dry-run --progress
```

Sostituisci con una cartella cloud esistente che puoi leggere. Una connessione ordinaria elenca **All**, **Documents**, **Videos**, **Images**, **Shared** e **Deleted**; `All/` raggiunge la struttura attiva dello spazio di lavoro. Una chiave ancorata mostra direttamente gli elementi della cartella consentita, quindi `dosya-webdav:rclone-checks` potrebbe essere l’origine corretta. Se la chiave è ancorata direttamente a `rclone-checks`, usa `dosya-webdav:`. Controlla l’elenco della radice invece di aggiungere `All/` a ogni indirizzo.

L’anteprima non esegue trasferimenti permanenti. Controlla nomi e direzione da remoto a locale, poi ripeti la copia senza `--dry-run`. Racchiudi tra virgolette i percorsi locali con spazi; un percorso relativo parte dalla directory attuale del terminale. La directory di destinazione viene creata se assente e riceve il contenuto dell’origine senza un ulteriore livello `rclone-checks`. Queste regole sono documentate in [rclone copy](https://rclone.org/commands/rclone_copy/).

<figure class="help-screenshot">
  <a href="/screenshots/rclone-download-complete-2026-10-11.webp"><img src="/screenshots/rclone-download-complete-2026-10-11.webp" alt="Acquisizione del Terminale per il download di rclone-checks: due trasferimenti completati in sample-download con uscita corretta." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Verifica nel Terminale nativo: rclone scarica i due file in <strong>All/rclone-checks</strong> nella directory separata <strong>sample-download</strong> e termina con uscita zero. <a href="/screenshots/rclone-download-complete-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

Questa acquisizione reale usa rclone **1.75.2 su macOS** con dati di prova isolati di uno spazio di lavoro dosya. I due file scaricati sono stati confrontati con i byte originali. Indirizzo e nomi dei tuoi file saranno diversi; l’acquisizione non dimostra un trasferimento in produzione né verifica ogni sistema operativo.

## File locali esistenti e download interrotti

`copy` conserva i file presenti solo nella destinazione locale, ma un file diverso allo stesso percorso relativo può essere sostituito. Scegli una directory vuota per evitare conflitti. Per un download additivo intenzionale in una cartella esistente, `--ignore-existing` salta i percorsi esistenti; salta anche file obsoleti o incompleti con quei nomi, quindi non verifica l’integrità. Rclone documenta l’opzione nelle [opzioni copy](https://rclone.org/docs/#ignore-existing).

Per impostazione predefinita rclone scarica tramite un file temporaneo e lo rinomina al termine; `--inplace` cambia il comportamento e può lasciare un file di destinazione parzialmente scritto. Dopo un’interruzione conserva i file locali riusciti e riesegui la copia verificata. Rclone può saltare elementi ritenuti invariati, ma non presumere che un download parziale riprenda dallo stesso byte tra esecuzioni. Controlla il risultato dopo il tentativo, soprattutto se i metadati di confronto sono limitati. Consulta [backend locale rclone](https://rclone.org/local/) e [opzione di trasferimento in posizione](https://rclone.org/docs/#inplace).

WebDAV dosya dichiara il supporto agli intervalli e serve **un intervallo di byte per richiesta**. Un intervallo valido restituisce **206** con `Content-Range`; uno non soddisfacibile restituisce **416**. Ogni GET in streaming, incluse le richieste di intervallo, occupa uno slot di utilizzo. Il supporto agli intervalli non garantisce che il client riprenda un file parziale.

Rclone trasferisce normalmente **4 file alla volta**. Separatamente, un file remoto scaricato in locale oltre la soglia predefinita di **256 MiB** può usare **4 flussi di intervallo simultanei**. Impostare solo `--transfers 1` limita i file paralleli, ma un singolo file grande può ancora superare il limite di uno slot. Riprova il download verificato con entrambi i controlli di concorrenza:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress --transfers 1 --multi-thread-streams 0
```

`--multi-thread-streams 0` disattiva più flussi nello stesso file. Il [controllo dei file paralleli](https://rclone.org/docs/#transfers-int) e i [controlli multithread](https://rclone.org/docs/#multi-thread-streams-int) riguardano tipi diversi di concorrenza; nessuno elimina i limiti giornalieri di traffico in uscita o di frequenza. Rispetta l’eventuale indicazione HTTP **429** prima di riprovare.

## Verifica i byte scaricati

Controlla subito dopo la copia il riepilogo e lo stato di uscita: `echo $?` su macOS/Linux o `$LASTEXITCODE` in PowerShell. Rclone restituisce **0** quando non restano errori, anche se non doveva trasferire file. Un valore diverso da zero richiede di controllare gli errori precedenti; il [riferimento dei codici di uscita](https://rclone.org/docs/#exit-code) ne elenca le categorie.

Elenca la directory scaricata, confronta nomi e dimensioni con la selezione remota e apri alcuni file rappresentativi. Un controllo più approfondito che non dipende da un hash compatibile esposto dal backend è:

```sh
rclone check dosya-webdav:All/rclone-checks ./sample-download --download --one-way
```

Questo rilegge i dati remoti e li confronta con quelli locali senza modificare nessuna delle due parti. `--one-way` ignora i file aggiuntivi solo locali. Usa il [riferimento rclone check](https://rclone.org/commands/rclone_check/) per interpretare differenze e file mancanti. Per il recupero di un’intera cartella verifica i file attesi, non solo il numero di operazioni riuscite.

Con il vendor `other`, WebDAV standard non offre tutte le capacità rclone di confronto degli hash e delle date di modifica. dosya restituisce date dei file, ETag e proprietà SHA-256 salvate quando disponibili, ma non garantisce che il client generico le usi per un confronto byte per byte. Questa configurazione non garantisce proprietà Unix, permessi, attributi estesi e metadati originali completi.

## Traffico in uscita, errori di permesso e dati nel cloud

Un download lascia intatti il file di origine dosya, le sue condivisioni e la cronologia delle versioni. Crea una copia locale indipendente che resta sul computer anche se l’accesso al cloud viene poi revocato; la revoca dell’account non cancella il file scaricato.

Ogni GET WebDAV conteggia la dimensione del corpo richiesto nella quota applicabile di traffico in uscita prima dello streaming; un intervallo viene addebitato per la lunghezza richiesta. HEAD e risposte condizionali senza modifiche non addebitano un corpo. Download ripetuti e `check --download` consumano altra quota e non si deve presumere un rimborso dopo un’interruzione. Il valore di riserva del piano gratuito è **100 GiB al giorno**; catalogo del piano attivo e limiti più severi di chiave o ruolo determinano la soglia effettiva. Il traffico del protocollo evita i limiti di richieste e concorrenza imposti dal piano, ma valgono quelli espliciti di chiave o ruolo.

| Risposta del server | Risolvi prima di riprovare |
| --- | --- |
| `Unauthorized` (401) | Controlla email del proprietario, chiave completa, scadenza e revoca. |
| `API key scope 'upload' cannot download files` (403) | Sostituisci la credenziale per il solo caricamento con una che consenta la lettura. |
| `Download not allowed` (403) | Chiedi all’amministratore dello spazio di lavoro di verificare il permesso di download. |
| `Resource not found` (404) | Controlla radice remota, percorso, ambito della cartella e visibilità dell’elemento per questa appartenenza. |
| `Locked` (423) | Risolvi il blocco del file o della cartella superiore tramite la procedura dosya autorizzata. |
| Rifiuto per utilizzo (429) | Rispetta `Retry-After` se presente e controlla le restrizioni di traffico in uscita, richieste o trasferimenti. |

Conserva la directory scaricata e l’elenco cloud originale fino al completamento della verifica. Non sostituire con `move` o `sync` solo per risolvere un errore di lettura: questi comandi hanno effetti diversi sulle eliminazioni.

## Risultato previsto

I file remoti selezionati sono leggibili in sample-download e corrispondono ai contenuti attesi. La cartella originale dello spazio di lavoro è ancora presente e la copia non ha eliminato file cloud né elementi aggiuntivi solo locali.

## Guide correlate

- [Configurare rclone WebDAV](/integrations/rclone)
- [Scegliere copy o sync](/integrations/rclone-copy-vs-sync)
