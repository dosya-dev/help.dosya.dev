---
{
  "articleId": "hc-archive-entry-preview",
  "locale": "it",
  "revision": 1,
  "title": "Visualizza l'anteprima di un file nell'archivio",
  "summary": "Visualizza l'anteprima di un file supportato in un archivio ZIP, ISO o IMG e scopri i limiti del testo, i metodi di compressione non supportati e la sola visualizzazione in dosya.",
  "category": "files",
  "articleSlug": "archive-entry-preview",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/web/src/lib/text-detect.ts, apps/api/src/pages/api/files/[id]/archive/entry.ts e apps/api/src/lib/container/refusals.ts. Il comportamento in produzione non è stato verificato nuovamente.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "anteprima file archivio",
    "strumenti per archivi",
    "assistenza dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "eff85f1fbda37ff5f20107db5aaa0a66d3f695389bd23c147fa59497b5b5bd4e"
}
---
Il visualizzatore dell'archivio può mostrare un elemento supportato senza prima salvarlo come file separato in dosya. Puoi usarlo per verificarne il contenuto, ma non dà accesso al download né modifica l'archivio.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" alt="Anteprima dell'archivio con un file selezionato nell'elenco e il suo contenuto nell'area di anteprima." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa il nome e la dimensione nella riga per identificare l'elemento scelto, poi confrontali con la didascalia nell'area di anteprima. <a class="workflow-map-full" href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Contenuti visualizzabili in anteprima

Nel browser e nell'app desktop puoi visualizzare in anteprima immagini, PDF, video, audio e testo leggibile contenuti nell'archivio. Per riconoscere il testo, dosya usa solo il nome del file: riconosce le estensioni comuni di codice sorgente, configurazione, markup, sottotitoli e testo non formattato, oltre a nomi senza estensione come `README` e `Dockerfile`. Il visualizzatore dell'archivio non fornisce un tipo MIME per questo controllo.

Gli elementi di testo più grandi di 2 MiB non vengono recuperati per la visualizzazione integrata. La scheda indica **Too large to preview inline (size)** e offre **Scarica questo file**. Per un elemento di testo idoneo, dosya recupera l'intero contenuto ma visualizza al massimo 200.000 caratteri; se viene abbreviato, indica **Showing the first 200,000 characters. Download the file to see the rest.**

## Passaggi

1. Apri il file ZIP, ISO o IMG nel browser o nel client desktop.
2. Naviga nell'elenco **Contenuto dell’archivio** oppure digita in **Filtra elementi** per cercare per nome.
3. Scegli la riga di un file che mostra una dimensione. Le righe delle cartelle si aprono o si chiudono e non possono essere selezionate per l'anteprima.
4. Verifica che la barra dell'elemento selezionato indichi il file desiderato. La didascalia nelle aree di immagini, contenuti multimediali e testo include il nome ripulito del file e la dimensione non compressa.
5. Usa i controlli disponibili nelle anteprime PDF, video o audio secondo necessità. Per i tipi di file non supportati compare una scheda di download.
6. Al termine, chiudi il visualizzatore. Per questa procedura non serve estrarre i file.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Esempio di anteprima di un'immagine supportata selezionata nell'archivio." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Un'immagine supportata si apre direttamente nell'area di anteprima. Se più file hanno lo stesso nome di base, verifica la riga nell'archivio per identificare quello giusto. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Accesso ed errori

Le richieste di anteprima usano il percorso di autorizzazione per i file visualizzabili. Un archivio o una cartella superiore in sola visualizzazione può comunque consentire questa vista, anche se **Scarica** e **Salva su dosya** sono poi rifiutati dai controlli più restrittivi. Blocchi completi, contenuti nascosti o cartelle esterne alla cartella assegnata al membro restano indisponibili.

Si aprono solo gli elementi STORE e DEFLATE. Per gli elementi protetti da password compare **Questa voce è protetta da password**. Altri algoritmi producono un errore come **This entry uses Deflate64 compression, which is not supported.** Se la lunghezza dei dati differisce dalla dimensione dichiarata, dosya considera l'archivio malformato e non trasferisce byte non verificati.

**Impossibile aprire questa voce.** indica un errore di recupero o decodifica nella vista testo. Scegli ancora una volta la riga, verifica di aver aperto la versione corretta dell'archivio e, se l'anteprima continua a non funzionare, prova a scaricare l'intero archivio con uno strumento locale affidabile. Le risposte relative agli elementi possono restare in una cache privata per 3.600 secondi; gli URL specifici della versione evitano di confondere elementi di versioni diverse.

## Risultato previsto

L'anteprima mostra esattamente l'elemento scelto oppure uno stato di solo download o di rifiuto che spiega perché la visualizzazione integrata non è disponibile. L'archivio salvato non riceve una nuova versione e non viene creato alcun elemento estratto nel cloud.

## Guide correlate

- [Ispezionare gli archivi](/files/archive-preview)
- [Anteprima dei file](/files/preview-files)
