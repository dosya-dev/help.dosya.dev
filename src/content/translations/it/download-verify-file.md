---
{
  "articleId": "hc-download-verify-file",
  "locale": "it",
  "revision": 1,
  "title": "Verificare un file scaricato tramite nome e dimensione",
  "summary": "Confronta il nome e la dimensione visualizzata del file scaricato con i dettagli in dosya, poi apri la copia locale per verificare che sia quella desiderata.",
  "category": "uploading",
  "articleSlug": "download-verify-file",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente esaminato localmente il 2026-10-15; il comportamento in produzione non è stato verificato per questa revisione. Verificato rispetto a: apps/web/src/components/file-detail-panel.tsx; apps/web/src/components/file-viewer.tsx; apps/web/src/pages/files.tsx; apps/api/src/pages/api/files/[id]/download.ts. Controllo circoscritto del sorgente il 2026-10-23: verificato che handleDownload in apps/web/src/pages/files.tsx e i link Download in apps/web/src/components/file-detail-panel.tsx e apps/web/src/components/file-viewer.tsx omettono il token personale del file; apps/api/src/pages/api/files/[id]/download.ts richiede ut per il full_lock proprio del file ma risolve i permessi delle cartelle superiori tramite l'identità del visualizzatore. Conservata la data originale della revisione completa; nessun download in produzione.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "verificare file scaricato",
    "preparazione e verifica download",
    "assistenza dosya",
    "caricamento file"
  ],
  "sourceRevision": 6,
  "sourceHash": "83ee361d079f4f975977131c77095492a280f07857c6633338713916225f5f8b"
}
---
L'azione **Scarica** su un singolo file apre `/api/files/:id/download`, che controlla appartenenza, accesso a File, permesso `download_files`, limitazione alla cartella, stato nascosto e blocchi. Una richiesta accettata reindirizza a un URL firmato dell'oggetto, valido per 300 secondi. Il download non modifica l'elemento in dosya.

Il pannello **Dettagli file** di dosya mostra il nome salvato e una dimensione leggibile. Usa questi valori per identificare il risultato nel browser; dosya non mostra né allega un checksum per questo confronto manuale.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" alt="Verifica file in quattro passaggi: apri File details, annota nome e dimensione in dosya, scarica il file e confronta la copia locale prima di aprirla." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Annota nome originale e dimensione visualizzata in <strong>File details</strong>, poi confrontali con il download locale completato nel browser. <a class="workflow-map-full" href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. In **File**, scegli l'elemento desiderato e apri **Dettagli file**; annota nome completo, estensione e **Peso** visualizzato.
2. Verifica di vedere il file attuale e non una versione storica, perché il download dalla riga di una versione può avere una dimensione in byte diversa.
3. Scegli **Scarica** e attendi che il browser indichi il trasferimento come completato; riparti da File se un reindirizzamento firmato di 300 secondi scaduto non funziona più.
4. Nell'elenco dei download del browser o nelle proprietà del file del sistema operativo, confronta il nome salvato con quello in dosya; il browser può aggiungere un suffisso locale se il nome esiste già.
5. Confronta il numero di byte locale o la dimensione formattata con **Dettagli file**, tenendo conto solo dell'arrotondamento introdotto dalle unità leggibili.
6. Apri la copia locale con un'applicazione affidabile ed esamina contenuti rappresentativi prima di usare, condividere o eliminare un'altra copia.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Elenco File di dosya con nomi e colonna Size prima della verifica locale di un download." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>L'elenco File fornisce nome originale e dimensione visualizzata per il confronto con un download locale. <a href="/screenshots/download-multi-select-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il file locale corrisponde all'elemento scelto in dosya: il nome originale è riconoscibile, la dimensione corrisponde ai dettagli dopo l'arrotondamento delle unità e un'applicazione affidabile può leggerlo. L'originale resta nel suo spazio di lavoro.

Un suffisso locale come `report (1).pdf` di norma significa che il browser ha evitato di sovrascrivere un file locale esistente; verifica dimensione e contenuto senza presumere una rinomina in dosya. **This file is view-only and cannot be downloaded** richiede un altro elemento o una modifica del blocco da parte di un membro autorizzato. Per **This file is locked. Enter the lock password to access it**, l'API diretta richiede nella richiesta di download il token personale di sblocco emesso per il file. L'attuale menu File, il pulsante Download nei dettagli e Download nell'intestazione del visualizzatore non inviano quel token, quindi sbloccare l'anteprima e premere di nuovo quei comandi non basta. Usa un client che invii il token valido oppure chiedi a un responsabile autorizzato di rimuovere il blocco del file solo se si intende consentire il download normale. Le cartelle superiori protette da password usano un permesso personale separato risolto dal tuo account.

## Guide correlate

- [Scaricare il file originale da verificare](/uploading/download-files)
- [Verificare un archivio ZIP dosya scaricato](/uploading/verify-downloaded-archive)
