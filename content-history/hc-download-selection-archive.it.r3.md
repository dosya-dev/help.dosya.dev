---
{
  "articleId": "hc-download-selection-archive",
  "locale": "it",
  "revision": 3,
  "title": "Scaricare i file selezionati come archivi ZIP",
  "summary": "Usa Scarica ZIP per una selezione mista di file, scopri quando dosya crea più archivi e risolvi gli errori di dimensione, numero o permessi.",
  "category": "uploading",
  "articleSlug": "download-selection-archive",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificati i controlli di selezione e suddivisione, i messaggi e il comportamento degli archivi in streaming in apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts e apps/api/src/pages/api/files/download-archive.ts. Solo evidenze dal repository locale; nessuna richiesta in produzione. Controllo circoscritto del sorgente il 2026-10-23: verificati apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts e apps/api/src/lib/workspace-do/repo/gates.ts: ZIP rispetta i permessi personali sulle cartelle superiori ma esclude sempre un file con modalità propria view_only/full_lock; lo sblocco dell'anteprima del file non modifica tale modalità salvata. Conservata la data originale della revisione completa; nessun download in produzione.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "scaricare file selezionati",
    "scaricare ZIP",
    "download ZIP multipli",
    "download file cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "c2c552bd418a37fdb38a8d07639e679570ff45859331eb335528f218053470f5"
}
---
Usa **Scarica ZIP** per ottenere un solo download locale di più file o cartelle selezionati. dosya trasferisce ogni archivio al browser in streaming, senza costruire l'intero ZIP nella memoria della pagina.

Il comando appare solo se il tuo ruolo nello spazio di lavoro ha il permesso **download_files**. I contenuti bloccati e nascosti sono protetti durante la creazione dell'archivio: un file o una sottocartella che non puoi scaricare viene omesso senza rivelarne il nome. Prima di scegliere i contenuti idonei, sblocca le cartelle superiori protette da password a cui puoi accedere. Un file con modalità propria **Password** o **Solo lettura** resta escluso anche dopo lo sblocco personale dell'anteprima; per includerlo nello ZIP, un responsabile autorizzato deve rimuovere intenzionalmente il blocco del file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" alt="File dosya selezionati, azione Download ZIP, preparazione dell'archivio nel browser e controllo di ogni elemento atteso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scegli le righe desiderate, avvia Download ZIP e ispeziona l'archivio ottenuto prima di condividere o eliminare le copie nel cloud. <a class="workflow-map-full" href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **File** ed entra nello spazio di lavoro e nella cartella che contengono gli elementi.
2. Scegli i file e le cartelle desiderati. La barra delle azioni multiple mostra il numero di elementi selezionati.
3. Controlla i nomi evidenziati, poi scegli **Scarica ZIP**.
4. Leggi la conferma. Per un archivio compare **Download avviato** con “Il browser sta preparando il tuo ZIP.” Una selezione più grande può indicare “Troppi elementi per un solo file: verranno scaricati in *N* archivi ZIP.”
5. Usa l'elenco dei download del browser per verificare che ogni ZIP previsto sia stato scaricato.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Vista File di dosya con più righe selezionate e azione Download ZIP disponibile nella barra delle azioni multiple." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La barra delle azioni multiple invia gli ID dei file e delle cartelle scelti al download dell'archivio. <a href="/screenshots/download-multi-select-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Quando la selezione produce più ZIP

Una richiesta di download nel browser può contenere fino a **300 ID selezionati**. Una selezione più ampia viene divisa in gruppi di massimo 300 ID, tenendo separati gli ID delle cartelle da quelli dei file. Una sola azione può avviare al massimo **20 download**.

Se servono più di 20 parti, non viene avviato alcun download. **Problema con il download** riporta il numero di parti necessarie e indica che 20 è il massimo. Rimuovi alcuni elementi dalla selezione, scarica il resto e ripeti per gli elementi rimossi.

Ogni ZIP prodotto resta soggetto ai limiti del server: al massimo **10.000 file inclusi** e **5 GiB** di dati originali per archivio. Per una cartella selezionata vengono conteggiati tutti i file scaricabili al suo interno, anche nelle sottocartelle. La cartella può quindi superare uno dei due limiti pur occupando una sola riga della selezione.

## Contenuto dello ZIP

I file selezionati direttamente appaiono alla radice dell'archivio. Una cartella selezionata mantiene il proprio nome nei percorsi dei file inclusi. Le sottocartelle vuote non hanno una voce nello ZIP. Se due elementi avrebbero lo stesso percorso, al nome del secondo viene aggiunto un numero, come in `report (2).pdf`, anziché sostituire la prima copia. dosya assegna all'allegato il nome `dosya-download.zip`.

## Risolvere i problemi di una selezione rifiutata o incompleta

- **“Too many files to archive at once (max 10000)”**: scegli meno cartelle o scarica separatamente una sottocartella grande.
- **“Archive too large (max 5 GiB)”**: dividi gli elementi in gruppi più piccoli la cui dimensione originale totale sia inferiore a 5 GiB.
- **“You don't have download permission”**: chiedi a un amministratore dello spazio di lavoro un ruolo che includa il download dei file. Riprovare non aggira il ruolo.
- **“No items found”**: aggiorna File. Gli ID potrebbero non essere più risolvibili oppure tutti i contenuti richiesti potrebbero essere nascosti o bloccati nella vista corrente.
- **“This folder/file is outside the folder you're confined to”**: torna alla cartella assegnata al tuo accesso di membro e scegli contenuti al suo interno.
- **“Nothing to download - the selection contains no files”**: scegli righe che contengono file scaricabili.
- **Solo alcuni download multipart sono iniziati**: la notifica **Problema con il download** riporta i conteggi, ma non gli ID degli elementi non scaricati. Usa la lista di controllo originale per ripetere il download di gruppi più piccoli di elementi noti e verificare i percorsi risultanti, evitando copie locali duplicate.

## Risultato previsto

Ogni ZIP previsto risulta scaricato nel browser. Aprili tutti con uno strumento affidabile per archivi, confronta i percorsi con quelli dei file scaricabili attesi dalla selezione e apri almeno un file da ogni sottocartella inclusa. Se un oggetto è scomparso dallo spazio di archiviazione durante lo streaming, lo ZIP contiene `MISSING - <original filename>.txt` al posto di quel file; scarica l'originale singolarmente e contatta l'assistenza se anche questo non riesce.

## Guide correlate

- [Scaricare singoli file](/uploading/download-files)
- [Controllare un archivio prima di condividerlo](/uploading/verify-downloaded-archive)
