---
{
  "articleId": "hc-archive-download-one-entry",
  "locale": "it",
  "revision": 1,
  "title": "Verificare un elemento scaricato da un archivio",
  "summary": "Scarica un elemento supportato dell'archivio dalla riga corrispondente, controlla eventuali errori di accesso o compressione e verifica la copia locale senza modificare l'archivio.",
  "category": "files",
  "articleSlug": "archive-download-one-entry",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/pages/api/files/[id]/archive/entry.ts, apps/api/src/lib/container/refusals.ts e apps/web/src/lib/archive-tree.ts. Il download in produzione non è stato verificato nuovamente.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "scaricare un elemento dell'archivio",
    "ispezione ed estrazione di un archivio",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "154896b648de79d140a55e14b0dae7a66cb6ac5363cf9466dcffa575771c1fe8"
}
---
Il download di un singolo elemento ne crea una copia locale; non estrae tutti gli elementi né modifica il file ZIP, ISO o IMG archiviato in dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" alt="Download di un elemento dell'archivio: apri Archive contents, scegli la riga indicizzata del file, usa Download e controlla i byte salvati tenendo conto della possibile normalizzazione del nome locale." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Per scaricare un elemento dell'archivio, apri Archive contents, scegli la riga indicizzata del file, usa Download e verifica i byte salvati, tenendo conto della possibile normalizzazione del nome locale. <a class="workflow-map-full" href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Prima di iniziare

- Devi poter visualizzare l'archivio tramite il percorso della cartella. Un file `view_only` oppure una cartella superiore bloccata o nascosta può impedire la richiesta dell'elemento.
- Sono supportati gli elementi ZIP che usano Store (metodo 0) o Deflate (metodo 8). Gli elementi protetti da password e quelli con metodi di compressione non supportati non possono essere scaricati tramite questo visualizzatore.
- Usa il percorso dell'elemento e la dimensione non compressa per distinguere file con lo stesso nome in cartelle diverse.

## Passaggi

1. In **File**, apri l'archivio e attendi che appaia **Contenuto dell’archivio**.
2. Espandi le cartelle pertinenti o inserisci parte del nome in **Filtra elementi**. Scegli la riga esatta del file, non quella di una cartella.
3. Controlla il percorso, il nome visualizzato ripulito e la dimensione. Una riga bloccata indica **Questa voce è protetta da password** o **Compressed with a method this viewer cannot open (method N)**.
4. Nel riquadro dell'elemento, scegli **Scarica**. Per un formato senza visualizzatore integrato, usa **Scarica questo file** nella scheda alternativa.
5. Consenti al browser di salvare il file. L'intestazione del download usa l'ultimo segmento del percorso originale come nome file UTF-8, quindi il browser o il sistema operativo potrebbe normalizzarlo diversamente dal nome ripulito mostrato da dosya. Confronta la dimensione in byte e il contenuto con l'elemento scelto.


### Se il download viene rifiutato

**That entry is a folder, not a file.** significa che la riga identificata dal numero corrisponde ora a una directory. Riapri l'archivio e scegli un file. Una risposta 409 indica un elemento cifrato, mentre una risposta 415 segnala una compressione non supportata. Una risposta 413 alla richiesta dell'elenco significa che la directory dell'archivio ha superato il limite di elaborazione; scarica l'intero archivio e ispezionalo in locale.

Le richieste all'archivio identificano gli elementi tramite l'indice numerico nella directory, senza accettare un percorso dall'URL. Dai nomi visualizzati vengono rimossi anche caratteri di controllo, caratteri di controllo bidirezionale e segmenti `.` o `..`. L'indice numerico impedisce a un percorso manipolato di selezionare un altro elemento sul server. Le regole del browser e del sistema operativo per i nomi dei file determinano la destinazione locale: scegli una cartella isolata e continua a considerare i byte non attendibili.

## Risultato previsto

Il browser salva l'elemento scelto con il nome indicato nella risposta, ricavato dall'ultimo segmento del percorso originale nell'archivio; la normalizzazione locale può cambiare il nome sul disco. Nessuna cartella o file viene aggiunto a dosya e l'archivio salvato e la sua versione restano invariati. Se la copia locale non serve più, eliminala tramite il sistema operativo.

## Guide correlate

- [Ispezionare un archivio prima di estrarre i file](/files/archive-preview)
- [Salvare un elemento dell'archivio in dosya](/files/archive-save-entry)
