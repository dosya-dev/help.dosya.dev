---
{
  "articleId": "hc-web-command-search",
  "locale": "it",
  "revision": 1,
  "title": "Cercare in dosya con Command-K o Ctrl-K",
  "summary": "Apri la ricerca globale dalla tastiera, trova file, impostazioni, integrazioni e guide, poi scegli il gruppo di risultati corretto senza perdere il contesto dello spazio di lavoro.",
  "category": "files",
  "articleSlug": "search-with-command-k",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/web/src/components/layout/global-search.tsx e ai test attuali del componente il 2026-10-15, incluse scorciatoie, richieste di file da due caratteri, limiti dei risultati, comportamento della tastiera, azzeramento al cambio di spazio di lavoro, elementi recenti e link al centro assistenza. Nessuna ricerca in produzione inviata.",
  "related": [
    "hc-search-files",
    "hc-search-exact-file-name",
    "hc-navigate-web-app",
    "hc-image-editor"
  ],
  "keywords": [
    "ricerca Command K",
    "ricerca Ctrl K",
    "ricerca globale dosya",
    "cercare file cloud",
    "trovare impostazioni",
    "ricerca centro assistenza"
  ],
  "sourceRevision": 1,
  "sourceHash": "8cb89d908cbeefd66c66894c07d8836be8d74c1e4b2ea5a1912e7511718ce973"
}
---
Il grande campo nell’intestazione **Cerca file, impostazioni, integrazioni e assistenza** è la ricerca globale di dosya. Premi **Command-K** su macOS o **Ctrl-K** su Windows e Linux per attivarlo. Premi `/` quando il cursore è fuori da un altro campo per aprire lo stesso campo.

La ricerca globale riunisce destinazioni, integrazioni, guide e risultati di file o cartelle dello spazio di lavoro attivo. È diversa dal piccolo controllo **Cerca file…** nella pagina File, che restringe la vista File corrente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-light-href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/web-command-search-workflow-map-2026-10-15.webp" alt="Procedura di ricerca globale da tastiera con scorciatoia, ricerca, risultati raggruppati e verifica finale della destinazione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Apri la ricerca nell’intestazione dalla tastiera, distingui il gruppo di risultati e verifica lo spazio di lavoro attivo prima di aprire un file. <a class="workflow-map-full" href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-light-href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi: cerca dalla tastiera

1. Se cerchi un file o una cartella, controlla lo spazio di lavoro attivo: i risultati dei file provengono da quello spazio.
2. Premi **Command-K** o **Ctrl-K**; usa `/` solo quando il cursore non è già in un campo o editor di testo formattato.
3. Digita almeno **due caratteri** per avviare la ricerca di file e cartelle: dosya invia la richiesta 250 millisecondi dopo che smetti di digitare.
4. Leggi le intestazioni dei risultati: **File e cartelle**, **Vai a**, **Integrazioni** e **Aiuto**. Una destinazione molto pertinente può comparire per prima come risultato selezionato.
5. Muoviti con Freccia giù o Freccia su e premi Invio, oppure scegli una riga con il puntatore. Scegli **Vedi tutto** accanto a File o Aiuto se l’elenco breve non basta.
6. Dopo la navigazione verifica destinazione, spazio di lavoro, cartella o indirizzo del centro assistenza; premi **Esc** per uscire dall’elenco senza aprire un risultato.

## Come funzionano i risultati

L’elenco compatto mostra fino a cinque risultati di file e tre di cartelle. **Vedi tutto** accanto a File apre la pagina di ricerca completa con la stessa ricerca. I risultati delle guide aprono help.dosya.dev in una scheda separata e **Vedi tutto** accanto ad Aiuto apre l’elenco completo corrispondente nel centro assistenza.

Con una ricerca vuota, il campo mostra le destinazioni recenti diverse dalle guide per l’utente e lo spazio di lavoro attivi. Se scegli un file, una cartella, un’impostazione o un’integrazione, la scelta viene registrata tra gli elementi recenti. Le guide non vengono inserite in questo elenco.

Se nessuna riga è selezionata, Invio apre `/search` con la ricerca inserita. Se è preselezionato un risultato molto pertinente, Invio apre quello. Le frecce passano dall’ultima riga alla prima e viceversa.

Cambiare spazio di lavoro cancella la ricerca, chiude il menu, rimuove i vecchi risultati dei file e invalida una richiesta in corso. Così una risposta tardiva dello spazio precedente non compare nel nuovo.

## Risultato previsto

La scorciatoia attiva la ricerca globale, l’elenco separa i risultati per tipo e il risultato scelto si apre nello spazio di lavoro corretto o nella scheda esterna del centro assistenza.

## Risoluzione dei problemi

**Con un solo carattere non compaiono file.** Continua fino a inserire due caratteri. Le destinazioni statiche possono comparire prima, ma l’API dei file non viene chiamata sotto tale soglia.

**La scorciatoia non apre la ricerca mentre modifichi testo.** Command-K e Ctrl-K restano disponibili all’editor di testo formattato per il comando dei link. Fai clic fuori dall’editor o direttamente nel campo dell’intestazione.

**Il messaggio dice “Impossibile cercare i file.”** Impostazioni, integrazioni e guide caricate localmente possono ancora apparire. Controlla la connessione e riprova; se la richiesta dello spazio di lavoro continua a non riuscire, usa la ricerca completa in File.

**Manca un file noto.** Controlla prima lo spazio di lavoro. I risultati globali rispettano le regole di appartenenza e visibilità e non combinano i contenuti privati di tutti gli spazi di lavoro.

**Invio ha aperto una pagina invece della ricerca completa.** Era già selezionato un primo risultato molto pertinente. Premi Freccia giù per un’altra riga, fai clic su **Vedi tutto** o affina la ricerca.

## Guide correlate

- [Cercare file nello spazio di lavoro corretto](/files/search-files)
- [Cercare un nome file esatto](/files/search-exact-file-name)
- [Orientarsi nell’app web](/account/navigate-web-app)
- [Modificare un’immagine nell’app web](/files/edit-image)
