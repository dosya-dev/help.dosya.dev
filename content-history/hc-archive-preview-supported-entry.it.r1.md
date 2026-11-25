---
{
  "articleId": "hc-archive-preview-supported-entry",
  "locale": "it",
  "revision": 1,
  "title": "Visualizzare l'anteprima di un elemento supportato dell'archivio",
  "summary": "Visualizza l'anteprima di un elemento idoneo controllando percorso, compressione, dimensione e limiti del visualizzatore, senza modificare l'archivio cloud originale.",
  "category": "files",
  "articleSlug": "archive-preview-supported-entry",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/pages/api/files/[id]/archive/entry.ts e apps/api/src/lib/container/refusals.ts. L'anteprima in produzione non è stata verificata nuovamente.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "anteprima elemento archivio supportato",
    "dettagli ispezione ed estrazione archivio",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "2bf3ca65facb40a37c757b6aad703d9b609017c57d4fd0161af6fac37a55a994"
}
---
dosya mostra l'anteprima degli elementi scelti direttamente da uno ZIP o da un'immagine disco supportata. L'anteprima legge un elemento e non estrae l'archivio nello spazio di archiviazione cloud.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" alt="Anteprima di un elemento dell'archivio: scegli la riga di un file idoneo con compressione Store o Deflate, verifica percorso e dimensione, apri il visualizzatore corrispondente e lascia invariato il contenitore originale." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Per visualizzare l'anteprima di un elemento dell'archivio, scegli la riga di un file idoneo con compressione Store o Deflate, verifica percorso e dimensione, apri il visualizzatore corrispondente e lascia invariato il contenitore originale. <a class="workflow-map-full" href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Prima di iniziare

- Scegli un file non cifrato. Gli elementi ZIP devono usare Store (0) o Deflate (8); gli altri metodi di compressione restano visibili ma non disponibili.
- La richiesta dell'elemento eredita i controlli di visualizzazione dell'archivio, inclusi i blocchi delle cartelle superiori e i percorsi nascosti.
- I tipi ammessi includono immagini, PDF, video, audio e testo riconosciuto. Per i contenuti multimediali la disponibilità dipende anche dalla decodifica del browser.

## Passaggi

1. Apri l'archivio in **File**, poi espandi **Contenuto dell’archivio** fino alla cartella corretta.
2. Scegli la riga del file il cui percorso e la cui dimensione non compressa corrispondono all'elemento che vuoi esaminare.
3. Controlla che la riga non mostri un lucchetto o un indicatore di compressione non supportata. Se compare, scarica l'intero contenitore e usa uno strumento locale affidabile.
4. Attendi l'apertura dell'area a destra. Un'immagine, un PDF, un file audio o un video apre il visualizzatore corrispondente; un nome file riconosciuto come testo apre l'area di testo.
5. Confronta l'anteprima con la riga scelta prima di usare **Scarica** o **Salva su dosya**.


### Limiti dell'anteprima e risoluzione dei problemi

Il testo viene caricato nell'anteprima solo fino a 2 MiB. Anche entro questo limite, il visualizzatore mostra al massimo 200.000 caratteri e indica **Showing the first 200,000 characters. Download the file to see the rest.** Il riconoscimento del testo usa il nome o l'estensione del file perché l'anteprima dell'archivio non fornisce un valore MIME.

Per un elemento idoneo più grande viene mostrato **Too large to preview inline (size)** con **Scarica questo file**. Anche per un tipo di contenuto non supportato viene mostrata la scheda di download. **Impossibile aprire questa voce.** indica che non è stato possibile recuperare l'elemento scelto; riapri il contenitore per aggiornare l'indice e verifica di non aver cambiato versione del file.

La protezione con password produce un rifiuto 409. Una compressione non supportata produce una risposta 415 che indica il metodo. Un contenitore malformato o modificato può produrre 422 anche se il file che lo contiene esiste ancora.

## Risultato previsto

L'area visualizza l'elemento scelto tramite indice numerico e lo identifica con il nome ripulito e la dimensione. L'archivio resta invariato byte per byte e non viene creato un file indipendente su dosya a meno che tu non scelga in seguito **Salva su dosya**.

## Guide correlate

- [Ispezionare un archivio prima di estrarre i file](/files/archive-preview)
- [Salvare un elemento da un archivio](/files/archive-save-entry)
