---
{
  "articleId": "hc-upload-preserve-folder-structure",
  "locale": "it",
  "revision": 1,
  "title": "Conservare la struttura delle cartelle durante il caricamento",
  "summary": "Scegli o trascina una cartella per caricarla, lascia che dosya ricrei prima le cartelle superiori e verifica i sottoalberi saltati senza appiattire la struttura.",
  "category": "uploading",
  "articleSlug": "upload-preserve-folder-structure",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente esaminato localmente il 2026-10-15; per questa revisione non è stato provato il comportamento in produzione. Verificato rispetto a: apps/web/src/pages/uploads.tsx; apps/web/src/lib/upload-drop.ts; apps/web/src/lib/dropped-entries.ts; apps/web/src/lib/folder-upload.ts; apps/api/src/pages/api/folders/index.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "caricare conservando la struttura delle cartelle",
    "preparazione e controlli prima del caricamento",
    "guida dosya",
    "caricamento file"
  ],
  "sourceRevision": 5,
  "sourceHash": "e4bb39c624cea4ceb963010f513774cff38bdfb13a9821f8025a274614e9c674"
}
---
Usa **Seleziona cartella** o trascina una cartella su **Trascina qui i file o le cartelle da caricare**. Il browser fornisce il percorso relativo di ogni file; dosya crea prima le cartelle superiori e poi quelle interne, inviando ogni file alla cartella corrispondente. La scelta di singoli file non conserva un albero.

Una singola operazione accetta i primi 2.000 file. Trascinando una cartella puoi conservare quelle vuote tramite la FileSystem Entry API. **Seleziona cartella** ricostruisce le cartelle solo dai percorsi relativi dei file, quindi quelle completamente vuote sono assenti. Vengono saltati `.DS_Store`, `Thumbs.db`, `desktop.ini` e le voci AppleDouble `._`. Servono `access_upload`, `upload_files` e `create_folders`; senza il permesso di creare cartelle, dosya esclude i file dei sottoalberi interessati invece di collocarli tutti nella destinazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: scelta della destinazione, Select folder o trascinamento che conserva le cartelle vuote, controllo delle righe annidate e confronto finale dei percorsi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa <strong>Select folder</strong> per i percorsi rappresentati da file, oppure trascina la cartella se servono anche quelle completamente vuote. Controlla poi le righe annidate e i percorsi risultanti. <a class="workflow-map-full" href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Caricamenti** e usa **Cartella** in **Opzioni di caricamento** per scegliere la cartella superiore che conterrà quella principale caricata.
2. Scegli **Seleziona cartella** per ricostruire le cartelle rappresentate dai percorsi dei file, oppure trascina la cartella se devi conservare anche quelle completamente vuote. Non usare **Seleziona file** quando servono i percorsi relativi.
3. Autorizza l’accesso alla cartella richiesto dal browser e tieni aperta la scheda mentre dosya mostra **Ricreazione di N cartelle, poi caricamento**.
4. Espandi **Coda dei caricamenti** per controllare le righe delle cartelle annidate, il numero di file, i byte totali e il numero di errori; gli alberi con oltre 50 righe visibili mostrano inizialmente solo il livello principale.
5. Se dosya segnala **Impossibile creare alcune cartelle.**, annota il numero di cartelle non create e di file esclusi, correggi il problema indicato di permesso, blocco o nome e riprova quel sottoalbero.
6. Quando ogni file previsto mostra **Completato**, scegli **Apri la cartella** su alcune righe rappresentative e confronta i percorsi delle cartelle con l’albero originale.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Vista Files di dosya con la cartella Client delivery e l’azione Upload evidenziata prima della scelta di un albero di cartelle." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Apri la posizione prevista in File prima di iniziare il caricamento della cartella, così l’albero ricreato avrà la cartella superiore corretta. <a href="/screenshots/files-upload-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La destinazione scelta contiene la gerarchia supportata rappresentata dagli elementi scelti. I file accettati seguono i rispettivi percorsi relativi; le cartelle vuote vengono conservate solo quando il browser le espone tramite trascinamento di una cartella. I file originali sul dispositivo non vengono spostati né eliminati.

**Troppi file in una volta.** La notifica indica che solo i primi 2.000 file sono stati messi in coda e specifica quanti sono stati esclusi, da aggiungere separatamente. **You don't have permission to create folders** richiede che un proprietario o amministratore modifichi il ruolo. Se una cartella superiore non viene creata, anche le cartelle interne non vengono create e i loro file restano fuori dalla coda, evitando che la struttura venga appiattita senza avviso.

## Guide correlate

- [Caricare file e cartelle su dosya](/uploading/files-and-folders)
- [Seguire le righe delle cartelle annidate nella coda dei caricamenti](/uploading/progress-and-states)
