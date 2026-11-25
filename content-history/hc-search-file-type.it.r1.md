---
{
  "articleId": "hc-search-file-type",
  "locale": "it",
  "revision": 1,
  "title": "Filtrare i risultati di ricerca per tipo di file",
  "summary": "Usa Immagini, Video o Documenti per cercare estensioni dei file supportate nelle cartelle dosya accessibili, poi carica e verifica tutti i risultati sul web.",
  "category": "files",
  "articleSlug": "search-file-type",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Revisione locale del 2026-10-14 rispetto a apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/library-request.ts, apps/web/src/components/library/library-view.tsx e apps/api/src/lib/library/kinds.ts; non sono stati richiesti risultati delle raccolte di produzione.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "cercare tipo di file",
    "ricerca ordinamento e viste",
    "guida dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "52f1ce126def21d0e185f6d85a9293b2e5e6427503e472a2a317187259d6f994"
}
---
Le voci **Immagini**, **Video** e **Documenti** nella barra laterale aprono raccolte web che comprendono tutte le cartelle accessibili dello spazio di lavoro. Non limitano la ricerca alla cartella nel percorso di navigazione, non esaminano il contenuto dei file e non deducono il tipo dai dati MIME.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-file-type-workflow-map-2026-10-14.webp" alt="Procedura per tipo di file con le scelte Images, Videos e Documents, ricerca per nome, ordinamento per data e caricamento di 60 elementi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scegli una raccolta basata sulle estensioni, cerca i nomi al suo interno e continua a caricare finché il totale conferma la presenza di tutti i risultati accessibili. <a class="workflow-map-full" href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Estensioni supportate

- **Immagini** include .png, .jpg, .jpeg, .gif, .svg, .webp, .bmp, .heic, .heif, .avif, .tif e .tiff.
- **Video** include .mp4, .mov, .avi, .mkv, .webm, .m4v, .3gp, .mpg, .mpeg e .wmv.
- **Documenti** include .pdf, .doc, .docx, .xls, .xlsx, .ppt, .pptx, .csv, .txt, .md, .rtf, .odt, .ods, .odp ed .epub.

Un file con estensione diversa da quelle elencate non entra in nessuna delle tre raccolte.

## Passaggi

1. In **File** sul web scegli **Immagini**, **Video** o **Documenti** dalla barra laterale. Il ruolo deve consentire l’accesso alla pagina File; i membri limitati a una cartella ricevono risultati solo dal sottoalbero assegnato.
2. Usa il campo corrispondente: **Cerca foto…**, **Cerca video…** o **Cerca documenti…**. Dopo 300 millisecondi la ricerca confronta la parte inserita con il nome del file senza distinguere maiuscole e minuscole; % e _ sono caratteri letterali.
3. Scegli un ordine per data. Le foto offrono **Data di scatto · più recenti**, **Data di scatto · più vecchi** e **Caricato · recenti**. Video e documenti usano **Data di creazione** nelle prime due etichette.
4. Controlla i gruppi per mese e il totale. La prima richiesta carica al massimo 60 elementi.
5. Se ci sono altri risultati, scegli **Carica altri N**. Il comando carica al massimo altri 60 elementi; il completamento è indicato da **Elenco completo: N foto.**, **Elenco completo: N video.** o **Elenco completo: N documenti.**

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Riferimento dell’elenco risultati dosya per controllare nomi e conteggi nelle raccolte Photos, Videos o Documents basate sulle estensioni." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Verifica i nomi dei file e il conteggio caricati rispetto al totale prima di aprire un elemento dalla raccolta scelta. <a href="/screenshots/search-files-results-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Ogni riga restituita ha un’estensione del tipo scelto e rientra nell’ambito accessibile al membro. I file eliminati sono esclusi. I membri senza il permesso di nascondere file non ricevono file nascosti o elementi dentro cartelle nascoste; chi può gestire gli elementi nascosti può vederli. Un file bloccato può restare visibile come elemento con accesso limitato. Gli elementi dentro una cartella con blocco completo restano fuori dalla raccolta finché il membro non ha un token di sblocco della cartella non scaduto. La ricerca riguarda solo il nome: testo corrispondente dentro un documento non lo fa apparire.

Scegliendo **Tutto** esci dalla raccolta e torni alla cartella presente nell’URL. Tipo e ricerca selezionati sono di sola lettura e non convertono, spostano o modificano i tag dei file.

## Risoluzione dei problemi

- **La raccolta non mostra risultati.** Prova una parte più breve del nome o cancella il campo.
- **Manca un formato noto.** Confronta l’estensione finale con gli elenchi sopra; le estensioni non supportate sono escluse da queste raccolte.
- **È visibile solo una parte del totale.** Continua con **Carica altri N** finché non compare il messaggio con il conteggio finale.
- **La pagina indica Impossibile caricare foto, video o documenti.** Leggi l’errore mostrato e premi **Riprova**.

## Guide correlate

- [Cercare file](/files/search-files)
- [Organizzare i file](/files/organize-files)
