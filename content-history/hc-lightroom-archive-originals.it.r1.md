---
{
  "articleId": "hc-lightroom-archive-originals",
  "locale": "it",
  "revision": 1,
  "title": "Archiviare gli originali Lightroom su dosya",
  "summary": "Archivia gli originali Lightroom identici byte per byte e i file XMP associati in cartelle dosya speculari, con verifica dei duplicati e caricamenti grandi riprendibili.",
  "category": "integrations",
  "articleSlug": "lightroom-archive-originals",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verifica del codice il 2026-10-14; nessun originale caricato in produzione. Affermazioni controllate rispetto a apps/lightroom/README.md; apps/lightroom/dosya.lrdevplugin/Info.lua; apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua; apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua; apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua; apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua; apps/lightroom/tests/archive_test.lua; apps/lightroom/tests/upload_test.lua; e apps/lightroom/tests/final_fix_test.lua. Le figure illustrano il flusso verificato senza mostrare file dei clienti.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "archivio originali Lightroom",
    "esportazione e archivio Lightroom",
    "archivio file originali",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "409022d93aafc411fea773447bd02830fb570048c899663cc819fc1095c4e10a"
}
---
Il servizio di esportazione **dosya Archive (originals)** legge ogni file sorgente direttamente dal disco e ne archivia gli stessi byte in dosya. Rendering Lightroom, modifiche al catalogo, predefiniti di nome, nitidezza, filigrana e impostazioni di esportazione dei metadati non riscrivono quella copia.

<figure class="help-screenshot"><a href="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp"><img src="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp" alt="Flusso di archivio dei file originali dalle impostazioni Export di Lightroom alle cartelle dosya speculari, controlli dei duplicati e conteggi finali." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Scegli il servizio per gli originali, controlla destinazione e regole di esclusione, poi usa i conteggi finali per verificare ogni file sorgente selezionato. <a href="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Serve Lightroom Classic 10 o successivo. Il plugin è gratuito e usa lo spazio incluso nel piano dosya collegato.
- Collegati da **File → Plug-in Manager → dosya.dev**. L’approvazione richiede un membro dello spazio di lavoro senza restrizioni a cartelle, con `upload_files`, `create_folders` e `create_share_links`; Lightroom riceve una chiave ad accesso completo vincolata a quello spazio.
- Conserva una copia di sicurezza indipendente finché non hai esaminato i file archiviati. L’operazione non sposta né elimina gli originali locali, ma è un flusso di caricamento, non una prova di ripristino.

Test automatici Lua e API reali dall’inizio alla fine verificano il motore di archivio; il progetto segnala che il plugin non è ancora stato provato dentro Lightroom. Inizia con una piccola selezione sacrificabile ed esamina i byte archiviati.

## Passaggi

1. Scegli le foto da archiviare e apri la finestra **Export** di Lightroom.
2. In **Export To**, scegli **dosya Archive (originals)**. Il servizio accetta formato originale e video; le sezioni di rendering e trasformazione dei file sono nascoste.
3. In **dosya archive**, imposta **Folder in dosya**. Un campo vuoto usa `Lightroom Originals`.
4. Lascia attivo **Include XMP sidecar files** quando le modifiche al catalogo vengono scritte nei file XMP associati. L’originale è identico byte per byte e non contiene quindi modifiche presenti solo nel catalogo.
5. Lascia attivo **Skip files already in dosya (same name and size)** per le esportazioni ripetute. Gli originali vengono saltati se nome e dimensione in byte coincidono; i file XMP associati solo se coincidono dimensione e contenuto SHA-256.
6. Avvia **Export** e lascia Lightroom attivo. La destinazione rispecchia la sorgente sotto la radice scelta, partendo dalla cartella principale del catalogo; per esempio `Lightroom Originals/Photos/2026/Wedding`.
7. Leggi la finestra finale **dosya archive**: `Archived X files, skipped Y already in dosya, failed Z.` Riporta separatamente copie virtuali saltate, foto non tentate, messaggi di errore raggruppati e **Your local files were not changed.**
8. Apri la destinazione in dosya e confronta nomi e dimensioni in byte con gli originali locali. Una copia virtuale viene saltata perché condivide il file sorgente dell’originale principale.

Il limite normale per una singola richiesta è 50 MiB. I file oltre 1 MiB trasmettono la richiesta dal disco in blocchi da 1 MiB, mentre quelli fino a 1 MiB usano un corpo in memoria. Se il server rifiuta uno stream con HTTP `411`, Lightroom passa nella sessione corrente a richieste singole in memoria fino a 8 MiB e invia i file più grandi con multipart riprendibile. I file multipart sopra il limite attivo conservano la sessione fino a 23 ore di inattività; un nuovo tentativo chiede quali parti siano arrivate, invia solo quelle mancanti e controlla il numero di byte completato.

<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Panoramica dell’integrazione Lightroom che distingue il servizio di archivio degli originali dalla pubblicazione in galleria." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa l’esportatore dedicato agli originali per i byte di archivio; il servizio di pubblicazione `dosya.dev` genera copie per la galleria con impostazioni separate. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Ogni sorgente riuscita appare nel percorso dosya speculare con nome originale e dimensione esatta in byte. Gli eventuali file associati sono accanto agli originali, le esportazioni ripetute saltano i duplicati confermati e Lightroom lascia i file locali al loro posto.

## Recupero da interruzioni o errori

- **Connect your dosya account in File > Plug-in Manager.** Ricollegati, scegli lo stesso spazio di lavoro e ripeti l’esportazione.
- **Could not read the local file (_name_). Check that it exists and that its drive is connected.** Ricollega l’unità sorgente o ripristina l’accesso; il plugin non invia una sostituzione vuota o parziale.
- Uno spazio di lavoro pieno ferma il gruppo. Libera spazio o aumenta la quota assegnata, poi esporta di nuovo la selezione; i file completati possono essere saltati per nome e dimensione.
- Dopo cinque tentativi per caricamento con errore di rete, tre foto interessate consecutive producono **dosya could not be reached for 3 photos in a row, so the rest were not attempted. Check your connection, then export again.** L’esportazione successiva può riprendere una sessione idonea per file grandi.
- Una collisione nascosta con lo stesso nome segnala `_name_ was not archived: a file with this name that your account cannot see already exists in _folder_. Original filenames are kept, so no renamed copy was made.` Chiedi a un amministratore dello spazio di lavoro di risolvere il file; l’archivio non inventa un suffisso.
- La chiusura di Lightroom ferma i caricamenti in corso. Riapri il catalogo e ripeti **Export**; gli originali restano invariati, i duplicati completati possono essere saltati e le parti multipart mancanti possono riprendere.

## Guide correlate

- [Configurare la pubblicazione Lightroom](/integrations/lightroom-configure-publish-service)
- [Riprendere un caricamento interrotto](/uploading/progress-and-states)
