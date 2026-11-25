---
{
  "articleId": "hc-upload-record-failure-details",
  "locale": "it",
  "revision": 1,
  "title": "Annotare i dettagli utili di un caricamento non riuscito",
  "summary": "Prima di svuotare la coda, annota l’errore esatto, nome e dimensione del file, destinazione, spazio di lavoro, ora, stato del browser e risultato del nuovo tentativo.",
  "category": "uploading",
  "articleSlug": "upload-record-failure-details",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente esaminato localmente il 2026-10-15; per questa revisione non è stato provato il comportamento in produzione. Verificato rispetto a: apps/web/src/pages/uploads.tsx; apps/web/src/components/uploads/upload-dock.tsx; apps/web/src/lib/upload-runner.ts; apps/web/src/lib/upload-persistence.ts; apps/web/src/stores/uploads.ts. Correzione circoscritta del codice verificata il 2026-10-23 rispetto a apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/web/src/lib/upload-types.ts, apps/web/src/lib/upload-runner.ts e apps/web/src/pages/uploads.tsx. Corrette le unità binarie multipart e distinta la destinazione originale di una riga conservata dalle opzioni correnti per le nuove righe, dove pertinente. La data di revisione dell’intero articolo e le immagini mantengono il loro ambito originale. Nessun caricamento in produzione è stato eseguito.",
  "related": [
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "annotare dettagli errore caricamento",
    "dettagli recupero caricamento",
    "guida dosya",
    "caricamento file"
  ],
  "sourceRevision": 6,
  "sourceHash": "8a2ddd65da2e84f5940109f4254e7792473e04ed87b136c514ef7b3e9d058cbe"
}
---
Una riga di caricamento non riuscito mostra il nome del file originale, la dimensione formattata, **Errore** e il messaggio del server o della rete che ha causato l’errore. L’interfaccia web non mostra un ID richiesta per queste righe: non inventarne uno e non copiare cookie di sessione, chiavi API, URL di caricamento o contenuti dei file nella nota per l’assistenza.

Annota i dati prima di scegliere **Rimuovi finiti**, **Pulisci**, **Rimuovi**, uscire dall’account o aggiornare la pagina. La coda può conservare fino a 50 righe recenti, ma gli oggetti `File` del browser non vengono conservati. Dopo l’aggiornamento, una riga non riuscita resta **Errore** con Riprova disattivato finché l’azione di recupero collettiva non sposta in **Interrotto** le righe prive dei dati.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: riga non riuscita conservata, messaggio rosso esatto, screenshot oscurato e sequenza Retry all failed poi Resume dopo l’aggiornamento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conserva la riga non riuscita e l’errore esatto; dopo l’aggiornamento usa <strong>Retry all failed</strong> per passare a <strong>Interrupted</strong> prima di riprendere la riga desiderata. <a class="workflow-map-full" href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Espandi **Coda dei caricamenti** o il pannello dei caricamenti e mantieni visibile la riga non riuscita; non premere ancora **Rimuovi finiti**, **Pulisci** o **Rimuovi**.
2. Copia il messaggio rosso esatto, inclusi valori numerici e punteggiatura, ad esempio **Errore di rete.**, un rifiuto dell’estensione nello spazio di lavoro o un messaggio sul limite di spazio.
3. Annota nome del file, dimensione mostrata, spazio di lavoro e destinazione originali scelti per la riga, data e ora locali con fuso orario e se l’errore è avvenuto prima o dopo l’inizio dell’avanzamento. Il controllo **Cartella** attuale riguarda le nuove righe e potrebbe non corrispondere più alla destinazione di quella non riuscita.
4. Indica che usi la pagina web **Caricamenti** di dosya, le versioni del browser e del sistema operativo e se hai aggiornato la pagina o cambiato account dopo la scelta del file.
5. Acquisisci uno screenshot limitato alla riga non riuscita e al contesto della destinazione; oscura indirizzi email o nomi di file vicini non necessari all’assistenza.
6. Se la riga conserva ancora i dati, premi una volta **Riprova** e annota il risultato. Se Riprova è disattivato dopo l’aggiornamento, annotalo prima di usare **Riprova i caricamenti con errori**: l’azione cambia ogni riga **Errore** priva dei dati in **Interrotto** e può rimettere in coda altre righe non riuscite che conservano i dati.

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="Pagina Upload files di dosya con recovery-example.txt, dimensione 49 B, Network error, stato Error e comandi Retry nella coda e nel pannello." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Questa vista mostra i dati utili: file, dimensione, testo esatto <strong>Network error</strong>, destinazione e azione <strong>Retry</strong> disponibile. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

I dati identificano una singola operazione non riuscita senza rivelare segreti: testo esatto della riga, metadati del file originale, destinazione, spazio di lavoro, fuso orario, ambiente client e risultato del tentativo controllato.

Se Riprova è disattivato con **Aggiungi di nuovo il file per caricarlo. Questa scheda non ne conserva più il contenuto.**, annota lo stato. Scegli **Riprova i caricamenti con errori** per spostare ogni riga in Errore priva dei dati in **Interrotto**, poi usa **Riprendi** su quella riga per scegliere di nuovo il file con lo stesso nome e la stessa dimensione; non esiste un controllo per passare da Errore a Interrotto su una singola riga. Per **Il file non corrisponde: il nome o il peso è diverso.**, conserva la riga originale e trova il file esatto usato prima. Rimuovere una riga elimina solo il record locale nella coda, non un file dosya salvato correttamente.

## Guide correlate

- [Risolvere un caricamento non riuscito](/troubleshooting/failed-upload)
- [Annullare un caricamento in sicurezza](/uploading/cancel-upload)
