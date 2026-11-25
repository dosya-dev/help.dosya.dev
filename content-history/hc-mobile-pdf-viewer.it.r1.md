---
{
  "articleId": "hc-mobile-pdf-viewer",
  "locale": "it",
  "revision": 1,
  "title": "Leggere un PDF sul dispositivo mobile",
  "summary": "Visualizza e leggi PDF sul dispositivo mobile, riprendi da una pagina salvata, usa indice e segnalibri, condividi una copia locale e risolvi i problemi di apertura.",
  "category": "files",
  "articleSlug": "mobile-pdf-viewer",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/mobile/src/viewer/stages/PdfStage.tsx, apps/mobile/src/reader/PdfReader.tsx, apps/mobile/src/viewer/useFilePreview.ts e apps/mobile/src/reader/PdfReader.test.tsx. La distribuzione mobile in produzione non è stata testata e non è stata eseguita alcuna operazione in produzione.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "visualizzatore PDF mobile",
    "visualizzazione di contenuti multimediali su dispositivi mobili",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "59f980449c370b35bbaace152eff5d425563c8d2bce254381d57de447b94c9bf"
}
---
Il visualizzatore mobile mostra prima un’anteprima PDF nativa con l’indicatore **Pagina _n_ di _total_**. Scegli **Leggi** per aprire il lettore dedicato, che salva sul dispositivo la posizione di lettura e i segnalibri associati all’ID del file.

<figure class="help-screenshot"><a href="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp" alt="Visualizzazione di un PDF su dispositivo mobile: anteprima con numero di pagine, Read, posizione salvata, indice e comandi dei segnalibri." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Verifica prima il contatore delle pagine, poi entra in modalità di lettura per riprendere e usare indice e segnalibri. <a href="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Accedi all’account e allo spazio di lavoro a cui appartiene il PDF. Per un file completamente bloccato, inserisci la password prima che l’app mobile possa ottenere i byte dell’anteprima.
- Dopo la prima apertura tramite rete, l’app conserva i normali PDF nella cache del dispositivo; un file in sola visualizzazione usa il percorso autenticato dei dati grezzi e non viene inserito nella cache dei download.
- La prima apertura può consumare una quantità di dati mobili pari ai byte richiesti dalla libreria PDF nativa. Per documenti grandi usa il Wi-Fi e lascia spazio sufficiente sul dispositivo per la cache.

## Passaggi

1. Apri il PDF nel visualizzatore di file mobile. Attendi l’indicatore di attività, poi verifica **Pagina 1 di _total_** o la pagina su cui si ferma l’anteprima.
2. Pizzica per ingrandire e scorri fino a una pagina successiva nota. Un singolo tocco mostra o nasconde i comandi del visualizzatore.
3. Scegli **Leggi** per aprire il lettore completo. Dopo il caricamento dello stato salvato, dosya torna all’ultima pagina memorizzata, a meno che tu non abbia già cambiato pagina durante questa apertura.
4. Cambia pagina e lascia che i comandi si nascondano. dosya attende 2 secondi dall’ultimo cambio di pagina prima di salvare la posizione; tocca una volta per mostrare di nuovo i comandi, poi apri il menu del lettore.
5. Usa **Indice** per consultare la struttura del PDF, se il file ne contiene una. Attiva o disattiva il segnalibro per la **Pagina _n_** corrente, poi apri la scheda separata **Segnalibri** per tornare alle pagine salvate o rimuoverle. La scheda **Indice** elenca solo le voci della struttura.
6. Usa la condivisione del lettore solo quando una copia locale può lasciare dosya. I comandi di ricerca e tema non sono disponibili per i PDF in questo lettore mobile.
7. Chiudi normalmente il lettore. Alla chiusura, il salvataggio in coda registra la pagina corrente.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Panoramica dell’app mobile dosya su iPhone e Android, con il lettore PDF nativo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il lettore nativo usa la stessa identità di file salvata sui client iPhone e Android supportati. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Errori, spazio e ripristino

Se non è possibile risolvere l’URL o caricare il contenuto dell’anteprima, usa **Riprova** nel visualizzatore dei file. Il lettore completo mostra **Impossibile aprire questo libro** e offre **Chiudi** e **Apri dettagli file** quando la relativa funzione è disponibile. Verifica la versione del file e riprova con una connessione stabile prima di scaricare un’altra copia.

La cache dei PDF velocizza le aperture successive e non modifica l’oggetto nel cloud. La condivisione o il salvataggio crea una copia sul dispositivo, gestita dal telefono e dall’app destinataria; eliminare in seguito il file da dosya non elimina la copia. Segnalibri e posizione di lettura sono dati locali, non annotazioni PDF incorporate nel documento.

## Risultato previsto

L’indicatore delle pagine corrisponde al documento, la modalità di lettura riprende dalla posizione salvata e i segnalibri riportano alle pagine memorizzate. Anteprima e lettura non modificano il PDF nel cloud.

## Guide correlate

- [Usare le anteprime multimediali](/files/media-preview-controls)
- [Scaricare su mobile](/files/mobile-download-file)
