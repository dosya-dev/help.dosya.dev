---
{
  "articleId": "hc-desktop-archive-viewer",
  "locale": "it",
  "revision": 1,
  "title": "Esplorare un archivio nell'app desktop",
  "summary": "Esplora il contenuto di ZIP, ISO e IMG senza estrarre l'intero archivio, visualizza gli elementi supportati e salva in dosya cartelle fino a 500 file.",
  "category": "desktop",
  "articleSlug": "desktop-archive-viewer",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente esaminato localmente il 2026-10-14 rispetto a apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/desktop/src/renderer/lib/archive-tree.ts, apps/desktop/src/renderer/lib/archive-save.ts, apps/api/src/lib/archive-entries.ts, apps/desktop/src/renderer/components/files/ArchiveViewer.test.tsx, apps/desktop/src/renderer/lib/archive-tree.test.ts e apps/desktop/src/renderer/lib/archive-save.test.ts. Verificati contenitori e metodi di compressione supportati, limite di 2 MiB per il testo, limite di visualizzazione di 200.000 caratteri, limite di 500 file per il salvataggio di cartelle e messaggi di errore. Il comportamento in produzione non è stato verificato nuovamente.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "visualizzatore archivi desktop",
    "visualizzatore file desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "6bddba2521e2416142200782207e2b130558578ee6536e5539fd60ca7a439fcc"
}
---
Il visualizzatore di archivi dell'app desktop elenca i file ZIP e le immagini disco ISO/IMG senza estrarre prima l'intero contenitore in una cartella locale. Puoi esplorare gli elementi in sola lettura; **Scarica questo file**, **Salva su dosya** e **Salva tutto su dosya** hanno effetti distinti.

<figure class="help-screenshot"><a href="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp" alt="Albero di un archivio ZIP o di un'immagine disco nel visualizzatore, con anteprima e opzioni per scaricare e salvare in dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Esplora gli elementi senza estrazione completa, poi scegli consapevolmente un download locale o una nuova copia cloud. <a href="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Apri un file `.zip`, `.iso` o `.img` che puoi visualizzare. I file EPUB e CBZ si aprono invece nel lettore. L'anteprima degli elementi ZIP supporta il metodo senza compressione 0 e deflate 8; gli elementi cifrati restano nell'elenco ma non si possono aprire.

## Passaggi

1. Apri l'archivio e controlla il numero di elementi e la dimensione. Le cartelle sono inizialmente chiuse per evitare di espandere subito alberi molto grandi.
2. Espandi la cartella che ti serve e scegli un elemento. Puoi visualizzare in anteprima immagini, video, audio, PDF e testo supportato se l'elemento è leggibile.
3. Per il testo, la dimensione non compressa dell'elemento deve essere al massimo **2 MiB**. La visualizzazione si interrompe dopo **200.000 caratteri**, anche se la richiesta elabora l'intero elemento scelto.
4. Scegli **Scarica questo file** per salvare l'elemento tramite la procedura del sistema operativo.
5. Scegli **Salva su dosya** per un elemento o **Salva tutto su dosya** per una cartella. Scegli una destinazione nello spazio di lavoro attivo. Puoi salvare cartelle con al massimo **500 file**; le copie create nel cloud occupano spazio e possono essere eliminate in seguito come normali file.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Raccolta dell'app desktop dosya con l'archivio originale e le copie estratte salvate esplicitamente." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Gli elementi salvati appaiono come file cloud indipendenti solo dopo un salvataggio esplicito in dosya. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

L'avviso di completamento riporta quanti elementi sono stati salvati, saltati o non salvati e segnala un eventuale annullamento. Consultare l'elenco o un'anteprima non crea file estratti nel cloud.

## Risultato previsto

L'albero mostra gli elementi indicizzati sicuri senza decomprimere l'intero contenitore. Il salvataggio esplicito crea nuovi elementi in dosya nella destinazione scelta; il download crea solo una copia locale.

## Risoluzione dei problemi

Per lo stato 422, il visualizzatore indica **“This file isn't a valid zip”** o il messaggio corrispondente per l'immagine disco. Lo stato 413 appare come **“This archive is too large to list”**; altri errori dell'indice mostrano **“This archive could not be opened”**. Usa **Scarica il file** se il contenitore non è supportato o è danneggiato.

Una cartella troppo grande mostra **“This folder has … files. Save smaller folders (up to 500), or download the archive.”** Gli elementi cifrati e la compressione ZIP non supportata devono essere estratti con un altro strumento per archivi.

## Guide correlate

- [Installare l'app desktop](/desktop/install-and-sign-in)
- [Anteprima dei file](/files/preview-files)
