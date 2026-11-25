---
{
  "articleId": "hc-copy-name-conflict",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere un conflitto di nomi durante la copia di un file",
  "summary": "Risolvi un conflitto senza sovrascrivere la destinazione, scopri come funziona il nome Copy of e riprova in sicurezza con un nome o una cartella univoci.",
  "category": "files",
  "articleSlug": "copy-name-conflict",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminati apps/api/src/pages/api/files/[id]/copy.ts, apps/api/src/lib/repo/file-copy.ts e apps/web/src/pages/files.tsx il 2026-10-14. Non è stata tentata alcuna copia in produzione.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "conflitto nome copia",
    "dettagli e copia file",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "ca2cde9e053c2fe5fc2fad639d3f296223a05c761f15a1fabc78e1f80342cff8"
}
---
dosya non sostituisce mai silenziosamente un file esistente durante la copia. La pagina web File copia subito nella cartella corrente, senza mostrare una finestra di risoluzione dei conflitti né chiedere una destinazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" alt="Mappa chiara e scura in quattro passaggi: aprire Files, copiare un elemento, controllare un conflitto di nomi e verificare che la destinazione non sia stata sovrascritta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa adattata al tema mostra il controllo del conflitto e la necessità di mantenere entrambi gli elementi con nomi distinti. <a class="workflow-map-full" href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Come funziona il nome automatico.** Una copia nella cartella di origine usa per impostazione predefinita `Copy of {filename}`. Una copia richiesta tramite un altro client o tramite l’API in una cartella diversa usa il nome originale. Se quel nome esiste già nella destinazione, l’API restituisce `A file with this name already exists in the target folder` con stato 409.

## Procedura

1. In **File**, apri la cartella che contiene l’origine. Controlla se `Copy of {filename}` esiste già prima di scegliere **Copia** dal menu contestuale dell’origine.
2. Se non c’è conflitto, scegli **Copia**. Un’operazione web riuscita mostra **Copiato — È stata aggiunta una copia a questa cartella.**
3. Se la pagina web mostra **Copia non riuscita. — The file could not be copied**, aggiorna la cartella e cerca il nome automatico. La notifica web non mostra il testo dettagliato del conflitto dell’API.
4. Per conservare entrambi i file, rinomina o sposta l’elemento `Copy of …` esistente, poi riprova. Un client che supporta un nome esplicito o una cartella di destinazione può invece fornire un nome univoco.
5. Verifica che ID e contenuto del file preesistente nella destinazione siano invariati. Apri separatamente la nuova copia e conferma la sua nuova identità.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Anteprima immagine Campaign overview.png con dettagli su dimensione, tipo, regione, autore del caricamento, date e origine." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Il visualizzatore di riferimento mostra i metadati che distinguono un file di destinazione esistente da una copia appena creata. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Permessi e spazio di archiviazione.** La copia richiede `upload_files`, visibilità di origine e destinazione e quota sufficiente nello spazio di lavoro per l’intera dimensione del file. Un blocco del file o della cartella superiore può bloccare l’origine; una copia di sicurezza WordPress protetta nella destinazione rifiuta nuovi contenuti. La limitazione alle cartelle consente la copia solo se origine e destinazione sono entrambe entro il limite consentito.

**Altri errori di copia.** L’API può segnalare `This file is locked and cannot be copied`, `This file is inside a locked folder. Unlock the folder to copy it.`, `You don't have permission to copy files`, `Target folder not found`, errori di quota o dimensione della credenziale, `Source file not found in storage` o `Could not copy file in storage`. Correggi la condizione indicata invece di eliminare la destinazione esistente.

## Risultato previsto

Il file originale nella destinazione viene conservato byte per byte. Un nuovo tentativo riuscito crea una copia con identità separata e nome univoco, occupando uno spazio pari alla dimensione dell’oggetto copiato.

## Guide correlate

- [Visualizzare entrambi i file prima di risolvere il conflitto](/files/preview-files)
- [Rinominare o spostare l’elemento esistente nella destinazione](/files/organize-files)
