---
{
  "articleId": "hc-text-editor-find-in-file",
  "locale": "it",
  "revision": 1,
  "title": "Cercare testo in un file di testo dosya",
  "summary": "Cerca un termine nell’editor di testo CodeMirror, passa tra i risultati senza usare le scorciatoie dei file e lascia il documento invariato fino al salvataggio.",
  "category": "files",
  "articleSlug": "text-editor-find-in-file",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts e apps/api/src/pages/api/upload/init.ts il 2026-10-14. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione. Controllo mirato del codice il 2026-10-23 rispetto a apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts e al percorso di inizializzazione del caricamento: distinzione tra editor a pagina intera per testo non formattato/Markdown e finestra del visualizzatore, inclusi caricamento dei contenuti correnti, comandi di salvataggio, bozze e controlli dei conflitti sul client. Conservata la data originale della revisione completa; produzione non verificata.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "editor testo cerca nel file",
    "modifica testo nel browser",
    "Guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "0bfed7c62dac15ec193de988adb6ed1b9e68ebc7043e122c565b03a845dc44c9"
}
---
Gli editor dosya nel browser usano la ricerca di CodeMirror. Da File, `.txt`, `.md` e `.markdown` aprono l’editor a pagina intera; altri testi leggibili riconosciuti aprono il visualizzatore sovrapposto. La ricerca cambia solo selezione e area visibile; non crea una versione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi adattato al tema: apri un file di testo supportato, avvia la ricerca nell’editor, passa tra i risultati e termina la ricerca senza salvare." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il flusso distingue la ricerca nell’editor dalla casella di ricerca nella pagina File. <a class="workflow-map-full" href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

**Prima della ricerca.** Il pulsante **Modifica** dell’editor appare solo per un nome o tipo MIME riconosciuto come testo, un file non superiore a 2 MiB e non in modalità `full_lock`.

## Passaggi

1. Apri il file di testo in File e scegli **Modifica** nell’intestazione del visualizzatore. Attendi la barra del nome e il documento modificabile. L’editor a pagina intera carica i contenuti correnti; quello sovrapposto usa la versione scelta nell’anteprima.
2. Premi Ctrl+F su Windows/Linux o Command+F su macOS. L’editor a pagina intera apre la propria barra di ricerca anche dall’anteprima Markdown, riportando in vista il pannello sorgente. In quello sovrapposto fai prima clic nel documento per dare il focus a CodeMirror.
3. Inserisci una parola o frase distintiva nel pannello di ricerca CodeMirror. Usa le opzioni di punteggiatura esatta o maiuscole solo se presenti e necessarie.
4. Passa al risultato successivo o precedente con i comandi del pannello o le scorciatoie mostrate. Guarda la selezione attiva nel documento invece del contatore della ricerca nella pagina del browser.
5. Se non ci sono risultati, accorcia il termine e controlla spazi, punteggiatura e contenuto caricato. Una riga Versioni precedente fornisce byte storici solo all’editor sovrapposto; quello a pagina intera recupera il contenuto corrente.
6. Chiudi il pannello di ricerca quando hai finito. Esci dall’editor se hai solo consultato il testo. Salva le modifiche intenzionali con **Salva** nell’editor a pagina intera o **Salva versione** in quello sovrapposto.

**Non confondere le due ricerche.** **Cerca file…** cerca nomi di file e cartelle nell’elenco File. Ctrl/Command+F con il focus nell’editor cerca nel documento caricato. La ricerca nella pagina del browser può apparire se il focus è fuori da CodeMirror.

## Risultato previsto

L’editor passa tra le occorrenze del termine mentre il file resta invariato. La ricerca non crea nuove versioni. Il salvataggio usa **Salva** nell’editor a pagina intera o **Salva versione** in quello sovrapposto.

## Guide correlate

- [Modificare testo supportato nel browser](/files/edit-text)
- [Controllare le versioni prima di modificare il contenuto](/files/version-history)
