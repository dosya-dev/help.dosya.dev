---
{
  "articleId": "hc-media-troubleshoot-missing-artwork",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere i problemi di una copertina dell’album mancante",
  "summary": "Ripristina la copertina su mobile verificando l’analisi avviata dalla riproduzione, i contenitori supportati, il limite di 50 MiB per il file e di 2 MiB per l’immagine.",
  "category": "files",
  "articleSlug": "media-troubleshoot-missing-artwork",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/mobile/src/player/metadata/extract.ts, apps/mobile/src/player/metadata/id3.ts, apps/mobile/src/player/metadata/mp4.ts e apps/mobile/src/player/InfoSheet.tsx. Il comportamento in produzione non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "risolvere copertina mancante",
    "controllo metadati contenuti multimediali",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "975d1b153b783dde83c3b2daeec5ce66dbf747ca6da5ab487c7c3e292184c979"
}
---
La copertina dell’album compare solo quando il lettore mobile estrae un’immagine incorporata supportata e la scrive nella cache locale dei metadati. Non esiste un comando sul server per aggiornare la copertina.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-light-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" alt="Flusso in tema chiaro con riproduzione del brano corrente, controllo di Track info, verifica della copertina incorporata e della versione corretta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il flusso controlla il brano corrente, legge Info brano, verifica la copertina incorporata e la versione corretta senza istruzioni tagliate. <a class="workflow-map-full" href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-light-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Requisiti della copertina**

Avvia la riproduzione affinché l’app metta l’audio nella cache e avvii l’analisi. Sono supportate immagini ID3 in MP3 e copertine nei contenitori della famiglia MP4. Per analizzare i tag il file audio completo deve essere di massimo 50 MiB; le copertine incorporate oltre 2 MiB vengono ignorate da entrambi i parser.

## Passaggi

1. Riproduci il brano desiderato nell’app mobile dosya. Verifica che nome, dimensione e data e ora di modifica corrispondano alla versione prevista.
2. Apri **Info brano**. Se compaiono titolo, artista o album ma non la copertina, l’immagine potrebbe mancare, essere troppo grande, non valida o non scrivibile nella cache locale.
3. Esamina l’audio originale con un editor di tag affidabile. Incorpora una copertina JPEG o PNG nel contenitore supportato, mantenendola entro 2 MiB.
4. Carica l’audio corretto come nuova versione o sostituzione desiderata. Riprodurre ancora la vecchia versione non può riparare byte che non contenevano una copertina utilizzabile.
5. Riproduci la versione corrente e riapri **Info brano**. La chiave della cache include ID file, dimensione in byte, data e ora di modifica e versione del parser, quindi un file modificato viene analizzato di nuovo.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.png nell’anteprima del browser con File Details aperto." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Il pannello del browser illustrato aiuta a confermare identità e versione del file; la copertina è prodotta dal parser audio mobile dopo la riproduzione. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Se resta l’icona alternativa con nota musicale**

I file oltre 50 MiB saltano intenzionalmente la lettura completa dei tag. I contenitori non supportati possono essere riprodotti, ma non forniscono copertine incorporate. Un errore di scrittura locale della copertina conserva gli eventuali tag testuali: per questo titolo e artista possono apparire accanto all’icona alternativa. Rimuovere e reinstallare l’app può cancellare la cache locale, ma non può creare una copertina mancante nell’originale.

Lo screenshot dell’anteprima nel browser non mostra un elaboratore di copertine. Usalo solo per identificare file e versione correnti prima di tornare al lettore mobile.

## Risultato previsto

Dopo l’avvio della riproduzione e un’analisi locale riuscita, un brano supportato di massimo 50 MiB mostra la copertina JPEG o PNG incorporata di massimo 2 MiB.

## Guide correlate

- [Anteprima dei file](/files/preview-files)
- [Dettagli del file](/files/file-details)
