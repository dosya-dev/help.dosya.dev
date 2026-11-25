---
{
  "articleId": "hc-mobile-archive-save-entry",
  "locale": "it",
  "revision": 1,
  "title": "Salvare un elemento dell'archivio su mobile",
  "summary": "Salva un elemento supportato dell'archivio su dosya mobile, scegli una destinazione consentita e scopri il limite di 4 GiB, i conflitti di nome, i permessi e la quota.",
  "category": "files",
  "articleSlug": "mobile-archive-save-entry",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente esaminato localmente il 2026-10-14 rispetto a apps/mobile/app/file/[id]/archive.tsx, apps/mobile/app/pick-archive-destination.tsx, apps/mobile/src/archive/archiveSave.ts e apps/api/src/pages/api/files/[id]/archive/save.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "salvare elemento archivio mobile",
    "strumenti file mobile",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "8fc48fc96e9663d44e2eda6ef4880ee257f007520a5c62a603fe8a0481488523"
}
---
dosya mobile può salvare come nuovo file nel cloud un elemento di un archivio ZIP, ISO o IMG già salvato. L'archivio resta invariato e il file estratto occupa spazio nello spazio di lavoro di destinazione.

<figure class="help-screenshot"><a href="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp" alt="Schema scuro in quattro passaggi con elemento dell'archivio, scelta di Save e della destinazione, verifica del risultato e aggiornamento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La procedura mostrata apre un archivio su mobile, sceglie un elemento e una destinazione, salva e riapre il risultato. <a href="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Idoneità e accesso**

L'elemento deve usare la compressione STORE o DEFLATE e non deve essere cifrato. La dimensione non compressa non può superare 4 GiB. Devi avere il permesso di caricare nella destinazione e i byte dell'archivio originale devono essere disponibili tramite il controllo di anteprima; un'origine bloccata o in sola visualizzazione può impedire l'estrazione anche se l'indirizzo del servizio non richiede separatamente il permesso di download.

## Passaggi

1. Apri l'archivio in dosya mobile e raggiungi la voce del file. Per le righe protette da password compare **Questo elemento è protetto da password e non può essere aperto.** Per la compressione non supportata compare **Questo elemento utilizza un metodo di compressione che questa app non può aprire.**
2. Apri l'azione della riga **Save _filename_ to dosya**. La schermata di destinazione si intitola **Salva in…** e mostra **Saving _filename_ from archive**.
3. Scegli una cartella in cui puoi caricare. Il blocco completo della destinazione, i limiti della radice assegnata, la mancanza del permesso di caricamento, le regole sulla dimensione dei file o lo spazio insufficiente possono impedire il salvataggio.
4. Scegli **Salva qui** e attendi il messaggio di conferma **Saved _name_ to dosya**. Se il nome è già in uso, viene aggiunto un suffisso numerico per evitare di sovrascrivere il file esistente.
5. Apri il nuovo file dalla destinazione e confronta nome e dimensione in byte con l'elemento dell'archivio.


**Errori e risoluzione**

L'API può restituire **This entry is larger than 4 GiB. Download the archive to extract it.**, **No such entry in this archive.**, **This entry's data does not match its declared size; the archive is malformed.** o **Could not write the extracted file to storage**. Correggi il problema segnalato relativo a destinazione, accesso, quota o archivio e riprova.

Il salvataggio di una cartella è un'operazione distinta che riguarda più elementi, fino a 500 file idonei; se annulli o si verifica un errore, i file già elaborati possono restare salvati. Un errore su un singolo elemento non dovrebbe creare un record di destinazione utilizzabile. Se elimini in seguito il file estratto, l'elemento originale resta nell'archivio.

## Risultato previsto

Un elemento idoneo viene trasferito in streaming nella cartella scelta come file dosya separato, riceve un nome sicuro in caso di conflitto e lascia intatto l'archivio originale.

## Guide correlate

- [Esplorare i file su mobile](/files/mobile-browse-files)
- [Controllare i duplicati](/files/review-duplicates)
