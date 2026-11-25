---
{
  "articleId": "hc-version-restore-test",
  "locale": "it",
  "revision": 1,
  "title": "Ripristinare una versione precedente in sicurezza",
  "summary": "Ripristina i byte precedenti aggiungendo una versione, controlla permessi e blocchi, verifica la più recente e conserva il lavoro necessario entro i limiti di conservazione.",
  "category": "files",
  "articleSlug": "version-restore-test",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts e apps/api/src/pages/api/files/[id]/versions/restore.ts il 2026-10-14. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione. Controllo circoscritto del codice sorgente il 2026-10-23: verificati il ripristino mediante aggiunta in apps/api/src/pages/api/files/[id]/versions/restore.ts e la rimozione continua in base all’età e al numero in apps/api/src/pages/api/internal/files/trim-versions.ts; il recupero dipende dalla conservazione effettiva. Conservata la data originale della revisione completa; nessuna azione in produzione.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "verifica ripristino versione",
    "gestione cronologia versioni",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "285e9e48b1edcfc594b203ea0cd86019fa808fa6348cfaa45e41323398126ef9"
}
---
Il ripristino non riporta indietro né cancella la cronologia. dosya verifica che il vecchio oggetto esista ancora, poi crea una nuova versione che punta agli stessi byte e la contrassegna come più recente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi adattato al tema: anteprima di una versione precedente, selezione di Restore, attesa della notifica e verifica di una nuova versione Latest." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra come il ripristino aggiunge una versione senza eliminare la cronologia. <a class="workflow-map-full" href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Versioni** e visualizza l’anteprima della versione che vuoi ripristinare. Annota numero, dimensione, ora e contenuto prima di renderla attuale.
2. Prima del ripristino, conserva il lavoro necessario dalla versione attuale. Un ripristino riuscito cambia il contenuto attuale; i byte precedenti restano recuperabili solo finché sono conservati entro il periodo previsto dal piano e il limite di versioni dello spazio di lavoro.
3. Controlla i requisiti: serve `upload_files`; il file non deve avere alcuna modalità di blocco propria, esserti nascosto, trovarsi fuori dall’ambito della cartella o appartenere a una copia di sicurezza WordPress bloccata.
4. Scegli **Ripristina** sulla riga della versione precedente. Il pulsante è disattivato durante la richiesta e, se il ripristino riesce, l’interfaccia segnala **Restored — Restored to vN.**
5. Attendi il ricaricamento dell’elenco Versioni. I byte ripristinati appaiono in una nuova riga numerata in cima, contrassegnata **Ultima**. Controlla che le eventuali versioni precedenti ancora necessarie siano disponibili; i limiti di conservazione e di numero di versioni continuano ad applicarsi.
6. Riapri o aggiorna l’anteprima e prova il file. Confronta dimensione e contenuto con la revisione da cui hai ripristinato, poi mantieni o ripristina nuovamente una versione successiva se la verifica non va a buon fine.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Dettagli Versions con i comandi Restore per v2 e v1 sotto la riga v3 Latest." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Il comando Restore su una riga precedente crea una nuova versione in cima, senza contrassegnare la vecchia come Latest. <a href="/screenshots/file-versions-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Errori esatti.** L’API può restituire `Cannot restore versions on a locked file`, `You don't have permission to modify files`, `Version not found` o `Version data no longer exists in storage`. Il ripristino cambia anche la dimensione attuale e i metadati di modifica e genera un’attività o una notifica di ripristino della versione.

## Risultato previsto

Una nuova versione con un numero più alto diventa la più recente e contiene i byte precedenti selezionati. Il ripristino crea una nuova riga senza riportare indietro la cronologia; puoi tornare a una versione precedente solo finché è conservata.

## Guide correlate

- [Capire i dettagli delle versioni](/files/version-history)
- [Controllare i dettagli del file dopo il ripristino](/files/file-details)
