---
{
  "articleId": "hc-edit-text",
  "locale": "it",
  "revision": 1,
  "title": "Modificare un file di testo nel browser",
  "summary": "Modifica nel browser dosya i file di testo supportati fino a 2 MiB, salva il contenuto completo come nuova versione e gestisci in sicurezza gli errori di salvataggio online.",
  "category": "files",
  "articleSlug": "edit-text",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verifica locale rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts, apps/api/src/pages/api/upload/init.ts e apps/api/src/lib/upload/init-gates.ts. Il comportamento in produzione non è stato riprovato. Controllo mirato del codice il 2026-10-23 rispetto a apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts e al percorso di inizializzazione del caricamento: distinzione tra editor a pagina intera per testo non formattato/Markdown e pannello sovrapposto del visualizzatore, inclusi caricamento del contenuto attuale, comandi di salvataggio, bozze e controlli dei conflitti sul client. Mantenuta la data originale di revisione completa; la produzione non è stata interrogata.",
  "related": [
    "hc-preview-files",
    "hc-version-history"
  ],
  "keywords": [
    "modificare file di testo",
    "editor nel browser",
    "salvare testo",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 7,
  "sourceHash": "46978778fbb89a7c778dc0e00dc3ad7dd89a49e154075d1a12115e8224f86cd9"
}
---
Il visualizzatore nel browser può modificare i file di testo riconosciuti fino a 2 MiB. Il salvataggio carica tutto il contenuto dell’editor come nuova versione dello stesso file dosya; non salva automaticamente ogni digitazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-light-href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/edit-text-workflow-map-2026-10-14.webp" alt="Flusso di modifica del testo nel browser: apertura di un file supportato, salvataggio e verifica della nuova versione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Apporta una modifica controllata nell’editor a schermo intero, salva l’intero documento e verifica la versione risultante prima di concludere. <a class="workflow-map-full" href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-light-href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## File supportati e permessi

Il riconoscimento comprende estensioni comuni per testo non formattato, codice sorgente, configurazione, markup, dati, sottotitoli, shell e diff. Sono idonei anche nomi senza estensione come `README`, `LICENSE`, `Dockerfile`, `Makefile` e file nascosti noti; un’altra possibilità sono i tipi MIME testuali riconosciuti. L’editor offre modalità sintattiche per TypeScript e JavaScript, Python, JSON, Markdown, CSS, HTML, SQL, YAML, Rust e Go, con testo non formattato come alternativa.

Il comando **Modifica** è disponibile se il testo viene riconosciuto, la dimensione archiviata è al massimo 2 MiB e il file non è bloccato completamente. Il salvataggio deve comunque superare i controlli di caricamento: appartenenza allo spazio di lavoro, permesso **Carica i file**, restrizione alla cartella, destinazione attiva, regole di blocco, dimensione ed estensione, quota di spazio e trasferimenti simultanei. Un file in sola lettura o altrimenti limitato può quindi aprirsi nell’editor ma non essere salvato.

## Passaggi

1. Apri il file da **File** in un browser web. Controlla il nome nell’intestazione prima di scegliere **Modifica**.
2. Per `.txt`, `.md` e `.markdown`, Files apre un editor CodeMirror a pagina intera con il contenuto attuale, anche se era stata visualizzata una versione precedente. Gli altri testi leggibili riconosciuti si aprono nel pannello sovrapposto del visualizzatore con la versione selezionata in anteprima. Entrambi mandano a capo le righe lunghe; l’editor a pagina intera segue il tema dell’app, mentre il pannello usa un tema scuro per il codice.
3. Apporta la modifica necessaria. Usa il normale comando Annulla dell’editor per annullare una digitazione non salvata.
4. Scegli **Salva** nell’editor a pagina intera o **Salva versione** nel pannello. Il pulsante diventa **Salvataggio…** mentre dosya invia il testo completo. A pagina intera salva anche Ctrl+S o Command+S. Se il controllo prima del salvataggio segnala un’altra versione, esamina il conflitto prima di procedere.
5. In caso di successo, l’editor a pagina intera mostra **Salvato come nuova versione**, aggiorna lo stato salvato e resta aperto. Il pannello mostra **Saved — File saved as new version.**, si chiude e aggiorna il visualizzatore.
6. Riapri il file, verifica il passaggio modificato e usa **Versioni** se devi confrontare il contenuto precedente.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Riferimento del visualizzatore file: posizione del comando Edit nell’intestazione e controllo della versione nei dettagli." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Questo riferimento mostra il percorso nel pannello del visualizzatore. Testo semplice e Markdown aprono ora un editor separato a pagina intera; usa il comando Version history o torna a Files per verificare la versione salvata. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Salvataggio e recupero

La chiusura non carica il contenuto corrente del buffer. L’editor a pagina intera offre **Continua a modificare** o **Scarta modifiche** quando esci con modifiche non salvate e richiede l’avviso del browser se ricarichi o chiudi la scheda. Se l’archiviazione del browser è disponibile, salva bozze locali e può offrire **Ripristina** o **Scarta** a una successiva apertura compatibile; non è un salvataggio automatico nel cloud né un recupero garantito. Il pannello non ha conferma dedicata per modifiche non salvate né recupero di bozze locali: copia altrove il testo importante prima di chiuderlo.

L’editor a pagina intera controlla la presenza di un’altra versione salvata prima del caricamento e può offrire **Annulla**, **Sovrascrivi** o **Salva come copia**. Sovrascrivi aggiunge la bozza come nuova versione corrente; Salva come copia crea un file separato nella stessa cartella e lo apre. Il pannello non ha questo controllo dei conflitti. Nessuna delle due richieste di salvataggio include una verifica atomica della versione attesa: coordina le modifiche simultanee anche senza avvisi.

Un errore di caricamento a pagina intera resta visibile con **Riprova**; nel pannello, un errore di caricamento lo chiude e mostra **Editor unavailable — Could not open the text editor.** Controlla accesso e connessione prima di riaprire. Gli errori di salvataggio appaiono come **Impossibile salvare questo file.** nell’editor a pagina intera o **Impossibile salvare.** nel pannello, con dettagli come **Impossibile avviare il caricamento.** o **Impossibile salvare**. Conserva il buffer e risolvi la causa legata a permessi, regole, quota, blocco o rete. Dopo una risposta incerta controlla il contenuto attuale prima di presumere che non sia stato salvato. La pulizia delle sessioni scadute recupera quelle di caricamento abbandonate; l’interfaccia non garantisce il rilascio immediato dei posti di trasferimento occupati.

Il salvataggio non modifica l’oggetto di archiviazione sul posto: registra una nuova versione dello stesso file. Le versioni precedenti restano secondo i limiti di conservazione e di versione dello spazio di lavoro e possono essere ripristinate finché disponibili. Un ripristino successivo è una modifica separata; l’uscita senza salvare non crea una versione.

## Risultato previsto

Il contenuto modificato si riapre con la stessa identità del file e la cronologia mostra una nuova versione salvata. Se il salvataggio è stato rifiutato prima di ogni scrittura, la versione precedente resta quella corrente. Conserva la bozza separatamente e verifica il contenuto attuale se la risposta era incerta.

## Guide correlate

- [Anteprima dei file](/files/preview-files)
- [Cronologia delle versioni](/files/version-history)
