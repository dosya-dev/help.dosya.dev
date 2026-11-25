---
{
  "articleId": "hc-search-current-folder",
  "locale": "it",
  "revision": 1,
  "title": "Cercare nella cartella corretta",
  "summary": "Cerca nomi di file e cartelle in una cartella dosya, scopri l’ambito non ricorsivo e l’attesa di 300 ms e risolvi i problemi dei risultati mancanti.",
  "category": "files",
  "articleSlug": "search-current-folder",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Revisione locale del 2026-10-14 tramite apps/web/src/pages/files.tsx, apps/web/src/lib/files-request.ts, apps/api/src/pages/api/files/index.ts e apps/api/src/lib/repo/repo-d1/listing.ts; non è stato effettuato accesso ai dati di ricerca di produzione. Correzione circoscritta della ricerca nella cartella verificata il 2026-10-22 rispetto a apps/api/src/lib/listing/folder-listing-core.ts e apps/api/src/pages/api/files/index.search-sort.unit.test.ts: la ricerca per nome nella cartella attuale filtra sia le righe delle cartelle sia quelle dei file; le sottocartelle non sono cercate ricorsivamente. La data di revisione dell’intero articolo e le immagini mantengono l’ambito originale. Nessuna ricerca di produzione è stata eseguita.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "cercare nella cartella attuale",
    "ricerca ordinamento e viste",
    "guida dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "a484922c74ee241190fd97c64fe3d81bfca75f8a66c1ebac5111866a146d7d5b"
}
---
Il normale campo **Cerca file…** cerca i nomi dei file e delle cartelle direttamente nella cartella indicata dal percorso di navigazione. Non esiste un selettore separato dell’ambito e gli elementi corrispondenti nelle sottocartelle non sono inclusi.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" alt="Procedura di ricerca nella cartella attuale: percorso di navigazione, inserimento del nome, aggiornamento dopo 300 millisecondi, soli elementi diretti e paginazione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Apri prima la cartella, poi cerca nelle righe dei file immediatamente al suo interno e controlla il percorso di navigazione se un risultato annidato resta fuori dall’ambito. <a class="workflow-map-full" href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. In **File** sul web, usa il percorso di navigazione o apri le cartelle fino a raggiungere quella desiderata. Per un membro limitato a una cartella, la radice apparente è la cartella di ancoraggio assegnata: le ricerche non possono risalire oltre.
2. Fai clic su **Cerca file…** e inserisci una parte del nome del file. Per il testo ASCII non si distingue tra maiuscole e minuscole; % e _ sono cercati come caratteri ordinari, non come caratteri jolly.
3. Attendi 300 millisecondi dopo l’ultimo tasto. dosya scrive la ricerca in q nell’URL e riporta la pagina dei risultati a 1.
4. Controlla le righe di file e cartelle corrispondenti direttamente nella cartella. La ricerca per nome filtra anche le righe delle cartelle; i file dentro una sottocartella corrispondente non sono inclusi finché non la apri.
5. Usa **Precedente** o **Avanti** se compare **Pagina X di Y**. La richiesta web chiede 100 righe per pagina; l’API accetta da 10 a 500 righe per pagina.
6. Per cercare in un’altra cartella, aprila lasciando la ricerca inserita. La navigazione conserva q, riesegue la ricerca sugli elementi immediatamente al suo interno e reimposta la paginazione.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Riferimento dei risultati File di dosya per confrontare ogni nome trovato con il percorso di navigazione attuale e i controlli delle pagine." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Controlla il percorso di navigazione attuale e ogni nome di file restituito; le sottocartelle visibili servono per navigare, non sono risultati ricorsivi dei file al loro interno. <a href="/screenshots/search-files-results-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il risultato contiene righe di file elencati e non eliminati il cui nome contiene il testo cercato e il cui ID cartella corrisponde esattamente alla posizione attuale. Un elemento può comunque apparire come riga con accesso limitato se la sua modalità di blocco è `full_lock`; sbloccalo prima di aprire i byte del file. Nella radice dello spazio di lavoro vale la stessa regola per i file al primo livello. La ricerca non esamina testo dei documenti, tag audio, commenti o altri metadati.

L’operazione è di sola lettura. Rispetta il permesso della pagina File, le limitazioni alle cartelle, le regole dei file nascosti e la visibilità con blocco completo; cancellare la ricerca non può quindi esporre contenuti oltre l’accesso del membro.

## Risoluzione dei problemi

- **Manca un risultato in una sottocartella.** Apri quella sottocartella e lascia che la ricerca conservata venga eseguita lì; la ricerca nella cartella attuale è volutamente non ricorsiva.
- **Le cartelle compaiono accanto ai file corrispondenti.** La ricerca per nome filtra righe di file e cartelle. Una cartella corrispondente serve per navigare, non rappresenta una ricerca ricorsiva dei file al suo interno.
- **Compare Nessun file corrisponde alla ricerca.** Rimuovi la punteggiatura o abbrevia la parte del nome, poi attendi il ritardo di aggiornamento.
- **Compare Impossibile caricare questa cartella.** Leggi l’errore specifico sottostante e premi **Riprova**. Se l’accesso è cambiato, torna a una cartella nell’ambito assegnato.

## Guide correlate

- [Cercare file](/files/search-files)
- [Organizzare i file](/files/organize-files)
