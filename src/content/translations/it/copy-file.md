---
{
  "articleId": "hc-copy-file",
  "locale": "it",
  "revision": 1,
  "title": "Copiare un file in un’altra cartella",
  "summary": "Copia un file dosya in un’altra cartella, considera l’intero spazio richiesto dalla copia e risolvi errori di nome, permesso, blocco, quota o Live Photo.",
  "category": "files",
  "articleSlug": "copy-file",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminati localmente apps/web/src/pages/files.tsx, apps/mobile/app/pick-destination.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/files/[id]/copy.ts e i relativi test su conflitti, quota, destinazione e metadati. Il comportamento in produzione non è stato provato durante questo aggiornamento della documentazione.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "copiare file",
    "dettagli e copia file",
    "assistenza dosya",
    "spazio di archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "4572b08a139be1e58006cfb0d21c60a44ae55868f4b24647ac6afc4510af8e13"
}
---
La copia crea un nuovo ID file e un secondo oggetto archiviato nello stesso spazio di lavoro. L’origine rimane invariata e lo spazio occupato aumenta della dimensione completa in byte del file originale.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/copy-file-workflow-map-2026-10-14.webp" alt="Flusso di copia dosya: file di origine, scelta della destinazione, spazio riservato e due righe di file indipendenti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Una copia riuscita riserva altro spazio pari alla dimensione del file prima di aggiungere la riga indipendente nella destinazione. <a class="workflow-map-full" href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- La copia richiede `upload_files`, l’appartenenza allo spazio di lavoro di origine e l’accesso a origine e destinazione entro eventuali limitazioni alle cartelle.
- Un file con un proprio blocco non può essere copiato e un blocco completo su una cartella superiore può impedire l’accesso all’origine. È consentito copiare da una copia di sicurezza WordPress bloccata, ma non copiare in una copia di sicurezza protetta.
- Controlla la quota e la dimensione massima per file della credenziale. La copia equivale alla creazione di un file e può essere rifiutata prima del trasferimento dei byte.
- Scegli una destinazione senza il nome previsto per la copia. dosya non sovrascrive mai un file esistente.

## Procedura

1. Scegli il percorso per la piattaforma:
   - Su mobile, apri le azioni del file, scegli **Crea una copia**, esplora **Copia in…** e tocca **Copia qui**.
   - Su desktop, scegli **Copia in…**, seleziona una cartella in **Copy “filename”**, poi premi **Copia qui**.
   - Sul web, **Copia** aggiunge subito una copia alla cartella aperta. Per collocarla altrove, copia prima e usa **Sposta in…** sulla nuova riga.
2. Per una destinazione diversa, verifica che la cartella scelta sia attiva e appartenga allo stesso spazio di lavoro.
3. Invia la copia una volta e attendi **Copiato**, **Copiato** o **A copy has been added to this folder**.
4. Apri la destinazione e confronta nome, dimensione e contenuto con l’origine.
5. Verifica che l’origine esista ancora. Ora puoi rinominare, spostare, condividere, gestire le versioni o eliminare le due righe in modo indipendente.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Anteprima file dosya per confrontare i dettagli dell’origine con il nuovo elemento copiato nella destinazione." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confronta contenuto e dimensione in byte, poi usa ID e posizioni distinte per distinguere origine e copia. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Nella destinazione esistono un’altra riga di file e un altro oggetto. La copia in un’altra cartella mantiene il nome originale; una copia nella stessa posizione senza nome esplicito diventa **Copy of filename**. Hash del contenuto e date dell’origine sono conservati, ma condivisioni e modifiche successive non collegano i due file.

## Risoluzione dei problemi

- **“You don’t have permission to copy files.”** Il ruolo non ha `upload_files`.
- **“A file with this name already exists in the target folder.”** Rinomina o sposta l’elemento esistente oppure scegli un’altra destinazione. Ripetere una copia nella stessa posizione può entrare in conflitto con la riga **Copy of …** esistente.
- **“Target folder not found.”** Aggiorna il selettore: la cartella può essere nel cestino, nascosta, non più aggiornata o fuori dallo spazio di lavoro.
- **Rifiuto per spazio o dimensione massima.** Libera spazio, aumenta l’allocazione dello spazio di lavoro se consentito o usa una credenziale con un limite per file sufficiente.
- **Un avviso Live Photo indica che è stata copiata solo la foto.** Web e desktop inviano una seconda richiesta per il video associato. Se fallisce, la foto è già copiata; elimina la copia incompleta o copia il video separatamente prima di riprovare.
- **“Source file not found in storage.”** I metadati esistono ma l’oggetto archiviato non è leggibile. Riprovare non ripara i byte mancanti: ripristina una versione integra o contatta l’assistenza.

## Guide correlate

- [Visualizzare l’anteprima dei file](/files/preview-files)
- [Organizzare i file](/files/organize-files)
