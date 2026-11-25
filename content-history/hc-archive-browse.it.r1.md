---
{
  "articleId": "hc-archive-browse",
  "locale": "it",
  "revision": 1,
  "title": "Esplorare le cartelle di un archivio",
  "summary": "Esplora le cartelle e filtra gli elementi nei file ZIP, ISO e IMG senza estrarli. Scopri i limiti degli elenchi e cosa accade quando l'elenco di un archivio è troncato in dosya.",
  "category": "files",
  "articleSlug": "archive-browse",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/lib/zip/central-directory.ts e apps/api/src/lib/container/iso/directory.ts. Il comportamento in produzione non è stato verificato nuovamente.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "esplorare archivio",
    "strumenti archivio",
    "assistenza dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "8ba601d1236cda44ffd910a5e068d8b24677f7bda14235e593831853e1053669"
}
---
L'albero dell'archivio ti permette di esplorare le cartelle senza crearle in dosya o copiare i dati degli elementi. Nel browser e nell'app desktop puoi espandere l'albero; su mobile vedi un livello di cartelle alla volta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-browse-workflow-map-2026-10-14.webp" alt="Esplorazione dell'archivio con cartelle chiuse, filtro per nome, risultati nelle sottocartelle e avviso di elenco troncato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Espandi solo le cartelle necessarie, poi usa il filtro per mostrare gli elementi corrispondenti nelle sottocartelle senza estrarre l'archivio. <a class="workflow-map-full" href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Come funziona l'albero

Il servizio legge i record della directory centrale ZIP o delle directory ISO 9660 e restituisce elementi con nomi sicuri da visualizzare. Identifica ogni elemento tramite l'indice della directory, senza usare un percorso di estrazione fornito dal chiamante. L'interfaccia ricostruisce le cartelle a partire dai nomi ripuliti. L'esplorazione modifica solo lo stato locale dell'interfaccia e non estrae il contenitore nello spazio di archiviazione.

Ogni cartella è inizialmente chiusa e mostra il numero di file che contiene, anche nelle sottocartelle. Per i file apribili è indicata la dimensione non compressa. Gli elementi protetti da password hanno un lucchetto; quelli con compressione non supportata mostrano un indicatore di indisponibilità distinto. Puoi raggiungere queste righe disabilitate con la tastiera e ascoltare il motivo dell'indisponibilità con un lettore di schermo.

## Passaggi

1. Apri l'archivio e attendi che **Contenuto dell’archivio** sostituisca le righe di caricamento.
2. Scegli la riga di una cartella oppure raggiungila con la tastiera e premi Invio o la barra spaziatrice per espanderla. Ripeti per le sottocartelle.
3. Scegli di nuovo la stessa riga per comprimere il ramo. La chiusura di una cartella non elimina né modifica i dati dell'archivio.
4. Per trovare un nome, inserisci parte del testo in **Filtra elementi**; la ricerca non distingue maiuscole e minuscole. I file corrispondenti restano visibili e le cartelle che li contengono si aprono automaticamente.
5. Svuota il campo per ripristinare lo stato delle cartelle che avevi scelto. Il filtro non cerca nel contenuto dei file.
6. Se in fondo all'albero compare **Showing the first X of Y entries**, l'elenco è incompleto. Usa la parte disponibile per cercare nomi che conosci oppure scarica l'intero archivio per ottenere un elenco completo sul tuo dispositivo.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Esempio di file immagine aperto seguendo un percorso tra le cartelle dell'archivio." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Dopo aver seguito un percorso tra le cartelle, scegli un file e confronta il contenuto visibile con il nome mostrato in quel ramo. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Limiti e casi particolari

Una risposta contiene al massimo 20.000 elementi. L'elaborazione delle directory ZIP e ISO è limitata a 16 MiB, l'insieme dei nomi decodificati a 2 MiB e la scansione ISO a 400 letture di directory. Il superamento del limite dei nomi o del numero di elementi può produrre un elenco troncato. Una struttura di directory più grande può invece generare una risposta 413 che invita a scaricare l'archivio.

Se non ci sono risultati, compare **L’archivio è vuoto.** L'archivio potrebbe essere vuoto oppure i nomi non utilizzabili potrebbero essere stati rimossi durante la costruzione dell'albero sicuro. Questo non crea una cartella vuota in dosya.

Se manca un percorso che conosci, svuota prima **Filtra elementi**, riapri le cartelle che lo contengono e controlla se compare un avviso di troncamento. Poi verifica di aver aperto la versione desiderata del file. Se i limiti delle directory sul server impediscono di ottenere un elenco completo, scarica l'originale per esaminarlo sul tuo dispositivo.

## Risultato previsto

Il visualizzatore mostra la gerarchia restituita e ti permette di raggiungere l'elemento sicuro desiderato. I dati degli elementi vengono trasferiti solo quando visualizzi, scarichi o salvi un file; esplorare lascia invariato lo spazio di archiviazione cloud.

## Guide correlate

- [Ispezionare gli archivi](/files/archive-preview)
- [Anteprima dei file](/files/preview-files)
