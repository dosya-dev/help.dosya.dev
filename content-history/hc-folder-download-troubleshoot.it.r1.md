---
{
  "articleId": "hc-folder-download-troubleshoot",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere i problemi di download dell'archivio di una cartella",
  "summary": "Usa scheda e rifiuto esatto dell'archivio per distinguere errori di contenuti vuoti o bloccati, archivi troppo grandi, permessi, dimensione della selezione e trasferimento nel browser.",
  "category": "uploading",
  "articleSlug": "folder-download-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente esaminato localmente il 2026-10-15; il comportamento in produzione non è stato verificato per questa revisione. Verificato rispetto a: apps/web/src/pages/files.tsx; apps/web/src/lib/archive-download.ts; apps/api/src/pages/api/files/download-archive.ts; apps/api/src/lib/archive-entries.ts. Controllo circoscritto del sorgente il 2026-10-23: verificati apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts e apps/api/src/lib/workspace-do/repo/gates.ts: lo ZIP rispetta i permessi personali sulle cartelle superiori, ma esclude sempre un file con modalità propria view_only/full_lock; lo sblocco dell'anteprima del file non modifica tale modalità salvata. Conservata la data originale della revisione completa; nessun download in produzione.",
  "related": [
    "hc-download-files",
    "hc-slow-transfer"
  ],
  "keywords": [
    "risolvere problemi download cartella",
    "download archivi browser",
    "assistenza dosya",
    "trasferimento file"
  ],
  "sourceRevision": 7,
  "sourceHash": "d05af71353724acdd648725f263f7e2af94c348bb3b8cfc93e1c3f59b31ce9e1"
}
---
Per scaricare una cartella, usa **Scarica** sulla sua riga o **Scarica ZIP** su una selezione. Il file `dosya-download.zip` viene trasferito direttamente al browser in streaming. Il server non crea un archivio in background, quindi controlla la nuova scheda, l'elenco dei download del browser e il testo esatto del rifiuto API.

Una cartella costituisce una sola richiesta di archivio, indipendentemente dal numero di elementi al suo interno. Il server applica poi i limiti di 10.000 elementi e 5 GiB ai file che può includere. I file nascosti e i contenuti impediti dai blocchi del file o delle cartelle superiori vengono omessi; se tutto è bloccato, la risposta neutra può essere **No items found**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" alt="Diagnosi in quattro passaggi dell'archivio di una cartella: permesso di download, contenuti vuoti o nascosti, limite di 10.000 file e limite di 5 GiB dei dati originali." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Associa il rifiuto esatto a permessi, visibilità, limite di 10.000 file o totale originale di 5 GiB prima di scegliere una cartella più piccola. <a class="workflow-map-full" href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Riapri **File**, trova la cartella e verifica che il tuo ruolo ti permetta di usare **Scarica** sulla sua riga; se l'azione manca, il problema riguarda il permesso di download e non la dimensione dell'archivio.
2. Avvia il download della cartella una volta e mantieni visibile la nuova scheda. Annota la risposta completa senza cliccare ripetutamente: lo streaming potrebbe essere già iniziato.
3. Se compare **This folder is empty - there's nothing to download**, aggiungi un file o scegli una cartella con contenuti. Se compare **No items found**, verifica la visibilità e sblocca le eventuali cartelle superiori protette da password che puoi sbloccare. La modalità **Password** o **Solo lettura** propria di un file continua a escluderlo dallo ZIP dopo lo sblocco dell'anteprima; solo la rimozione intenzionale del blocco da parte di un responsabile autorizzato cambia questa condizione.
4. Se compare **Too many files to archive at once (max 10000)**, suddividi il contenuto della cartella problematica e scarica sottocartelle più piccole.
5. Se compare **Archive too large (max 5 GiB)**, suddividi il contenuto in base alla dimensione totale dei file originali; eliminare copie locali dal browser non riduce la dimensione dell'archivio sul server.
6. Verifica che il download del nuovo `dosya-download.zip` sia completo, poi esamina percorsi e nomi: se alcuni contenuti sono bloccati, l'archivio può omettere i file che non puoi scaricare.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Barra di selezione in File di dosya con Download ZIP disponibile sopra le righe selezionate, tra cui una cartella e singoli file." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Usa la stessa barra di selezione per un lotto diagnostico più piccolo quando una cartella supera un limite dell'archivio. <a href="/screenshots/download-multi-select-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il download di una cartella di prova non vuota, accessibile ed entro entrambi i limiti si avvia nel browser. L'archivio completo conserva i percorsi delle cartelle interne per i contenuti inclusi e lascia invariato lo spazio di lavoro.

Se compare **You don't have download permission**, chiedi a un proprietario o amministratore dello spazio di lavoro di cambiare il tuo ruolo. **Nothing to download - the selection contains no files** significa che le righe selezionate non hanno prodotto elementi nell'archivio. Un errore di rete del browser dopo l'inizio dello streaming può lasciare un file locale parziale senza un comando dosya per riprovare; elimina la copia parziale e ripeti il download da File quando la connessione si è stabilizzata.

## Guide correlate

- [Scaricare una cartella di prova più piccola da File](/uploading/download-files)
- [Risolvere un caricamento o un download lento](/troubleshooting/slow-transfer)
