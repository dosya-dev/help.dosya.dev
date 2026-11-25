---
{
  "articleId": "hc-text-editor-open-file",
  "locale": "it",
  "revision": 1,
  "title": "Aprire un file di testo nell'editor dosya",
  "summary": "Apri file di testo supportati fino a 2 MiB, distingui l'editor a pagina intera per testo non formattato e Markdown dal pannello del visualizzatore e riconosci gli errori di caricamento.",
  "category": "files",
  "articleSlug": "text-editor-open-file",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts e apps/api/src/pages/api/upload/init.ts il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione. Controllo mirato del codice sorgente il 2026-10-23 rispetto a apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts e al percorso di inizializzazione del caricamento: distinzione tra l'editor a pagina intera per testo non formattato e Markdown e il pannello sovrapposto nel visualizzatore, inclusi caricamento del contenuto corrente, comandi di salvataggio, bozze e controlli dei conflitti sul client. Conservata la data originale di revisione dell'intero articolo; la produzione non è stata interrogata.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "editor testo aprire file",
    "modifica testo nel browser",
    "guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "11424f9226d1cb779256aedbc6790a545b4384bcb69a631fe65441d0aacc311b"
}
---
Anteprima e modifica del testo usano lo stesso rilevamento dei tipi leggibili, ma **Modifica** aggiunge due condizioni: il file deve essere al massimo di 2 MiB e non avere un blocco completo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi adattato al tema: scegliere la versione dell'anteprima di testo, verificare i requisiti di modifica, scegliere Edit e controllare che CodeMirror abbia caricato quei dati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema mostra il percorso del pannello sovrapposto al visualizzatore, in cui la versione selezionata nell'anteprima di sola lettura fornisce il contenuto iniziale. Testo non formattato e Markdown aprono ora un editor separato a pagina intera con il contenuto corrente. <a class="workflow-map-full" href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Testo riconosciuto.** dosya accetta le comuni estensioni per testo non formattato, Markdown, JSON, YAML, CSV/TSV, XML, HTML/CSS, JavaScript/TypeScript, Python, SQL, shell, configurazioni, sottotitoli e codice sorgente. Riconosce anche tipi MIME di testo e nomi senza estensione come `README`, `LICENSE`, `Dockerfile`, `Makefile` e `.env`.

## Passaggi

1. In **File**, scegli il nome del file per aprire il visualizzatore. `.txt`, `.md` e `.markdown` usano l'editor a pagina intera, che recupera il contenuto corrente indipendentemente dalla versione in anteprima. Gli altri testi leggibili riconosciuti usano il pannello sovrapposto; scegli **Ultima** oppure scegli intenzionalmente una versione precedente se vuoi partire dai suoi dati.
2. Verifica che il visualizzatore mostri testo anziché una scheda di file non supportato. L'anteprima rifiuta contenuti oltre 2 MiB e segnala che il file è troppo grande per essere visualizzato.
3. Cerca **Modifica** nell'intestazione del visualizzatore. Il comando manca per file oltre 2 MiB e per un file la cui modalità di blocco è `full_lock`.
4. Scegli **Modifica**. L'editor a pagina intera recupera i dettagli correnti e riverifica il contenuto grezzo corrente. Il pannello recupera i dati grezzi della versione selezionata nell'anteprima, inclusi i contenuti precedenti. Entrambi inizializzano CodeMirror con ritorno a capo automatico.
5. Controlla il nome del file. L'editor a pagina intera ha **Salva**; Markdown offre anche le disposizioni **Divisa**, **Modifica** e **Anteprima**, con Edit e Preview sugli schermi stretti. Il pannello ha **Salva versione** e carica il supporto sintattico per i linguaggi riconosciuti.
6. Se il caricamento non riesce, l'editor a pagina intera resta sulla schermata di errore con **Riprova**. Il pannello si chiude e mostra **Editor unavailable — Could not open the text editor.** Controlla accesso e connessione prima di riprovare.

**Nota sulla codifica.** L'anteprima riconosce i marcatori dell'ordine dei byte UTF-16 little-endian e big-endian. L'editor carica invece la risposta come testo tramite il browser: conserva una copia locale separata prima di modificare un file sensibile alla codifica.

## Risultato previsto

L'editor a pagina intera apre il contenuto corrente non formattato o Markdown con **Salva**. Il pannello apre la versione selezionata nell'anteprima con **Salva versione**. Un errore di caricamento non crea versioni ed è segnalato nell'interfaccia dell'editor pertinente.

## Guide correlate

- [Usare il flusso di modifica del testo dosya](/files/edit-text)
- [Esaminare la cronologia delle versioni del file](/files/version-history)
