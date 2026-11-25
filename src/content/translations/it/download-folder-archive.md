---
{
  "articleId": "hc-download-folder-archive",
  "locale": "it",
  "revision": 1,
  "title": "Scaricare una cartella cloud come archivio ZIP",
  "summary": "Scarica una cartella dosya conservando la struttura delle sottocartelle, riconosci i contenuti protetti o vuoti e verifica i limiti di dimensione e numero di file dell'archivio.",
  "category": "uploading",
  "articleSlug": "download-folder-archive",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificati l'azione contestuale della cartella, le regole ricorsive per gli elementi e i messaggi di rifiuto in apps/web/src/pages/files.tsx, apps/api/src/lib/archive-entries.ts e apps/api/src/pages/api/files/download-archive.ts. Verifica basata solo sul repository locale; nessuna richiesta in produzione. Controllo circoscritto del sorgente il 2026-10-23: verificati apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts e apps/api/src/lib/workspace-do/repo/gates.ts. Lo ZIP rispetta i permessi personali sulle cartelle superiori ma esclude sempre un file con modalità propria view_only/full_lock; lo sblocco dell'anteprima del file non modifica la modalità salvata. Conservata la data originale della revisione completa; nessun download in produzione.",
  "related": [
    "hc-large-folder-download",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "scaricare cartella cloud",
    "archivio ZIP cartella",
    "scaricare albero cartelle",
    "download spazio di archiviazione cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "6856187d640c8a639baf43eb78bfc5cdeabca80049f851e4a86e73e0bc9c6705"
}
---
Il download di una cartella crea uno ZIP in streaming con i file scaricabili della cartella e delle sue sottocartelle. I percorsi dei file inclusi vengono mantenuti. Le sottocartelle vuote non sono rappresentate perché lo ZIP contiene voci di file, non voci di cartella indipendenti.

Serve un ruolo nello spazio di lavoro con **download_files**. L'azione **Scarica** non compare se il ruolo non ha questo permesso. L'archivio non rivela i contenuti nascosti o bloccati. Prima del download, sblocca una cartella superiore protetta da password a cui sei autorizzato ad accedere. Un responsabile autorizzato deve rimuovere la modalità **Solo lettura** o **Password** impostata sul singolo file prima che lo ZIP possa includerlo; sbloccare personalmente l'anteprima del file non basta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" alt="Azione Scarica nel menu contestuale della cartella, seguita da uno ZIP in streaming che conserva i percorsi dei file nelle sottocartelle." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Avvia l'archivio dalla riga della cartella, attendi il download nel browser e confronta la gerarchia estratta con dosya. <a class="workflow-map-full" href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. In **File**, controlla lo spazio di lavoro e raggiungi la cartella che contiene quella desiderata.
2. Apri la cartella desiderata se devi controllarne il contenuto. Torna alla cartella superiore quando l’elenco è corretto.
3. Apri il menu delle azioni nella riga della cartella e scegli **Scarica**. Nel menu contestuale la stessa azione appare tra **Apri** e **Condividi**.
4. Il browser apre la richiesta dell'archivio e inizia a salvare `dosya-download.zip`. Quando l'allegato viene accettato, la scheda temporanea di norma si chiude e il download passa nell'elenco del browser.
5. Attendi che il browser indichi che il download è completato prima di aprire, spostare o rinominare il file.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Riga di una cartella dosya pronta per il download come archivio dalla vista File." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La scelta di una sola cartella genera una singola richiesta di archivio, anche se contiene molti elementi nelle sottocartelle. <a href="/screenshots/download-multi-select-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Nomi dei file ed elementi protetti

Per ogni file incluso, il percorso nello ZIP inizia con il nome della cartella scelta e conserva i nomi delle sottocartelle che portano al file. dosya rende ogni parte del percorso sicura per l'estrazione locale. In caso di conflitto, i percorsi vengono conservati con nomi numerati invece di sovrascriversi.

Sono esclusi i file contrassegnati **Solo lettura**, quelli bloccati da password e i contenuti nascosti che non puoi visualizzare. In questo modo l'archivio non rivela l'esistenza di nomi protetti. Se ti aspettavi uno di questi file, controlla il suo blocco e tutte le cartelle superiori. Sbloccare personalmente una cartella può consentire di includere i contenuti idonei al suo interno, ma un file con modalità propria **Solo lettura** o **Password** resta escluso anche dopo lo sblocco della sua anteprima. Se si intende consentire il download, chiedi a un responsabile autorizzato di rimuovere il blocco del file, poi richiedi un nuovo archivio.

## Limiti del download di cartelle

La preparazione dell'archivio rifiuta una struttura con più di **10.000 file scaricabili** con **“Too many files to archive at once (max 10000)”**. La dimensione complessiva originale non può superare **5 GiB**; oltre il limite la risposta è **“Archive too large (max 5 GiB)”**. Sono limiti per ogni ZIP, indipendenti dallo spazio libero sul computer.

Una cartella realmente vuota produce **“This folder is empty - there's nothing to download.”** Se sono state scelte più cartelle vuote tramite l'azione multipla, la risposta è **“These folders are empty - there's nothing to download.”** Una cartella protetta o non disponibile può invece restituire **“No items found”** senza spiegare cosa è stato nascosto.

## Risultato previsto

Estrai lo ZIP in una nuova cartella sul computer. Confronta con File il nome della cartella principale, i percorsi delle sottocartelle e le dimensioni di alcuni file. Non eliminare la cartella cloud finché non hai verificato che l'archivio si apra, che contenga le cartelle previste e che alcuni file rappresentativi siano leggibili.

Se un file archiviato è scomparso dall'object storage mentre il database lo elencava ancora, dosya inserisce un avviso `MISSING - <original filename>.txt` nel percorso corrispondente. Per esempio, `report.pdf` diventa `MISSING - report.pdf.txt`. L'avviso indica che il contenuto originale non è presente nello ZIP; prova a usare l'azione **Scarica** sul singolo file e, se non riesci, comunica all'assistenza il nome visibile.

## Guide correlate

- [Gestire il download di una cartella grande](/uploading/large-folder-download)
- [Verificare lo ZIP scaricato](/uploading/verify-downloaded-archive)
