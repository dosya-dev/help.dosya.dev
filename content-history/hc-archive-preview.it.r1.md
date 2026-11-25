---
{
  "articleId": "hc-archive-preview",
  "locale": "it",
  "revision": 1,
  "title": "Esaminare un archivio prima di estrarre i file",
  "summary": "Esamina il contenuto di ZIP, ISO e IMG senza estrarre l'intero archivio e scopri i limiti dell'elenco, le regole di anteprima e le opzioni di salvataggio sicuro in dosya.",
  "category": "files",
  "articleSlug": "archive-preview",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/api/src/pages/api/files/[id]/archive/index.ts, apps/api/src/lib/zip/central-directory.ts e apps/api/src/lib/container/iso/directory.ts. Il comportamento in produzione non è stato verificato nuovamente.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "anteprima archivio",
    "file zip",
    "estrarre archivio",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "c0a407fc96b1cbc6d98ad1fa070674c0967262ee0b8043f62227b9979c1c8d0e"
}
---
Con dosya puoi esaminare i file `.zip`, `.iso` e `.img` nel browser e nell'app desktop senza prima estrarre l'intero contenitore. I file EPUB e CBZ usano invece i rispettivi lettori. Un file `.img` deve contenere un'immagine ISO 9660; le immagini FAT o ext4 grezze non sono supportate da questo visualizzatore.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-workflow-map-2026-10-14.webp" alt="Esplorazione di un archivio: albero degli elementi, selezione di un file, area di anteprima e opzione di salvataggio sicuro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Controlla nomi, dimensioni e tipi di elementi supportati prima di scaricare o salvare qualsiasi contenuto dell'archivio. <a class="workflow-map-full" href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Devi poter visualizzare l'archivio salvato e tutte le cartelle che lo contengono. Un blocco completo o una cartella superiore nascosta può impedirne l'apertura.
- L'elenco è di sola lettura. I download e **Salva su dosya** sono soggetti a verifiche separate dei permessi.
- Considera non attendibili i nomi degli elementi che non conosci. dosya neutralizza i nomi visualizzati non sicuri e identifica gli elementi tramite il loro indice nella directory, ma non valuta al posto tuo un file estratto.

## Passaggi

1. In **File**, apri il file ZIP, ISO o IMG. Attendi mentre il visualizzatore mostra **Apertura…** e carica solo la directory dell'archivio.
2. Leggi il riepilogo sopra l'albero. Indica il numero totale di elementi, la dimensione dell'archivio salvato e se dosya lo ha aperto come archivio o immagine disco.
3. Espandi le cartelle in **Contenuto dell’archivio**. Le cartelle sono inizialmente chiuse, così le righe annidate di un archivio grande non vengono mostrate tutte insieme.
4. Se l'albero è lungo, inserisci parte di un nome in **Filtra elementi**. Gli elementi discendenti corrispondenti restano raggiungibili perché il filtro apre le cartelle superiori nella vista dei risultati.
5. Scegli un file idoneo. Si possono aprire gli elementi Store e Deflate, con metodi di compressione 0 e 8. Un lucchetto contrassegna un elemento cifrato; il suggerimento indica **Questa voce è protetta da password**. Gli altri metodi di compressione sono indicati come non disponibili con il rispettivo numero.
6. Controlla l'area a destra. Può mostrare anteprime di immagini, PDF, video, audio e testo leggibile. Per altri formati mostra **Scarica questo file** invece di un'anteprima.
7. Scegli **Scarica** per una copia locale o **Salva su dosya** per un nuovo file nel cloud solo dopo aver verificato che percorso, nome visualizzato e dimensione non compressa siano quelli attesi.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Anteprima di un'immagine per confrontare il nome e la dimensione dell'elemento dell'archivio con il contenuto visualizzato." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Un elemento immagine dovrebbe mostrare il proprio contenuto e una didascalia con il nome ripulito e la dimensione non compressa. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Limiti ed errori dell'elenco

dosya elenca al massimo 20.000 elementi. I dati della directory centrale ZIP e quelli delle directory ISO hanno entrambi un limite di elaborazione di 16 MiB; i nomi decodificati degli elementi hanno un limite complessivo di 2 MiB. La scansione ISO si ferma anche dopo 400 letture di directory. Se un contenitore valido supera un limite della directory, il servizio restituisce una risposta 413 e il visualizzatore invita a scaricare il file. Un risultato troncato indica **Showing the first X of Y entries**; il filtro cerca solo tra gli elementi restituiti.

**This file isn't a valid zip** o il messaggio equivalente per l'immagine disco indica che l'analizzatore ha rifiutato il contenitore. **Impossibile aprire questo archivio.** può indicare anche un problema di accesso, archiviazione o rete. Dopo aver controllato la versione del file e la connessione, riprova una volta. Se il messaggio 413 rimane, scarica l'archivio originale e ispezionalo con uno strumento locale affidabile.

Le risposte per l'indice e gli elementi dell'archivio possono essere conservate in una cache privata per un massimo di 3.600 secondi. dosya include la versione scelta nelle richieste; se un altro caricamento crea una versione più recente, chiudi il visualizzatore e apri la versione desiderata senza presumere che il vecchio albero descriva la nuova versione.

## Risultato previsto

Il pannello sinistro mostra la porzione accessibile della gerarchia dell'archivio. Quando scegli un file che si può aprire, lo stesso elemento appare a destra. La sola ispezione non crea cartelle o file estratti e non modifica l'archivio originale.

## Guide correlate

- [Visualizzare l'anteprima dei file](/files/preview-files)
- [Organizzare i file](/files/organize-files)
