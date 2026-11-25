---
{
  "articleId": "hc-pdf-preview",
  "locale": "it",
  "revision": 1,
  "title": "Visualizzare l'anteprima di un PDF in dosya",
  "summary": "Apri un PDF con caricamento per intervalli, naviga tra le pagine, usa zoom e ricerca, stampa e gestisci documenti corrotti o non supportati senza modificare il file.",
  "category": "files",
  "articleSlug": "pdf-preview",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente rispetto a apps/web/src/components/pdf-viewer/pdf-viewer.tsx, apps/web/src/components/pdf-viewer/pdf-toolbar.tsx, apps/web/src/lib/use-pdf-find.ts e apps/web/src/components/pdf-viewer/pdf-viewer.test.tsx. La distribuzione di PDF in produzione non è stata provata e non sono state eseguite azioni in produzione.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "anteprima PDF",
    "anteprime media e documenti",
    "guida di dosya",
    "spazio di archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "2816d9a27e8ce4e171b909a34d17706a9a1fb764a533a54c4e2e9fd1ec74248d"
}
---
Il visualizzatore PDF web di dosya legge il PDF archiviato tramite richieste autenticate per intervalli. Richiede blocchi da 1 MiB e disattiva il precaricamento dell'intero file, quindi un documento grande può mostrare la prima pagina senza prima scaricare tutti i byte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" alt="Flusso dell'anteprima PDF web con barra laterale delle miniature, campo pagina, menu zoom, ricerca, stampa e download per il recupero." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa il totale delle pagine e una pagina successiva per verificare che il documento sia stato caricato oltre la copertina. <a class="workflow-map-full" href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Apri un file PDF da **File** e verifica nome, dimensione e versione scelta. Il componente PDF reimposta pagina e zoom quando cambiano file o versione.
- Sblocca un file con blocco completo prima di richiedere i dati. Si applicano comunque appartenenza allo spazio di lavoro, ambito delle cartelle, regole sui file nascosti e accesso in lettura.
- Moduli interattivi, script, firme e fedeltà dei colori in stampa possono comportarsi diversamente rispetto a un'app PDF dedicata. Scarica l'originale quando queste funzioni sono decisive.

## Passaggi

1. Attendi che l'indicatore di caricamento scompaia e verifica che la barra mostri la pagina **1 / _total_**.
2. Inserisci un numero in **Numero di pagina** e premi Invio oppure esci dal campo. dosya legge l'intero iniziale, quindi `2.9` porta alla pagina 2, poi limita il risultato tra la pagina 1 e l'ultima del documento. Senza un intero iniziale si torna alla pagina corrente.
3. Scegli **Mostra o nascondi la barra laterale** per mostrare le miniature. Questa preferenza è salvata nel browser come **dosya:pdf-sidebar** per le anteprime PDF successive.
4. Usa **Rimpicciolisci**, **Opzioni di zoom** o **Ingrandisci**. Il menu offre **Adatta alla larghezza**, **Adatta alla pagina**, 50%, 75%, 100%, 125%, 150% e 200%; i passaggi possono arrivare al 300%.
5. Scegli **Cerca** per trovare testo, poi scorri le corrispondenze. Lo scorrimento aggiorna il campo della pagina corrente; solo questa e le due pagine per lato mantengono canvas attivi per controllare la memoria.
6. Scegli **Stampa** solo dopo aver salvato altro lavoro. dosya renderizza ogni pagina a scala 2 in immagini temporanee prima di aprire la finestra di stampa del browser, operazione che può richiedere tempo e memoria per documenti lunghi.
7. Usa **Scarica** nell'intestazione del visualizzatore per salvare il PDF originale quando l'anteprima non è abbastanza fedele.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visualizzatore dosya che mostra dove restano visibili identità del PDF e dettagli durante la consultazione." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Il visualizzatore condiviso mantiene nome del file, informazioni sulla versione e accesso al download attorno ai comandi specifici del PDF. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risoluzione dei problemi

**Impossibile visualizzare questo PDF.** seguito da **Il file potrebbe essere danneggiato o usare funzioni non supportate.** indica che PDF.js non ha potuto aprire il documento. Scegli **Scarica** e prova l'originale invariato in un altro lettore. Una prima pagina lenta può dipendere dalla latenza di rete e non dalla corruzione, perché i blocchi successivi vengono recuperati su richiesta.

La stampa è una renderizzazione sul client e non aggiorna il file cloud. Anche ricerca, salti di pagina, stato della barra laterale e zoom lasciano invariati il PDF archiviato e la sua cronologia delle versioni.

## Risultato previsto

La barra mostra il numero corretto di pagine, la navigazione raggiunge quella richiesta e zoom o ricerca aggiornano solo il visualizzatore. In caso di errore è disponibile il download dell'originale senza creare o sostituire dati nel cloud.

## Guide correlate

- [Comandi delle anteprime multimediali](/files/media-preview-controls)
- [Anteprima dei file](/files/preview-files)
