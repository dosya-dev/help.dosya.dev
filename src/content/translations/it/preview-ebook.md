---
{
  "articleId": "hc-preview-ebook",
  "locale": "it",
  "revision": 1,
  "title": "Visualizza un ebook in dosya",
  "summary": "Leggi gli ebook supportati nel visualizzatore web, usa l’indice, la ricerca, i segnalibri, i temi e l’avanzamento salvato in locale e risolvi i problemi di apertura.",
  "category": "files",
  "articleSlug": "preview-ebook",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/web/src/components/book-viewer.tsx, apps/web/src/lib/reader/readingState.ts, apps/web/src/lib/helpers.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "anteprima ebook",
    "anteprima di documenti e dati",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b302d1a0618681152a1c8a6835a034f7c4b3f7ad2685ec66d36d9d71d6ef492f"
}
---
Il lettore web apre file EPUB, MOBI, AZW3, FB2 e CBZ con il motore di lettura integrato. Puoi navigare tra le pagine, consultare l’indice, cercare nel libro, aggiungere segnalibri, scegliere un tema e modificare la dimensione del testo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" alt="Anteprima di un ebook: apri un libro supportato, controlla la sezione e la percentuale di lettura, aggiungi un segnalibro salvato in locale e verifica che lo stesso browser riprenda vicino al punto salvato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Anteprima di un ebook: apri un libro supportato, controlla la sezione e la percentuale di lettura, aggiungi un segnalibro salvato in locale e verifica che lo stesso browser riprenda vicino al punto salvato. <a class="workflow-map-full" href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

La riga della posizione mostra la sezione corrente e la percentuale di lettura. Il salvataggio della posizione viene rinviato a ogni cambio pagina; i segnalibri e l’avanzamento sono conservati in questo browser per quel file. Non sono sincronizzati con altri browser o con l’app mobile.

## Passaggi

1. Apri un ebook supportato dal visualizzatore web Files e attendi che sia raggiunto il primo punto leggibile.
2. Usa **Indice**, **Pagina precedente** o **Vai avanti** per raggiungere una sezione nota.
3. Nell’anteprima dell’ebook verifica il titolo della sezione e la percentuale nella riga della posizione.
4. Usa **Cerca nel libro**, scegli un tema di lettura o usa i comandi per ridurre e ingrandire il testo secondo necessità.
5. Scegli **Aggiungi ai segnalibri**, poi verifica che il segnalibro salvato in locale sia presente in **Segnalibri**.
6. Chiudi e riapri lo stesso ebook nello stesso browser e verifica che la lettura riprenda vicino al punto salvato.

Il lettore conserva al massimo 200 risultati di ricerca per sessione. Se la richiesta del file originale non riesce, il messaggio include **Could not download the book (_status_)**; un errore del lettore può invece indicare **Impossibile aprire questo libro.** Scarica l’originale per provarlo in un altro lettore. Se cancelli lo spazio di archiviazione del browser, rimuovi anche l’avanzamento e i segnalibri salvati su questo dispositivo.

## Risultato previsto

Il libro si apre con i comandi di navigazione funzionanti e la percentuale di lettura visibile. Riaprendolo nello stesso browser, la lettura riprende dal punto salvato. Se il download o l’analisi non riesce, viene mostrato un errore al posto del lettore vuoto.

## Guide correlate

- [Visualizza l’anteprima dei file](/files/preview-files)
- [Esamina un archivio](/files/archive-preview)
