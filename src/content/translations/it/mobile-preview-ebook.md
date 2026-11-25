---
{
  "articleId": "hc-mobile-preview-ebook",
  "locale": "it",
  "revision": 1,
  "title": "Leggere un ebook nell’app mobile dosya",
  "summary": "Leggi gli ebook supportati sul dispositivo mobile, riprendi la lettura dal punto salvato, usa indice, ricerca, temi e segnalibri e risolvi gli errori di download o visualizzazione.",
  "category": "files",
  "articleSlug": "mobile-preview-ebook",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/mobile/src/files/format.ts, apps/mobile/app/file/[id]/read.tsx, apps/mobile/src/reader/BookReader.tsx, apps/mobile/src/reader/ReaderMenu.tsx, apps/mobile/src/reader/TocSheet.tsx, apps/mobile/src/reader/SearchSheet.tsx, apps/mobile/src/reader/ThemesSheet.tsx, apps/mobile/src/reader/readerPrefs.ts, apps/mobile/src/reader/reader-page/main.js, apps/mobile/src/reader/bookCache.ts. Il comportamento in produzione non è stato testato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "anteprima ebook mobile",
    "anteprime documenti mobile",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9be71b3dcb8bb08fecffce07c696ee94195055af4f4939725a21e998730841ab"
}
---
Il lettore mobile di dosya supporta EPUB, MOBI, AZW, AZW3, CBZ e FB2. CBR non è supportato perché il lettore incluso non può aprire il contenitore RAR.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" alt="Lettura di un ebook su mobile: copertina e Read o Continue reading, preparazione del download, navigazione tra le pagine, strumenti del lettore e verifica dei progressi salvati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lettura di un ebook su mobile: apri un libro supportato, scegli **Read** o **Continue reading**, attendi la preparazione, sfoglia le pagine, usa gli strumenti del lettore e verifica i progressi. <a class="workflow-map-full" href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il visualizzatore di file mostra una copertina generata e **Leggi**. Quando esistono progressi salvati, mostra la percentuale arrotondata e il pulsante diventa **Continua a leggere**.

## Passaggi

1. Apri un ebook supportato e verifica nome, formato, dimensione e indicatore di blocco.
2. Tocca **Leggi** o **Continua a leggere** e attendi che il file venga scaricato e preparato dal lettore.
3. Con i comandi nascosti, tocca il quarto esterno sinistro o destro dell’area centrale della pagina per cambiare pagina; tocca il centro per mostrare i comandi.
4. Apri il menu del lettore per **Indice**, **Cerca**, **Temi e impostazioni**, Condividi e Segnalibro.
5. Usa Indice o un risultato di ricerca per spostarti, poi continua a leggere finché non vengono salvate una nuova posizione e una nuova percentuale.
6. Chiudi e riapri il libro per verificare che riprenda dalla posizione salvata e mostri il segnalibro o i progressi previsti.

### Funzioni del lettore

La ricerca è disponibile per i formati di libro e inizia dopo aver digitato almeno due caratteri; le modalità PDF e testo semplice non la offrono. Indice comprende il sommario del libro e i segnalibri salvati. Temi e dimensione del carattere restano impostati tra i libri. I comandi **A** più piccolo e più grande cambiano la dimensione in passi di 10 punti dal 70% al 200%; i pulsanti si fermano a questi limiti. Una ricerca nell’intero libro restituisce al massimo 100 posizioni corrispondenti: affina la ricerca se il passaggio desiderato non è nell’elenco.

I link esterni vengono aperti nel browser di sistema solo se il loro URL è considerato sicuro. Condividi invia il file locale in cache tramite il pannello di sistema.

### Download, cache ed errori

I libri senza restrizioni usano la cache condivisa dei byte, di dimensione limitata, e possono essere riaperti senza scaricare di nuovo la stessa versione. Un libro in sola visualizzazione resta leggibile, ma il suo percorso locale temporaneo viene rilasciato alla chiusura del lettore. Un libro completamente bloccato senza token di sblocco riporta ai dettagli del file.

Un errore di download dalla rete mostra il relativo messaggio e **Riprova**. Se il motore WebView si arresta o il parser del libro rifiuta il file, il pannello mostra **Questo libro non si è aperto** e offre **Riprova**, **Chiudi libro** e **Dettagli file**.

## Risultato previsto

Il libro supportato si apre nella posizione salvata, la navigazione e gli strumenti del lettore rispondono, i segnalibri e i progressi restano dopo la chiusura e i file con restrizioni rispettano le regole di blocco e cache temporanea.

## Guide correlate

- [Sfogliare i file su mobile](/files/mobile-browse-files)
- [Scaricare su mobile](/files/mobile-download-file)
