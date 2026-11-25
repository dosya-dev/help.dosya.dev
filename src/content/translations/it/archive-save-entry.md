---
{
  "articleId": "hc-archive-save-entry",
  "locale": "it",
  "revision": 1,
  "title": "Salvare un elemento dell'archivio in dosya",
  "summary": "Salva un elemento idoneo dell'archivio come nuovo file in dosya, scegli una destinazione consentita e scopri le regole su dimensioni, permessi, quota ed errori.",
  "category": "files",
  "articleSlug": "archive-save-entry",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-save.ts, apps/api/src/pages/api/files/[id]/archive/save.ts, apps/api/src/lib/files/download-gate.ts e apps/api/src/lib/ingest/register.ts. Il comportamento in produzione non è stato verificato nuovamente.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "salvare elemento archivio",
    "strumenti archivio",
    "assistenza dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5675d72e65a714ba8a87a4f0ccde5d32ef8f7228c0fba3c6297706594d26c93"
}
---
**Salva su dosya** estrae un elemento idoneo dell'archivio nello stesso spazio di lavoro come normale file cloud. Non lo rimuove dall'archivio originale e, se esiste un file con lo stesso nome, aggiunge un suffisso al nome del nuovo file per evitare conflitti.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" alt="Estrazione dall'archivio al cloud: un elemento scelto, il selettore della destinazione e il file salvato in dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scegli un elemento verificato e una cartella cloud consentita, poi controlla il nome restituito dall'operazione di salvataggio. <a class="workflow-map-full" href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Requisiti

L'archivio originale deve essere visualizzabile e superare il controllo di copia dei byte usato per i download: un blocco di sola visualizzazione sull'archivio o una cartella superiore bloccata impedisce l'estrazione. Questo percorso non richiede separatamente il permesso `download_files` del ruolo. Il salvataggio richiede invece l'accesso **Carica i file** nello spazio di lavoro. I membri limitati a una cartella possono scegliere una destinazione solo al suo interno, mai la radice dello spazio di lavoro. La destinazione deve esistere, rimanere visibile e accettare contenuti; i blocchi completi e le cartelle bloccate delle copie di sicurezza WordPress impediscono la scrittura.

L'elemento scelto deve usare STORE o DEFLATE, non deve essere protetto da password e non può superare 4 GiB. Il piano, le regole sulle dimensioni dei file associate alle credenziali, la quota di archiviazione residua, la quota di traffico in uscita e il limite di trasferimenti simultanei possono imporre limiti inferiori.

## Passaggi

1. Apri l'archivio, trova la riga desiderata e confronta il nome visualizzato e la dimensione non compressa con il contenuto atteso.
2. Scegli il file e premi **Salva su dosya** nella barra delle azioni.
3. In **Salva nella cartella**, raggiungi una destinazione consentita e scegli **Salva qui**. Puoi scegliere la radice solo se il tuo accesso non è limitato a una cartella.
4. Attendi **Salvato in dosya**. Il testo di dettaglio riporta il nome effettivamente registrato nella destinazione, incluso l'eventuale suffisso aggiunto per risolvere un conflitto.
5. Apri la cartella di destinazione e visualizza l'anteprima del nuovo elemento. Confronta la dimensione restituita e il contenuto con l'elemento dell'archivio prima di farvi affidamento.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Esempio di immagine salvata per confrontare un file estratto in dosya con l'anteprima dell'elemento scelto nell'archivio." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Visualizza l'anteprima del nuovo elemento dopo l'estrazione per verificare anche il contenuto oltre alla corretta registrazione. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Errori e risoluzione

**You don't have upload permission in this workspace** richiede una modifica del ruolo. **Destination folder not found** significa che la cartella scelta è stata rimossa, nascosta o non è disponibile; riapri il selettore e scegli una posizione disponibile. Una destinazione bloccata restituisce un rifiuto `folder_locked`. **This entry is larger than 4 GiB. Download the archive to extract it.** non si risolve scegliendo un'altra cartella cloud.

Il server verifica la lunghezza dichiarata dell'elemento durante lo streaming. **This entry's data does not match its declared size; the archive is malformed.** richiede un contenitore originale corretto. **Could not write the extracted file to storage** significa che la registrazione non è stata completata; il servizio tenta di rimuovere l'oggetto parziale, quindi verifica la destinazione prima di riprovare.

Dal punto di vista dell'interfaccia, il salvataggio di un singolo elemento è atomico: una risposta positiva crea il nuovo file e registra un'attività `file_uploaded` con i metadati dell'estrazione dall'archivio. L'archivio originale resta intatto. Se in seguito rimuovi la copia salvata, a quel file separato si applicano le normali regole del cestino e di conservazione.

Per una cartella o **Salva tutto su dosya**, il tuo ruolo richiede anche il permesso **Crea cartelle**. Il client elabora al massimo 500 file idonei, crea una cartella contenitore e le directory annidate, poi salva gli elementi in sequenza. Se annulli, l'elaborazione si interrompe prima del file successivo; cartelle e file già creati rimangono. Gli elementi protetti da password o non supportati vengono saltati e i salvataggi precedenti non vengono annullati se un elemento successivo non riesce.

## Risultato previsto

L'elemento scelto appare come file indipendente di dosya nella cartella consentita selezionata, con un nome sicuro e il numero di byte dichiarato. L'archivio e le sue versioni rimangono invariati.

## Guide correlate

- [Ispezionare gli archivi](/files/archive-preview)
- [Anteprima dei file](/files/preview-files)
