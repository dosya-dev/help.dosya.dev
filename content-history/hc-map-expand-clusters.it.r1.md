---
{
  "articleId": "hc-map-expand-clusters",
  "locale": "it",
  "revision": 1,
  "title": "Ingrandire ed espandere i gruppi sulla mappa delle foto",
  "summary": "Espandi i gruppi affollati, scopri come funzionano zoom e coordinate identiche nei client dosya e apri il file o la cartella corretti.",
  "category": "files",
  "articleSlug": "map-expand-clusters",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-14 con apps/web/src/lib/map-cluster.ts, apps/web/src/pages/map.tsx, apps/desktop/src/renderer/pages/MapPage.tsx e apps/mobile/src/map/mapHtml.generated.ts; l’interazione con i gruppi in produzione non è stata ripetuta.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "mappa espandere gruppi",
    "flussi mappa foto",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "52e1d69d7daaa4cb9a4e17650d479a4af23f8625992b3f2503b44dff105a44d9"
}
---
Mappa raggruppa le coordinate vicine per evitare centinaia di controlli sovrapposti nelle aree dense. L’indicatore riporta il numero di elementi del gruppo; sopra 999 il valore è abbreviato alle migliaia intere, per esempio `1k`.

<figure class="help-screenshot"><a href="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp"><img src="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp" alt="Flusso di espansione di un gruppo con segnaposto numerato, zoom automatico, segnaposto separati e comportamento alternativo per coordinate identiche." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Scegli un gruppo numerato per ingrandire la mappa verso i suoi elementi; usa il comportamento alternativo se più elementi condividono una coordinata e non possono separarsi. <a href="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Mappa** e trova un segnaposto con un numero maggiore di uno.
2. Scegli il gruppo. dosya calcola un livello di espansione e vi sposta la mappa; su mobile questa animazione graduale dura 350 millisecondi.
3. Ripeti la selezione se il gruppo è ancora espandibile. Il raggruppamento usa un raggio di 60 pixel e smette di calcolare nuovi livelli di espansione dopo lo zoom 16.
4. Quando compaiono i singoli segnaposto, scegli la miniatura o l’icona del file o della cartella desiderati.
5. Se lo stesso gruppo non si ingrandisce più, i suoi elementi condividono una coordinata oppure restano entro il raggio di 60 pixel allo zoom 16. Su web e desktop, scegliendolo si apre il primo file tra gli elementi campione del gruppo; se il campione contiene solo cartelle non succede nulla. Su mobile si apre il primo elemento finale, che può essere un file o una cartella.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Riferimento mobile dosya: scegliere un gruppo sulla mappa che si ingrandisce con un’animazione prima di aprire un segnaposto singolo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Su mobile un gruppo separabile si espande con un movimento della mappa di 350 ms, poi l’elemento finale scelto apre la schermata del file o della cartella. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Aumentando lo zoom, le posizioni vicine si dividono in gruppi più piccoli e poi in singoli segnaposto. Web e desktop compongono la copertina del gruppo con al massimo sei elementi campione, preferendo una miniatura di foto raster se presente. Un gruppo composto solo da origini approssimative dei caricamenti può restare unito perché gli elementi possono condividere la stessa coordinata di rete.

Scegliere un gruppo non modifica mai coordinate o contenuto dei file. L’unica azione successiva è spostare la mappa o aprire un elemento secondo il comportamento della piattaforma descritto sopra.

## Risoluzione dei problemi

- **Il numero non si divide dopo ripetuti ingrandimenti.** Gli elementi condividono una coordinata o sono ancora troppo vicini per il raggio di 60 pixel allo zoom 16. Usa il comportamento alternativo della piattaforma oppure apri **File** e identificali per cartella e nome.
- **Un gruppo di sole cartelle su web o desktop non si apre.** Il comportamento alternativo cerca un file tra gli elementi campione. Cambia lo zoom, modifica il filtro per cartella o data, oppure apri la cartella tramite **File**.
- **Il segnaposto previsto è fuori dal gruppo.** Rimuovi date restrittive o scegli una cartella più ampia; i file nascosti, eliminati e bloccati sono assenti dai dati della mappa.
- **Le origini approssimative dei caricamenti si concentrano in un punto.** Nascondi **Mostra posizioni approssimative** su web o desktop per lasciare visibili i segnaposto GPS EXIF.

## Guide correlate

- [Esplorare i file sulla mappa](/files/file-map)
- [Visualizzare l’anteprima dei file](/files/preview-files)
