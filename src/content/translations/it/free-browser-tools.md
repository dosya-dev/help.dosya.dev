---
{
  "articleId": "hc-free-browser-tools",
  "locale": "it",
  "revision": 2,
  "title": "Usa gli strumenti gratuiti di dosya nel browser",
  "summary": "Sei strumenti gratuiti su dosya.dev/tools: rimuovi i metadati delle foto, verifica un checksum e calcola le dimensioni di array RAID, download e video. Senza account e senza caricamenti.",
  "category": "files",
  "articleSlug": "free-browser-tools",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a src/lib/tools/registry.ts, src/pages/tools/index.astro, src/pages/tools/exif-remover.astro, src/pages/tools/checksum-calculator.astro, src/pages/tools/raid-calculator.astro, src/pages/tools/download-time-calculator.astro, src/pages/tools/file-size-converter.astro, src/pages/tools/video-file-size-calculator.astro e src/components/tools/ToolInvite.astro. Per questa guida gli strumenti non sono stati eseguiti in un browser e il funzionamento offline non è stato provato.",
  "related": [
    "hc-create-link",
    "hc-large-upload",
    "hc-nas-backup"
  ],
  "keywords": [
    "strumenti gratuiti per file",
    "rimuovere dati EXIF",
    "calcolo checksum",
    "calcolatore RAID",
    "convertitore dimensioni file"
  ],
  "sourceRevision": 2,
  "sourceHash": "b8b4f88823012de60087a39692245f1f1afd8678e167170a7ba7161e0f6db081"
}
---
Su [dosya.dev/tools](https://dosya.dev/tools/) offriamo una piccola raccolta di strumenti gratuiti. Rispondono a domande veloci su file, foto e spazio di archiviazione. Funzionano senza accedere e senza limiti giornalieri.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-light-href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" alt="Quattro riquadri mostrano l’apertura di dosya.dev/tools, l’uso di uno strumento nella stessa pagina, i file che restano nel browser e il download del risultato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Gli strumenti non richiedono un account e i file che trascini non lasciano mai il browser. <a class="workflow-map-full" href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-light-href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## I tuoi file restano sul tuo dispositivo

Due strumenti lavorano su un file: Rimuovi EXIF e il calcolatore di checksum. Entrambi leggono il file nella scheda del browser. Il file non viene mai inviato a dosya né a nessun altro.

Gli altri quattro sono calcolatori. Inserisci solo dei numeri, senza caricare nulla. Ogni pagina mostra anche la formula usata, così puoi verificare il risultato.

## I sei strumenti

### Rimuovi EXIF

[Rimuovi EXIF](https://dosya.dev/tools/exif-remover/) mostra cosa rivela una foto su di te, poi ti dà una copia senza quei dati.

- Trascina sulla pagina una o più foto JPEG, PNG o WebP. Le foto HEIC dell’iPhone non sono ancora supportate, quindi esportale prima in JPEG.
- Per ogni foto compare l’elenco dei dati trovati, come la fotocamera, la data e la posizione GPS. Se è presente una posizione, **See the location on a map** la apre su un sito di mappe pubblico.
- Scegli **Download clean copy**. Il nuovo file mantiene il nome originale con l’aggiunta di **-clean**. Con più foto, **Download all clean copies** le salva tutte insieme.
- L’immagine non viene ricodificata, quindi la qualità non cambia. Il profilo colore e l’orientamento restano. Vengono rimossi le miniature incorporate, le note del produttore e i dati aggiuntivi dopo l’immagine, come il video di una foto in movimento.
- Ogni foto può arrivare a 200 MB.

Lo strumento non può nascondere ciò che si vede nell’immagine stessa, come un cartello stradale.

### Calcolatore di checksum

[Calcolatore di checksum](https://dosya.dev/tools/checksum-calculator/) conferma che un download è completo e non è stato alterato.

- Trascina un file qualsiasi. La pagina calcola MD5, SHA-1, SHA-256 e SHA-512.
- Incolla il valore che ti è stato fornito in **Compare with a checksum you were given**. Maiuscole, minuscole e spazi non contano.
- Per i file oltre 2 GB viene calcolato solo MD5, perché i valori SHA richiedono l’intero file in memoria.
- Se puoi scegliere, preferisci SHA-256. MD5 e SHA-1 rilevano un download danneggiato, ma possono essere falsificati di proposito.

### Calcolatore RAID

[Calcolatore RAID](https://dosya.dev/tools/raid-calculator/) calcola quanto spazio ti offre un array. Scegli RAID 0, 1, 5, 6, 10 o JBOD, il numero di dischi e la capacità di ogni disco. Mostra lo spazio utilizzabile, quello dedicato alla protezione e quanti dischi possono guastarsi. I risultati sono espressi sia in TB sia in TiB.

Il RAID fa funzionare un NAS anche con un disco guasto. Non sostituisce una copia di sicurezza fuori sede.

### Calcolatore del tempo di download

[Calcolatore del tempo di download](https://dosya.dev/tools/download-time-calculator/) stima quanto dura un trasferimento. Inserisci la dimensione del file e la velocità della connessione in kbps, Mbps, Gbps o MB/s. Vale sia per i caricamenti sia per i download e confronta le velocità di linea più comuni.

### Convertitore di dimensioni dei file

[Convertitore di dimensioni dei file](https://dosya.dev/tools/file-size-converter/) converte tra byte, KB, MB, GB, TB e PB, e le unità binarie da KiB a PiB. Tutte le unità si aggiornano mentre scrivi. Spiega anche perché un disco nuovo da 1 TB risulta di circa 931 GB.

### Calcolatore delle dimensioni dei file video

[Calcolatore delle dimensioni dei file video](https://dosya.dev/tools/video-file-size-calculator/) stima quanto sarà grande un video. Scegli risoluzione, frequenza dei fotogrammi, codec e durata. Tra i codec ci sono H.264, H.265, AV1 e ProRes. Puoi anche inserire il bitrate video e audio per una stima più precisa.

## Passaggi: usa uno strumento

1. Vai su [dosya.dev/tools](https://dosya.dev/tools/) e scegli **Open tool** nella scheda che ti serve.
2. Trascina un file o compila i campi. I risultati compaiono nella stessa pagina.
3. Con Rimuovi EXIF, scarica la copia pulita prima di lasciare la pagina. Quando chiudi la scheda non resta nulla.

## Risultato atteso

Ottieni la risposta o il file ripulito nel browser. Nel tuo account dosya non compare nulla, perché gli strumenti sono separati dall’account.

## Usare i risultati con dosya

- **Archivia una foto pulita.** Carica la copia pulita come qualsiasi altro file. Quando condividi foto tramite link, l’opzione **Rimuovi metadati delle foto.** elimina questi dati anche per i destinatari. Consulta [come creare un link di condivisione](/sharing/create-link).
- **Pianifica un caricamento grande.** Usa il calcolatore del tempo di download, poi leggi [come caricare file di grandi dimensioni](/uploading/large-files) per sapere cosa aspettarti.
- **Fai una copia di sicurezza di un NAS.** Dopo aver dimensionato un array, segui [la guida alle copie di sicurezza dei NAS](/integrations/nas-backup) per inviare una copia fuori sede.

Ogni pagina degli strumenti termina con un invito a creare un account gratuito. È facoltativo e gli strumenti funzionano allo stesso modo anche senza.

## Guide correlate

- [Crea un link sicuro per condividere file](/sharing/create-link)
- [Carica un file molto grande](/uploading/large-files)
- [Creare copie di sicurezza di un NAS Synology, QNAP o ASUSTOR](/integrations/nas-backup)
