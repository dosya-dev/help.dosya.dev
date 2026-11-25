---
{
  "articleId": "hc-file-origin-details",
  "locale": "it",
  "revision": 1,
  "title": "Verificare la provenienza di un file",
  "summary": "Interpreta correttamente origine, autore del caricamento, date, regione, origine dell’importazione e metadati dell’account, anche quando la copia cambia l’evento di creazione registrato.",
  "category": "files",
  "articleSlug": "file-origin-details",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/components/file-detail-panel.tsx, apps/web/src/lib/helpers.ts, apps/web/src/lib/file-columns.tsx e apps/api/src/pages/api/files/[id]/copy.ts il 2026-10-14. I metadati in produzione non sono stati interrogati.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "dettagli origine file",
    "dettagli e copia del file",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "31776e56b0e98004fb403afc877a2092603a8addd9ad48a00828af17170689f0"
}
---
**Origine** identifica il client o protocollo che ha creato il record del file corrente. È un metadato operativo utile, ma non è una catena di custodia permanente né la cartella precedente del file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi, in tema chiaro e scuro: aprire Details, esaminare sorgente, autore e data di creazione, quindi verificare che l’origine corrisponda al percorso di acquisizione previsto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema, disponibile nei due temi, mostra i campi dei metadati per capire come un file è entrato in dosya. <a class="workflow-map-full" href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Etichette disponibili.** La scheda **Dettagli** del visualizzatore mostra sempre **Peso**, **Tipo**, **Regione**, **Caricato da**, **Creato** e **Modificato**. **Origine** compare solo se il record ha un valore salvato e **Sincronizzato** solo per un file sincronizzato. Il pannello dei dettagli di File può anche mostrare **Sorgente** e **Account** specifici dell’importazione. **Info** include dettagli su posizione e versioni, ma non mostra il campo generale Origine.

## Passaggi

1. Apri l’anteprima del file e scegli **Dettagli**. Verifica nome e ID del file per non esaminare una copia dal nome simile.
2. Leggi **Origine**, se presente, insieme a **Caricato da**, **Creato** e **Modificato**. dosya associa i valori salvati a **Web**, **App desktop**, **Cellulare**, **CLI**, **WebDAV**, **S3**, **FTP** o **Importazione**. L’anteprima omette la riga se non è salvata alcuna origine; per un valore non vuoto ma sconosciuto appare `-`, come per un valore mancante o sconosciuto nella colonna Origine della tabella File.
3. Per un elemento importato, apri il pannello dei dettagli di File e confronta **Sorgente** e **Account**. Questi campi identificano la connessione di importazione e sono distinti dall’etichetta generale dell’origine.
4. Confronta **Regione** e **Sincronizzato** solo per le domande a cui rispondono. Non rivelano la cartella precedente né chi ha creato originariamente i byte fuori da dosya.
5. Se l’elemento è stato copiato, la copia mostra come origine il client usato per copiarlo e come autore del caricamento l’utente corrente, anche se le date e ore dell’originale e l’hash del contenuto possono essere stati conservati internamente.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.png nel visualizzatore di immagini con Details per dimensione, tipo, regione, autore del caricamento, creazione, modifica e Origin: Web." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot mostra il pannello dei metadati usato per interpretare l’origine di acquisizione e i dettagli del record corrente di un file. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Non dedurre una provenienza non documentata.** L’origine non indica il mittente di una condivisione, non prova la proprietà del contenuto, non conserva ogni passaggio di trasferimento e non registra la cronologia degli spostamenti. Spostare un file cambia solo il riferimento alla cartella e ne conserva l’origine; copiarlo crea un nuovo record e un nuovo evento di acquisizione.

**Se il campo manca o mostra un trattino.** Una riga assente nell’anteprima indica che il record non ha un’origine salvata. Un trattino nella tabella File può indicare un valore mancante o sconosciuto alla mappa attuale delle etichette. Per approfondire usa **Sorgente** e **Account** dell’importazione, l’autore del caricamento, date e ore, le prove di controllo o i log del client di origine.

## Risultato previsto

Puoi identificare il tipo di client supportato che ha creato il record del file e distinguerlo da autore del caricamento, connessione di importazione, regione di archiviazione, stato di sincronizzazione e cronologia delle cartelle.

## Guide correlate

- [Aprire l’anteprima per esaminare tutti i dettagli del file](/files/preview-files)
- [Organizzare un file senza cambiare il record della sua origine](/files/organize-files)
