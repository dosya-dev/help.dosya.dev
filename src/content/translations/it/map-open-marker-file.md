---
{
  "articleId": "hc-map-open-marker-file",
  "locale": "it",
  "revision": 1,
  "title": "Aprire un file dal suo segnaposto sulla mappa",
  "summary": "Riconosci i segnaposto di foto, file e cartelle su Mappa di dosya, apri l’elemento desiderato nei vari client e gestisci gruppi o posizioni approssimative.",
  "category": "files",
  "articleSlug": "map-open-marker-file",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-14 con apps/web/src/pages/map.tsx, apps/desktop/src/renderer/pages/MapPage.tsx, apps/mobile/app/map.tsx e apps/api/src/pages/api/map/pins.ts; il percorso dei segnaposto in produzione resta non verificato in questa revisione.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "mappa aprire file da segnaposto",
    "flussi mappa foto",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "f4d19c633fd9321ee6ec1d31376d94855b26f9dddc5e6dfd423afc99685a40a7"
}
---
Un segnaposto sulla mappa può rappresentare un’immagine raster, un altro tipo di file o una cartella. Verifica la forma e l’origine della posizione prima di aprirlo, soprattutto quando più caricamenti condividono una coordinata approssimativa.

<figure class="help-screenshot"><a href="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp"><img src="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp" alt="Flusso di apertura dei segnaposto che distingue miniature di foto, icone generiche di file, icone di cartelle, posizioni approssimative e gruppi numerati." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Associa la miniatura o l’icona del segnaposto al tipo di elemento, poi verifica il visualizzatore o la cartella aperta senza basarti solo sulla coordinata. <a href="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Mappa** nello spazio di lavoro corretto e applica gli eventuali filtri per cartella o data.
2. Su web o desktop, identifica il segnaposto: i file raster supportati possono mostrare una miniatura, gli altri file usano un’icona di file e le cartelle un’icona di cartella. Un segnaposto approssimativo ha anche un aspetto grafico distinto.
3. Se il segnaposto ha un numero, sceglilo per espandere il gruppo prima di scegliere un elemento. Un gruppo non espandibile su web o desktop apre il primo file campione, che potrebbe non essere quello visibile in copertina.
4. Scegli un singolo segnaposto. Web e desktop aprono un file nel visualizzatore oppure aprono **File** con la cartella selezionata.
5. Su mobile, scegli il segnaposto semplice. L’app apre la schermata del file o della cartella corrispondente.
6. Verifica nome, cartella e anteprima dopo la navigazione. Chiudi il visualizzatore o torna a Mappa se l’elemento non è quello desiderato.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Riferimento mobile dosya per seguire un semplice segnaposto verso la schermata del file o della cartella su iPhone o Android." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La mappa mobile invia ID e tipo del segnaposto scelto all’app, che sceglie il percorso del file o della cartella. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Un segnaposto di file apre esattamente il file rappresentato, mentre quello di una cartella apre la cartella corrispondente. Aprire un segnaposto non sposta, modifica, scarica o condivide l’elemento archiviato.

Solo gli elementi restituiti per l’appartenenza corrente possono diventare segnaposto. I file eliminati, nascosti e completamente bloccati sono esclusi; un membro confinato a una cartella vede coordinate solo nella struttura assegnata.

## Risoluzione dei problemi

- **La miniatura e il file aperto sono diversi.** Probabilmente hai scelto un gruppo non espandibile anziché un singolo segnaposto. Web e desktop usano uno di massimo sei elementi campione per la copertina e aprono il primo file campione.
- **Scegliere un gruppo di sole cartelle non produce effetti su web o desktop.** Cambia lo zoom o i filtri finché i segnaposto delle cartelle si separano, poi scegli l’icona della singola cartella.
- **Un file non ha un segnaposto.** Controlla la disponibilità di GPS EXIF o dell’origine del caricamento, attendi eventuali scansioni in sospeso e verifica che non sia nascosto, eliminato o bloccato.
- **La posizione sembra errata.** Un segnaposto approssimativo descrive la rete di caricamento. Consideralo un’indicazione approssimativa e verifica i dettagli del file dopo averlo aperto.

## Guide correlate

- [Esplorare i file sulla mappa](/files/file-map)
- [Visualizzare l’anteprima dei file](/files/preview-files)
