---
{
  "articleId": "hc-mobile-archive-browse",
  "locale": "it",
  "revision": 1,
  "title": "Esplorare un archivio su mobile",
  "summary": "Esplora gli archivi ZIP, ISO e IMG su dosya mobile, visualizza le immagini, trasferisci altri elementi e salva in sicurezza i file idonei nello spazio di archiviazione cloud.",
  "category": "files",
  "articleSlug": "mobile-archive-browse",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/mobile/app/file/[id]/archive.tsx, apps/mobile/src/archive/ArchiveList.tsx, apps/mobile/app/pick-archive-destination.tsx, apps/mobile/src/archive/archiveSave.ts e apps/api/src/pages/api/files/[id]/archive/entry.ts. Il comportamento in produzione non è stato verificato nuovamente.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "esplorare archivio mobile",
    "strumenti file mobile",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "a1b023f8f4c196789f06a7658ffb665f039a8b82d7893d980b7bb95d8746123c"
}
---
dosya mobile permette di esplorare archivi `.zip` e immagini disco `.iso` e `.img` ISO 9660, un livello di cartelle alla volta. Aprire l’archivio non estrae tutti gli elementi né scarica l’intero file originale.

<figure class="help-screenshot"><a href="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp" alt="Archivio su mobile con pulsanti per la radice e le cartelle, elenco degli elementi, anteprima immagine e opzioni di trasferimento e salvataggio nel cloud." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Naviga nell'archivio un livello alla volta, poi scegli se visualizzare un'immagine in anteprima, trasferire un elemento tramite il sistema operativo o salvarne una copia in dosya. <a href="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Navigazione e disponibilità

L’intestazione mostra la directory corrente e **in archive-name**. Una riga di pulsanti inizia con **Radice**, seguita dalle directory del percorso corrente, e indica il numero di elementi a quel livello. Tocca una cartella per aprirla. Il pulsante Indietro nell’intestazione e quello fisico di Android fanno risalire di un livello; solo Indietro alla radice chiude l’archivio. Il gesto per tornare indietro è disattivato nelle cartelle annidate, per evitare di uscire dall’archivio.

Gli elementi STORE e DEFLATE si possono aprire. Gli elementi cifrati mostrano **Protezione password**, quelli con metodi non supportati **Compressione non supportata**; entrambi sono disabilitati. Le cartelle mostrano il numero di elementi, mentre un file idoneo mostra la dimensione non compressa.

## Passaggi

1. Nell’app iOS o Android, apri un file ZIP, ISO o IMG dallo spazio di lavoro desiderato.
2. Attendi l’elenco alla radice. La barra superiore lo identifica come **Archivio** o **Immagine disco**.
3. Tocca una cartella per aprirla. Usa un pulsante del percorso per passare direttamente a un livello precedente senza premere più volte Indietro.
4. Tocca un’immagine per aprire l’anteprima scura nell’app. Il piè di pagina mostra nome e dimensione dell’elemento; usa **Chiudi anteprima** per tornare indietro.
5. Tocca un altro tipo di file idoneo per scaricarlo nella cache dell’app e aprire il pannello di condivisione del sistema operativo. Il token di accesso viene inviato nell’intestazione della richiesta, non nell’URL.
6. Per conservare un elemento nello spazio di archiviazione cloud, usa la sua azione **Save name to dosya**, scegli una cartella in **Salva in…** e premi **Salva qui**.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Panoramica delle piattaforme dosya mobile con i client iPhone e Android supportati per esplorare gli archivi." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il percorso dell'archivio fa parte dei client dosya mobile; i controlli dell'archivio su browser e desktop usano invece un albero a due pannelli. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Regole per anteprima, trasferimento e salvataggio

Le immagini usano il percorso di autorizzazione per l'anteprima e possono restare visibili con accesso in sola visualizzazione. Ogni tocco su un elemento non immagine avvia una richiesta che consente l'esportazione con `dl=1`, perché il pannello del sistema operativo può offrire Salva su File o AirDrop. Se l'accesso al download è bloccato, l'app indica **Non hai i permessi per salvare o condividere questo elemento.** Altri errori di cache o rete producono **Questo elemento non è stato trasferito.**

Per salvare in dosya servono anche il permesso di caricamento e una destinazione consentita. I membri limitati a una cartella restano nella gerarchia assegnata. Per un elemento, la conferma indica **Saved name to dosya**. Se il server rifiuta l’operazione per blocco, quota, permesso o limite dei file, il messaggio compare nel selettore.

**Salva tutto su dosya** è disponibile alla radice dell’archivio e richiede anche il permesso **Crea cartelle**, perché racchiude la gerarchia estratta in una cartella con il nome dell’archivio. Un’operazione di salvataggio per cartella può contenere al massimo 500 file idonei. Oltre questo limite, l’app mostra **This folder has N files. Save smaller folders (up to 500), or transfer the archive.** Durante il salvataggio mostra **Saving N of M** e offre **Annulla**. Se annulli o si verifica un errore, le cartelle e gli elementi già salvati non vengono rimossi.

Se non ci sono elementi sicuri, alla radice compare **L’archivio è vuoto.** In una cartella annidata vuota compare **Questa cartella è vuota.** Se l’indice è troncato, compare **Showing the first X of Y entries. Transfer the whole archive to get the rest.** Se il server rifiuta l’elenco con un errore 413, compare **Questo archivio è troppo grande per essere elencato. Scaricalo per aprirne il contenuto.**

## Risultato previsto

I pulsanti del percorso e l’intestazione indicano il livello corrente. Un’immagine si apre in dosya; un altro formato idoneo apre il pannello di condivisione del sistema, se l’esportazione è consentita. Un elemento salvato appare come file separato nella cartella scelta dello spazio di lavoro. La sola esplorazione lascia invariato l’archivio.

## Guide correlate

- [Esplorare i file su mobile](/files/mobile-browse-files)
- [Controllare i duplicati](/files/review-duplicates)
