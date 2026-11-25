---
{
  "articleId": "hc-archive-download-entry",
  "locale": "it",
  "revision": 1,
  "title": "Scaricare un elemento dell'archivio",
  "summary": "Scarica un file idoneo da un archivio ZIP, ISO o IMG. L'archivio salvato resta invariato e si applicano i controlli di accesso in sola visualizzazione.",
  "category": "files",
  "articleSlug": "archive-download-entry",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/api/src/pages/api/files/[id]/archive/entry.ts, apps/api/src/lib/files/download-gate.ts e apps/api/src/lib/container/refusals.ts. Il comportamento in produzione non è stato verificato nuovamente.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "scaricare elemento archivio",
    "strumenti archivio",
    "assistenza dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "2785e5d77e33de1a6b46b05ef77a86d1b975e62bb79e90fe8a0a1f0d3d0d158c"
}
---
Scarica un singolo elemento quando non ti serve l'intero archivio ZIP o l'immagine disco. L'elemento scelto nella directory centrale viene trasferito in streaming e l'archivio salvato in dosya resta invariato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" alt="Download di un elemento dell'archivio: dalla scelta di un file indicizzato alla verifica della copia salvata sul dispositivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scegli la riga corrispondente nell'archivio, usa l'azione di download e verifica il file salvato sul dispositivo senza scaricare l'intero contenitore. <a class="workflow-map-full" href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Requisiti

- L'elemento deve essere un file compresso con STORE o DEFLATE. Cartelle, elementi cifrati e file con metodi di compressione non supportati non possono essere trasferiti in streaming.
- L'archivio deve essere visualizzabile e superare il controllo sulla copia dei byte. Il percorso dell'elemento non verifica separatamente il permesso `download_files` del ruolo; rifiuta gli archivi in sola visualizzazione e l'accesso se una cartella superiore è soggetta a restrizioni perché in sola visualizzazione, bloccata o nascosta.
- I download nel browser usano la posizione configurata nel browser. L'app desktop apre la finestra di salvataggio del sistema e richiede l'indice dell'elemento scelto, non l'intero archivio.

## Passaggi

1. Apri l'archivio da **File**, poi espandi la directory che contiene l'elemento.
2. Scegli la riga e verifica che il nome e la dimensione non compressa corrispondano al file che vuoi scaricare.
3. Scegli **Scarica** nell'intestazione dell'elemento selezionato. Se il formato non ha un visualizzatore integrato, usa **Scarica questo file** nella scheda alternativa.
4. Nell'app desktop, scegli una destinazione locale nella finestra di salvataggio del sistema. Nel browser, attendi il completamento del download.
5. Apri l'elemento salvato con un'applicazione locale adatta. Verifica nome, dimensione e contenuto prima di eliminare o modificare l'archivio originale.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Immagine selezionata per verificare che un elemento scaricato dall'archivio corrisponda al nome e all'anteprima mostrati." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Per un file con contenuti visivi, confronta l'elemento scaricato con l'anteprima, il nome e la dimensione mostrati nel visualizzatore dell'archivio. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Errori e risoluzione dei problemi

La richiesta di download include `dl=1`, che attiva il controllo sulla copia dei byte dopo il superamento del percorso di anteprima dell'archivio. Un archivio con blocco impostato su sola visualizzazione restituisce **This file is view-only and cannot be downloaded** con 403. Una cartella superiore bloccata viene nascosta con **File non trovato.** e codice 404. Rimuovi il blocco completo pertinente o chiedi a un amministratore di modificare blocco, stato nascosto o accesso alla cartella; riaprire lo stesso URL non aggira questi controlli.

Altre risposte del server indicano il tipo di errore:

- **That entry is a folder, not a file.** significa che l'indice scelto identifica una directory.
- **This entry is password-protected.** significa che dosya non può decifrare l'elemento.
- **This entry uses … compression, which is not supported.** indica il metodo non supportato.
- **No such entry in this archive.** può verificarsi quando la versione scelta e l'indice dell'elemento non corrispondono più.
- **Archive not found in storage.** significa che i metadati esistono ma non è possibile leggere i byte dell'archivio.

L'utilizzo e i limiti di trasferimento per il download vengono calcolati sulla dimensione non compressa dell'elemento prima dell'inizio dello streaming. Se l'operazione viene rifiutata per un limite di utilizzo, traffico in uscita o trasferimenti simultanei, attendi la fine di un trasferimento attivo o risolvi il limite dell'account, poi riprova. Un file locale scaricato solo in parte non è un risultato verificato: eliminalo e riavvia il download.

## Risultato previsto

Viene creato un solo file locale a partire dall'indice scelto nell'archivio. Il contenuto corrisponde all'elenco e all'anteprima, mentre l'archivio nel cloud, la cronologia delle versioni e tutti gli altri elementi restano invariati.

## Guide correlate

- [Ispezionare gli archivi](/files/archive-preview)
- [Anteprima dei file](/files/preview-files)
