---
{
  "articleId": "hc-desktop-find-in-text",
  "locale": "it",
  "revision": 1,
  "title": "Trovare testo nell’anteprima di un file desktop",
  "summary": "Cerca senza distinzione tra maiuscole e minuscole nell’anteprima desktop di testo non formattato, naviga tra risultati ciclici e scopri i limiti di 2 MiB e 300 Ki-caratteri per la colorazione.",
  "category": "desktop",
  "articleSlug": "desktop-find-in-text",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/desktop/src/renderer/components/files/FileViewer.tsx, apps/desktop/src/renderer/components/files/TextFindBar.tsx, apps/desktop/src/renderer/lib/use-in-file-find.ts e apps/desktop/src/renderer/lib/find-matches.ts. Verificati risultati non sovrapposti senza distinzione tra maiuscole e minuscole, navigazione ciclica, diciture esatte, limite di anteprima di 2 MiB, soglia di colorazione di 300 × 1024 unità di codice UTF-16 e campione binario di 8,192 caratteri. Non è stato trovato un test desktop dedicato alla ricerca nel testo; il comportamento in produzione non è stato riprovato.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "trovare testo desktop",
    "visualizzatore file desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 6,
  "sourceHash": "82e38fe9c16c0c509a2fb2ee9ac611b2292dc092f1155848175ee96368944e8a"
}
---
Trova cerca solo nel contenuto visualizzato dal lettore desktop di testo non formattato. Confronta senza distinguere maiuscole e minuscole, evidenzia risultati non sovrapposti e non modifica mai il file cloud.

<figure class="help-screenshot"><a href="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp" alt="Barra Find dell’anteprima testuale con campo di ricerca, contatore del risultato e comandi precedente e successivo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Trova evidenzia i risultati nel testo visualizzato senza distinzione tra maiuscole e minuscole e riprende dall’inizio o dalla fine durante la navigazione. <a href="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Apri un file di testo non formattato o di codice fino a **2 MiB**, come TXT, JSON, XML, log, YAML, TOML, INI, comuni estensioni di codice sorgente, HTML o CSS. La colorazione della sintassi si applica solo fino a **300 × 1024 unità di codice UTF-16** nel testo visualizzato; il testo più grande ma ancora visualizzabile resta ricercabile senza colori. Markdown si apre nel proprio visualizzatore di testo renderizzato o sorgente, CSV in Office Preview: nessuno dei due offre questa barra Trova nel file.

## Procedura

1. Con l’anteprima aperta, scegli **Modifica → Trova…**, oppure premi **Ctrl+F** su Windows/Linux o **Command+F** su macOS.
2. Scrivi nel campo **Trova nel file**. Il contatore diventa `current/total`; una ricerca senza risultati mostra **Nessun risultato**.
3. Premi **Invio** o scegli **Successivo** per avanzare. Usa **Maiusc+Invio** o **Precedente** per tornare indietro. Dopo l’ultima o la prima occorrenza la navigazione riparte ciclicamente.
4. Premi **Esc** per uscire da Trova e rimuovere le evidenziazioni.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Elenco file desktop dosya per aprire un file di testo supportato entro il limite di anteprima di 2 MiB." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Trova è disponibile solo dopo che il file si apre correttamente nell’anteprima testuale. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

La ricerca avviene nel documento mostrato e non invia la query come modifica al file. Quando esci dal visualizzatore, anche gli intervalli temporanei vengono rimossi.

## Risultato previsto

Ogni occorrenza visibile corrispondente alle lettere inserite è evidenziata e il risultato attivo avanza nell’ordine del documento, ricominciando alla fine.

## Risoluzione dei problemi

Se **Trova…** non è disponibile, il file corrente potrebbe essere in Markdown, Office Preview o un altro visualizzatore specializzato anziché in quello di testo non formattato. Per un file di testo oltre 2 MiB viene proposto il download invece del contenuto ricercabile.

**“Impossibile visualizzare il file come testo.”** indica che nei primi 8.192 caratteri sono stati rilevati dati binari. **“Impossibile caricare il testo del file.”** indica che la richiesta del testo raw non è riuscita; verifica accesso e connessione, poi riapri il file.

## Guide correlate

- [Installare l’app desktop](/desktop/install-and-sign-in)
- [Visualizzare l’anteprima dei file](/files/preview-files)
