---
{
  "articleId": "hc-file-copy-verify-result",
  "locale": "it",
  "revision": 1,
  "title": "Verifica in modo indipendente la copia di un file",
  "summary": "Verifica destinazione, anteprima, dimensione, identità e coppia Live Photo del file copiato; controlla che il file originale sia ancora presente e che lo spazio usato sia aumentato.",
  "category": "files",
  "articleSlug": "file-copy-verify-result",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/copy.ts e apps/api/src/lib/repo/file-copy.ts il 2026-10-14. Lo spazio di produzione non è stato modificato.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "verificare il risultato della copia di un file",
    "precauzioni per spostare e copiare file",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "2e733aa1d692192305e01514568791c4d4a06a5d8776df56da2b16fcc76a87ad"
}
---
Una copia riuscita dovrebbe avere lo stesso contenuto del file originale, ma restare un file separato. Verifica entrambi gli aspetti prima di eliminare, rinominare, condividere o modificare uno dei due elementi.

<figure class="help-screenshot"><a href="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp"><img src="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: apri la destinazione della copia, confronta nome, dimensione, anteprima e ID file e conferma contenuto uguale e identità separata." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La mappa mostra i controlli di contenuto e identità necessari dopo aver copiato un file. <a href="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Cosa crea la copia.** Il server scrive un nuovo oggetto di archiviazione, assegna un nuovo ID file, riserva uno spazio pari alla dimensione in byte della sorgente e imposta nuove date di creazione e aggiornamento. Conserva le date utili della sorgente, l’hash del contenuto e il suo stato, ma registra l’attore e il client correnti come autore del caricamento e origine. Commenti, link di condivisione e identità del file sorgente non vengono trasferiti al nuovo elemento.

## Passaggi

1. Dopo **Copia** sul web, resta nella cartella corrente e trova `Copy of {filename}`. Altri client API possono copiare in una cartella diversa, usando il nome originale o un nome specificato.
2. Apri sorgente e copia separatamente. Confronta il contenuto dell’anteprima, il tipo e la dimensione esatta in byte mostrata. Se il flusso richiede un checksum, usa l’hash del contenuto conservato oppure scarica entrambi gli oggetti e calcola i rispettivi hash.
3. Confronta gli identificativi nei rispettivi URL o nelle risposte API. Devono essere diversi: se trovi lo stesso ID due volte, sei tornato alla sorgente anziché alla copia.
4. Verifica che l’originale compaia ancora nella sua cartella e che lo spazio usato nello spazio di lavoro sia aumentato della dimensione completa dell’oggetto copiato.
5. Per una Live Photo, verifica sia la foto sia il video associato. **Copied — The photo was copied, but its video could not be.** indica che l’operazione ha copiato solo una parte della coppia.

**Il nuovo elemento non compare.** Aggiorna la pagina prima di riprovare. La pagina web mostra **Copy failed — The file could not be copied** per diversi errori del server, tra cui un conflitto di nome, una sorgente bloccata, permessi `upload_files` insufficienti, una destinazione non visibile, un vincolo di cartella, una quota insufficiente, un oggetto sorgente mancante o un errore di copia nell’archiviazione. Controlla se il risultato esiste già, per evitare una seconda copia inutile dopo una risposta tardiva.

**Indipendenza dopo la verifica.** Se rinomini, sposti o cestini la copia, la sorgente resta invariata. La condivisione della sorgente non concede automaticamente accesso al nuovo file. Considera la nuova origine e il nuovo autore del caricamento come dati relativi alla creazione della copia, non come provenienza immutabile dei byte originali.

## Risultato previsto

Sorgente e copia mostrano contenuti corrispondenti in anteprima, riportano la stessa dimensione e hanno ID diversi. La sorgente resta intatta, la copia è gestibile separatamente e la quota riflette l’oggetto aggiuntivo.

## Guide correlate

- [Scopri la differenza tra spostare e copiare](/files/move-and-rename)
- [Segui la procedura completa di copia](/files/copy-file)
