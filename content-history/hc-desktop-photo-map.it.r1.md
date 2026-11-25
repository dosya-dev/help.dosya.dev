---
{
  "articleId": "hc-desktop-photo-map",
  "locale": "it",
  "revision": 1,
  "title": "Aprire la mappa delle foto nell’app desktop",
  "summary": "Apri la mappa dello spazio di lavoro attivo, distingui posizioni GPS e approssimative, gestisci errori di scansione o sfondo e apri file o cartelle sulla mappa.",
  "category": "desktop",
  "articleSlug": "desktop-photo-map",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-pins.ts, apps/desktop/src/renderer/lib/map/map-cluster.ts, apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts e apps/desktop/tests/e2e/map.spec.ts. Verificati origini EXIF/IP, controllo dell’impostazione di origine del caricamento, conteggi, stati vuoti e dello sfondo, inquadratura iniziale, destinazioni dei clic e sola lettura. Il comportamento in produzione non è stato riprovato.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "mappa foto desktop",
    "mappa duplicati e contenuti multimediali desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "715f051dfa1b54aa714d79e834913c8885a67ebe5c5f3aaff3dd7ac4c0f43fa9"
}
---
La **Mappa** desktop mostra le posizioni disponibili nello spazio di lavoro attivo. I metadati GPS delle foto creano segnaposto esatti; se la registrazione dell’origine dei caricamenti è attiva nello spazio, i dati IP possono creare posizioni approssimative di file o cartelle, mostrate per impostazione predefinita.

<figure class="help-screenshot"><a href="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp" alt="Map dello spazio di lavoro con segnaposto GPS esatti, posizioni approssimative di caricamento, conteggi e stati vuoti." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>L’indicatore di stato distingue posizioni GPS, approssimative e ancora in scansione nello spazio di lavoro attivo. <a href="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Accedi, scegli lo spazio di lavoro desiderato e seleziona **Mappa** nella navigazione desktop. La mappa legge le posizioni accessibili; aprirla non aggiunge metadati GPS, non sposta file né modifica la cronologia dei caricamenti.

## Procedura

1. Leggi l’indicatore di stato: riporta valori come **2 con posizione**, **3 approssimative** e **1 in scansione…**.
2. Lascia attivo **Mostra posizioni approssimative** per includere le posizioni IP di caricamento registrate, oppure disattivalo se vuoi solo elementi derivati da GPS. L’interruttore non può ripristinare dati approssimativi che l’impostazione di origine dei caricamenti non ha registrato.
3. Lascia che il primo insieme di risultati venga inquadrato automaticamente. L’inquadratura iniziale è limitata allo zoom 12, così i segnaposto vicini mantengono il contesto.
4. Scegli un segnaposto di file per aprirne il visualizzatore. Se selezioni un segnaposto di cartella, la cartella si apre in **File**.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Navigazione dello spazio di lavoro desktop dosya con destinazione Map e percorso di ritorno a Files." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Un segnaposto di file selezionato apre il visualizzatore, mentre uno di cartella riporta alla sua posizione in Files. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Le coordinate esatte provengono dai dati EXIF, mentre quelle approssimative possono riflettere una rete di caricamento anziché il luogo di creazione del contenuto. Considera la differenza prima di usare un segnaposto come prova della posizione di una persona.

## Risultato previsto

Gli elementi localizzati accessibili compaiono nello spazio di lavoro scelto. Scegli un segnaposto per aprire il file o la cartella associati senza modificarli.

## Risoluzione dei problemi

**“La mappa di sfondo al momento non è disponibile. I segnaposto funzionano comunque.”** indica che lo sfondo non si è caricato; i segnaposto restano interattivi.

**“Nessuna foto geolocalizzata”** appare quando non ci sono elementi localizzati. Se l’elaborazione continua, la pagina mostra invece **“Nessun file o cartella con dati di posizione”** e **“Ricerca della posizione nei file in corso…”**. Con le posizioni approssimative nascoste, **“Nessun segnaposto”** può essere seguito da **“Tutte le posizioni sono approssimative. Attiva l’opzione sopra per visualizzarle.”**

Se non compaiono segnaposto o cartelle approssimative, verifica che la registrazione dell’origine dei caricamenti sia attiva per lo spazio di lavoro. Disattivarla esclude dalla mappa i dati derivati dall’IP; l’interruttore delle posizioni approssimative filtra solo le voci restituite dall’API.

## Guide correlate

- [Esplorare la mappa](/files/file-map)
- [Esaminare i duplicati](/files/review-duplicates)
