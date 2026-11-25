---
{
  "articleId": "hc-mobile-navigate-nested-folder",
  "locale": "it",
  "revision": 1,
  "title": "Raggiungere una cartella annidata su più livelli da dispositivo mobile",
  "summary": "Raggiungi una cartella annidata su più livelli usando l’intestazione dello spazio di lavoro, il titolo della cartella e il comando Indietro. La ricerca copre tutto lo spazio di lavoro.",
  "category": "files",
  "articleSlug": "mobile-navigate-nested-folder",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 nei file apps/mobile/app/(tabs)/(files)/index.tsx, apps/mobile/app/(tabs)/(files)/folder/[id].tsx, apps/mobile/src/files/FileBrowser.tsx, apps/mobile/src/files/FolderRow.tsx, apps/mobile/app/search.tsx. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "navigare tra cartelle annidate da mobile",
    "navigazione e ricerca da mobile",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ccb30b4b7a0faad110bb2f3a3b833585e125e695eee962521cc89de2537e30a4"
}
---
Su mobile, le cartelle si aprono in una pila di schermate. Ogni cartella apre una schermata con il suo nome nell’intestazione nativa. La versione disponibile del browser File non mostra il percorso di navigazione completo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" alt="Procedura per raggiungere una cartella annidata: verifica dello spazio di lavoro, apertura delle cartelle in sequenza, controllo del titolo, uso di Indietro e verifica dell’elenco finale dei file." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procedura per cartelle annidate: verifica lo spazio di lavoro, apri ogni cartella in ordine, controlla il titolo dell’intestazione e il numero di elementi, usa Indietro se sbagli percorso e verifica l’elenco finale. <a class="workflow-map-full" href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a schermo intero</a>.</figcaption></figure>

Le righe delle cartelle mostrano il nome, il numero di elementi, lo stato di blocco, l’eventuale stato nascosto e una freccia. Il pulsante di ricerca cerca nell’intero spazio di lavoro attivo, non solo nella cartella corrente.

## Passaggi

1. Prima di seguire il percorso, verifica lo spazio di lavoro attivo nell’intestazione di File.
2. Apri la prima cartella e verifica che il suo nome compaia come titolo della schermata.
3. Prosegui una cartella alla volta, confrontando il nome e il numero di elementi di ogni riga con il percorso desiderato.
4. Se sbagli percorso, usa subito la freccia Indietro nativa; non puoi selezionare una parte del percorso di navigazione.
5. Nella cartella finale, verifica il titolo, i file previsti, l’indicatore del filtro, l’ordine e la vista a elenco o griglia.
6. Apri il file desiderato e controlla il nome e l’anteprima prima di salvarlo, condividerlo, spostarlo o eliminarlo.

### Come funziona la ricerca in una cartella

La lente nell’intestazione di una cartella apre **Cerca**, ma la query API riguarda solo lo spazio di lavoro attivo, nella sua interezza. I risultati possono provenire da altre cartelle. Le righe dei risultati non mostrano il percorso della cartella: usa dimensione, data di aggiunta, anteprima e dettagli per distinguere i file con lo stesso nome.

### Stati di caricamento e accesso

**Couldn’t load files.** indica che non è stato possibile caricare i file e offre **Riprova**; non significa che la cartella sia vuota. **This folder is empty.** indica che l’elenco è stato caricato senza elementi visibili. Un lucchetto indica restrizioni di accesso; un ruolo limitato a una cartella potrebbe non consentire di uscire dalla radice assegnata.

Scorri verso il basso per aggiornare la cartella corrente. Le pagine successive si caricano quando ti avvicini alla fine dell’elenco. Per cartelle grandi, attendi che termini il caricamento in fondo prima di considerare completo l’elenco.

## Risultato previsto

A ogni livello l’intestazione mostra il nome della cartella corrente e Indietro riporta al livello precedente. L’elenco finale dei file appartiene allo spazio di lavoro e al percorso della cartella selezionati. La ricerca continua a comprendere l’intero spazio di lavoro.

## Guide correlate

- [Sfogliare i file da dispositivo mobile](/files/mobile-browse-files)
- [Cambiare account su mobile](/account/mobile-switch-account)
