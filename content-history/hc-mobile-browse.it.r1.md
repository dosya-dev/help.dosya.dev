---
{
  "articleId": "hc-mobile-browse",
  "locale": "it",
  "revision": 1,
  "title": "Sfogliare i file copiati dal telefono",
  "summary": "Passa allo spazio di lavoro corretto, esplora o cerca nelle cartelle cloud, carica altri risultati e apri un elemento copiato senza confonderlo con l’originale sul telefono.",
  "category": "files",
  "articleSlug": "mobile-browse-files",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato dalle implementazioni locali in apps/mobile/src/files/FileBrowser.tsx, WorkspaceHeader.tsx, api.ts, hooks.ts e apps/mobile/app/search.tsx e dai relativi test. Il contenuto in produzione non è stato controllato perché questa revisione è in attesa di rilascio.",
  "related": [
    "hc-search-files",
    "hc-preview-files",
    "hc-switch-workspaces",
    "hc-mobile-rename-file",
    "hc-mobile-move-file"
  ],
  "keywords": [
    "sfogliare file su telefono",
    "anteprima file su telefono",
    "foto copiate",
    "archiviazione cloud",
    "copia di sicurezza dei file"
  ],
  "sourceRevision": 6,
  "sourceHash": "1be2e36dc837713f527bb2341c81f6e3aad1a17fead4be642198b8fc2d73ba42"
}
---
La sezione File dell’app mobile elenca il contenuto dello spazio di lavoro attivo, tenendo conto di appartenenza, limitazione alle cartelle, regole di visibilità, cartella attuale e filtro scelto. Un file nel cloud è indipendente da un originale ancora presente nella libreria foto del telefono.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" alt="Percorso di esplorazione mobile nel cloud: scelta dello spazio di lavoro, filtri delle cartelle, ricerca, paginazione e anteprima." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verifica lo spazio di lavoro prima di filtrare, cercare o aprire un file dall’elenco nel cloud. <a class="workflow-map-full" href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri la scheda **File**. Usa il nome dello spazio di lavoro in alto per cambiarlo se la copia di sicurezza cercata si trova altrove.
2. Dalla radice dello spazio di lavoro apri **Mobile Backup**, il nome del dispositivo, **Camera Roll**, l’anno di acquisizione e il mese a due cifre. Il sistema archivia i contenuti in base al mese di acquisizione locale del telefono.
3. Scegli **Tutto**, **Docs**, **Immagini**, **Video** o **Nascosto**. I risultati nascosti dipendono comunque dalle tue regole di visibilità; un filtro non rivela elementi che il tuo account non può vedere.
4. In **Tutto**, scegli **Recenti**, **Più vecchi**, **Nome A-Z**, **Nome Z-A**, **Più grandi** o **Più piccoli**. Passa dalla lista alla griglia secondo necessità. I filtri per la libreria multimediale e i documenti mantengono la propria visualizzazione e non offrono tutti i controlli di ordinamento dell’elenco alla radice.
5. In **File**, scorri verso il basso per aggiornare dopo un caricamento. Avvicinandoti alla fine dell’elenco si carica automaticamente la pagina API successiva: la prima pagina visibile non comprende necessariamente tutta la cartella.
6. Tocca un file per aprire il visualizzatore supportato. La sequenza precedente/successivo contiene i file già caricati dall’elenco; carica altre pagine prima di aprire il file se ti aspetti un elemento più avanti nella sequenza.
7. Se non conosci la posizione, premi **Cerca** nell’intestazione dello spazio di lavoro. Inserisci un nome in **Cerca file e cartelle**, poi scegli **Tutto**, **File** o **Cartelle** e ordina per **Nome A-Z**, **Nome Z-A**, **Più recenti per primo** o **Più vecchi per primo**.

La ricerca e l’esplorazione delle cartelle restano nello spazio di lavoro attivo. Un membro limitato a una cartella parte dal punto consentito e non può uscire da tale limite tramite la navigazione mobile. I permessi del ruolo regolano anche azioni come **Nuova cartella**, rinomina, spostamento e caricamento; aprire un file non implica il permesso di modificarlo.

Per le Live Photo, la griglia può riunire immagine fissa e componente animata in un solo elemento visivo. La lista può mostrare il file associato sotto di esso. Questa differenza di visualizzazione non crea né elimina oggetti archiviati.

Se una richiesta dell’elenco non riesce, File mostra **Impossibile caricare i file.** e **Riprova**. **Questa cartella è vuota** indica che la cartella e il filtro attuali non hanno restituito elementi visibili. Per una ricerca non vuota senza corrispondenze visibili tra file e cartelle compare **Nessun risultato**. Controlla spazio di lavoro, cartella, ortografia, filtro e ambito del ruolo prima di concludere che la copia abbia perso l’elemento.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Schede di download dei client mobili con scheda File, intestazione dello spazio di lavoro, ricerca e visualizzatori di file." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Installa il client nativo corrispondente per esplorare gli oggetti nel cloud e usare i visualizzatori specifici della piattaforma. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Aggiornando lo spazio di lavoro e la cartella corretti, l’oggetto copiato nel cloud appare nel percorso del mese di acquisizione. Aprendolo usi il visualizzatore mobile senza modificare l’originale nella libreria del telefono né i dati archiviati nel cloud.

Per verificare una copia recente, confronta nome e destinazione del file con lo stato nella scheda **Copia di sicurezza**. Eliminare un originale dal telefono non rimuove la copia nel cloud; eliminare o modificare un file nel cloud è un’azione distinta regolata dai permessi dello spazio di lavoro.

## Guide correlate

- [Cercare file](/files/search-files)
- [Visualizzare l’anteprima dei file](/files/preview-files)
- [Cambiare spazio di lavoro](/account/switch-workspaces)
- [Rinominare un file nel cloud dal telefono](/files/mobile-rename-file)
- [Spostare un file archiviato dal telefono](/files/mobile-move-file)
