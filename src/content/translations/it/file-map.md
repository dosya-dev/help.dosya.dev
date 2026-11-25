---
{
  "articleId": "hc-file-map",
  "locale": "it",
  "revision": 1,
  "title": "Esplora i file sulla mappa",
  "summary": "Usa Mappa di dosya per trovare file e cartelle in base alla posizione EXIF o all’origine del caricamento, applicare filtri per data e cartella e capire le regole di accesso e privacy.",
  "category": "files",
  "articleSlug": "file-map",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx e apps/web/src/components/map-filter-panel.tsx; Mappa in produzione non è stata interrogata indipendentemente. Verifica circoscritta del codice il 2026-10-23 rispetto a apps/api/src/lib/location/origin.ts e apps/api/src/lib/location/exif.ts: la convalida esclude la coppia Null Island (0,0), non ogni latitudine o longitudine valida pari a zero. Mantenuta la data originale della revisione completa; nessuna interrogazione di Mappa in produzione.",
  "related": [
    "hc-search-files",
    "hc-preview-files"
  ],
  "keywords": [
    "mappa file",
    "foto con dati di posizione",
    "metadati di posizione",
    "spazio di archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 7,
  "sourceHash": "2c4e75f99da34f2c859372639f23daa01b33f9a9b3ecf89d28f1110b43da6539"
}
---
Mappa mostra i segnaposto di file e cartelle con una posizione nello spazio di lavoro corrente e nelle cartelle assegnate. Un file può usare il GPS esatto estratto dai metadati dell’immagine o una coordinata approssimativa dell’origine del caricamento. Le coordinate delle cartelle indicano sempre l’origine del caricamento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-map-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-map-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-map-workflow-map-2026-10-14.webp" alt="Flusso Dosya Map che distingue i segnaposto GPS EXIF, le origini approssimative dei caricamenti, le scansioni in attesa e i filtri per cartella o data." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa i contatori e i filtri per distinguere le posizioni EXIF esatte dalle origini approssimative dei caricamenti prima di aprire un elemento sulla mappa. <a class="workflow-map-full" href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-map-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di usare i dati di posizione

dosya ricava l’origine del caricamento dalla posizione di rete fornita con la richiesta di caricamento. È approssimativa e può indicare l’uscita di una VPN, il gateway di un ufficio o una rete mobile anziché il luogo in cui è stato creato il file. Se una scansione successiva trova dati GPS EXIF, la coordinata esatta sostituisce l’origine del caricamento per il file. Una cartella non ha dati EXIF e conserva la sua origine approssimativa.

Disattivare la registrazione dell’origine dei caricamenti nello spazio di lavoro rimuove da Mappa i segnaposto di file e cartelle derivati dall’IP; quelli EXIF possono ancora comparire. Le coordinate mancanti o fuori intervallo e la coppia `(0, 0)` non vengono salvate. Un punto valido sull’equatore o sul meridiano fondamentale non viene scartato perché una coordinata è zero. I dati di posizione possono rivelare spostamenti o attività lavorative sensibili: verifica l’etichetta dell’origine prima di condividere ciò che mostra la mappa.

## Passaggi

1. Apri **Mappa** nello spazio di lavoro desiderato. Il tuo ruolo deve consentire l’accesso alla pagina dei file; altrimenti l’API restituisce `You don't have access to the files page`.
2. Leggi i valori di stato: `located` conta i segnaposto GPS EXIF, `approximate` quelli dell’origine del caricamento e `scanning…` i file ancora in attesa dell’estrazione della posizione.
3. Sul web o su desktop, scegli **Mostra posizioni approssimative** solo se le origini approssimative dei caricamenti ti sono utili. I segnaposto approssimativi sono visibili per impostazione predefinita e l’interruttore ne controlla la visibilità.
4. Usa **Tutte le cartelle** sul web o **Ovunque** su desktop per scegliere una cartella. La selezione include la cartella e tutte le sottocartelle. I membri confinati a una cartella non possono spostare il filtro della mappa fuori dalla struttura assegnata.
5. Inserisci date **Da** o **A** se necessario. Il web interpreta ogni giorno selezionato secondo i confini UTC; desktop usa quelli del giorno locale. Il filtro dei file usa il momento di acquisizione, se disponibile, altrimenti quello del caricamento; per le cartelle usa l’ora di creazione.
6. Sposta la mappa o cambia lo zoom fino all’area desiderata, scegli un segnaposto o un gruppo e verifica il nome del file o della cartella prima di continuare.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visualizzatore di file dosya per verificare identità e dettagli di un elemento aperto da un segnaposto sulla mappa." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Dopo aver aperto un file dalla mappa, confronta i dettagli nel visualizzatore con il segnaposto scelto per non confondere posizioni vicine. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Mappa limita le coordinate allo spazio di lavoro corrente e all’eventuale struttura di cartelle assegnata. I segnaposto dei file escludono file eliminati, nascosti e bloccati. Quelli delle cartelle escludono le cartelle eliminate e rispettano gli stessi filtri per struttura e data; la loro query non applica le condizioni sui file nascosti o bloccati. Le immagini raster possono usare miniature, mentre gli altri file e le cartelle usano icone. Un segnaposto di file apre il visualizzatore; uno di cartella apre la cartella in **File**.

Le risposte alle richieste di Mappa includono `Cache-Control: no-store`. Su mobile i dati dei segnaposto recuperati restano validi per cinque minuti e sono disponibili segnaposto semplici senza il pannello filtri di web e desktop.

## Risoluzione dei problemi

- **Compare `No geotagged photos yet` o `No files or folders with a location yet`.** Controlla se i file contengono GPS EXIF, se la registrazione dell’origine dei caricamenti è attiva e se la scansione è ancora in attesa.
- **Compare `All located items are approximate - enable the toggle above to see them.`.** Attiva **Mostra posizioni approssimative** oppure carica un’immagine con GPS EXIF.
- **Compare `No pins to show` dopo aver filtrato.** Scegli una cartella più ampia, rimuovi un limite di data o premi **Pulisci**. In Mappa **Pulisci** reimposta cartella, **Da** e **A**; non cambia l’interruttore delle posizioni approssimative.
- **Su mobile compare `Couldn't load your map.`** Verifica che ci siano uno spazio di lavoro attivo e una connessione di rete, poi premi **Riprova**.

## Guide correlate

- [Cercare file](/files/search-files)
- [Visualizzare l’anteprima dei file](/files/preview-files)
