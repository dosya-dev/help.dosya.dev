---
{
  "articleId": "hc-text-editor-unavailable",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere i problemi di apertura di un file di testo per la modifica",
  "summary": "Individua la causa dell'assenza del comando Modifica o della notifica Editor unavailable: limite di 2 MiB, riconoscimento del tipo, blocco, accesso ai dati e regole di caricamento.",
  "category": "files",
  "articleSlug": "text-editor-unavailable",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts e apps/api/src/pages/api/upload/init.ts il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione. Controllo mirato del codice sorgente il 2026-10-23 rispetto a apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts e al percorso di inizializzazione del caricamento: distinzione tra l'editor a pagina intera per testo non formattato e Markdown e il pannello sovrapposto nel visualizzatore, inclusi il caricamento del contenuto corrente, i comandi di salvataggio, le bozze e i controlli dei conflitti sul client. Conservata la data originale di revisione dell'intero articolo; la produzione non è stata interrogata.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "editor di testo non disponibile",
    "modifica testo nel browser",
    "guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "506d03c09a99a62f220f82e86e73bc31ad30600257779c01cdca32abb3c579a0"
}
---
L'assenza del pulsante **Modifica** dipende spesso dall'idoneità del testo, dalle dimensioni o dalla modalità di blocco del file. Un errore di caricamento appare diversamente nei due percorsi: testo non formattato e Markdown usano un errore a pagina intera, mentre gli altri testi leggibili mostrano la notifica **Editor non disponibile** nel pannello del visualizzatore.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi adattato al tema: verifica del tipo di testo, della soglia di 2 MiB, del blocco del file e dell'errore di caricamento Editor unavailable." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema diagnostico distingue i requisiti prima dell'apertura dagli errori dopo la scelta di Modifica. <a class="workflow-map-full" href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Controlla la dimensione del file in **Dettagli**. L'anteprima del testo e Modifica usano un limite esatto di 2 × 1024 × 1024 byte; un file più grande va scaricato e modificato localmente.
2. Controlla l'estensione del nome o il tipo MIME. I formati binari non supportati non ottengono l'editor di testo anche se il loro nome contiene caratteri leggibili.
3. Controlla la modalità di blocco del file stesso. Un file `full_lock` non mostra il comando **Modifica** per il testo neanche dopo lo sblocco con una password valida.
4. Se **Modifica** è presente, sceglilo una volta. Per `.txt`, `.md` e `.markdown` da File, un caricamento non riuscito rimane sulla schermata di errore a pagina intera con **Riprova**. Il pannello sovrapposto usato per gli altri testi leggibili si chiude e mostra **Editor unavailable — Could not open the text editor.** se il recupero dei dati grezzi o l'inizializzazione dell'editor non riesce.
5. Aggiorna il visualizzatore e riprova dopo aver ripristinato la connessione. Se anche l'anteprima normale non funziona, prova **Scarica**; accesso, elemento nascosto, blocco di un elemento superiore o file non trovato potrebbero impedire l'accesso ai dati grezzi.
6. Se l'apertura riesce ma il salvataggio no, considera il problema separatamente. Il messaggio **Impossibile salvare questo file.** a pagina intera o **Impossibile salvare.** nel pannello sovrapposto può dipendere da `upload_files`, spazio di archiviazione, regole sulle estensioni, concorrenza, destinazione o regole sulle copie di sicurezza bloccate.

**Regola del blocco completo.** Lo sblocco consente l'accesso ai dati senza cambiare la modalità `full_lock` memorizzata, che l'editor esclude sempre. Se autorizzato, rimuovi o cambia il blocco completo prima di riaprire il visualizzatore; altrimenti scarica il file e modificalo localmente.

**Cosa non diagnostica l'interfaccia.** La notifica Editor unavailable del pannello sovrapposto riunisce gli errori di recupero e inizializzazione in un messaggio; l'editor a pagina intera mostra l'errore di caricamento e un comando per riprovare. Nessuno dei due prova che il file sia corrotto. Non esiste un pulsante per reimpostare la cache dell'editor.

## Risultato previsto

Apri il file in CodeMirror oppure individui il requisito preciso che lo impedisce: tipo di testo non supportato, oltre 2 MiB, blocco completo del file non modificato, errore di accesso ai dati o problema temporaneo di caricamento dell'editor.

## Guide correlate

- [Modificare file di testo leggibili](/files/edit-text)
- [Usare la cronologia delle versioni dopo un errore di salvataggio](/files/version-history)
