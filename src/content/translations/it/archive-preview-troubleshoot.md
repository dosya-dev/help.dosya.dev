---
{
  "articleId": "hc-archive-preview-troubleshoot",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere i problemi di anteprima di un archivio",
  "summary": "Individua archivi non validi, troppo grandi, non supportati o modificati confrontando l'errore esatto di dosya con i limiti relativi a formato, elenco ed elementi.",
  "category": "files",
  "articleSlug": "archive-preview-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/lib/container/refusals.ts, apps/api/src/pages/api/files/[id]/archive/index.ts e apps/api/src/pages/api/files/[id]/archive/entry.ts. Gli errori in produzione non sono stati riprodotti.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "risoluzione problemi anteprima archivio",
    "strumenti archivio",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "911f956164cdc5337ea7e98934073061cfd139b623449437c63178878127a00f"
}
---
Un errore può verificarsi mentre dosya legge la directory dell'archivio o recupera un elemento indicizzato, oppure mentre il browser lo decodifica. Il messaggio visualizzato indica quale livello verificare.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" alt="Diagnosi dell'anteprima di un archivio: annota l'errore esatto, distingui gli errori dell'elenco da quelli dei singoli elementi, confronta il risultato con un piccolo ZIP funzionante e scegli il rimedio adatto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Per diagnosticare l'anteprima dell'archivio, annota l'errore esatto, distingui gli errori dell'elenco da quelli dei singoli elementi, confronta il risultato con un piccolo ZIP funzionante e scegli il rimedio adatto. <a class="workflow-map-full" href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Prima di iniziare

- Tieni a disposizione l'archivio originale. Ricrearlo o caricarne uno sostitutivo produce byte diversi e può creare una nuova versione in dosya.
- Esegui la verifica nello stesso account, spazio di lavoro e percorso della cartella, così le regole di blocco e visibilità delle cartelle superiori restano confrontabili.
- Come file di controllo, usa un piccolo ZIP funzionante che contenga un'immagine compressa con Deflate.

## Passaggi

1. Riapri il contenitore archiviato e annota il titolo esatto. **This file isn't a valid zip** o **This file isn't a valid disk image** significa che l'analisi ha restituito 422.
2. Se il titolo è **Archivio troppo grande per elencare i file.**, scarica l'intero file. Una risposta 413 indica che la directory ha superato un limite di 16 MiB o un altro limite dell'elenco; riprovare con gli stessi byte non lo ridurrà.
3. Se vedi **Impossibile aprire questo archivio.**, verifica l'accesso all'archivio e alle cartelle superiori, aggiorna la sessione di rete e riprova una volta. Il dettaglio alternativo può riportare **Errore di rete. Riprova.**
4. Se l'albero viene caricato ma una riga no, controlla il suo indicatore. Gli elementi cifrati sono rifiutati con **Questa voce è protetta da password**; nell'anteprima ZIP non sono supportati metodi diversi da Store e Deflate.
5. Apri lo stesso archivio di immagini sicuramente funzionante. Se viene visualizzato, la causa è il contenitore o l'elemento originale. Se anche questo non funziona, riprova con un altro browser supportato e controlla l'accesso allo spazio di lavoro.


### Scegli il rimedio adatto all'errore

Per una directory valida ma troppo grande, usa **Scarica il file** e ispezionala in locale. In caso di cifratura o compressione non supportata, estrai con un'applicazione locale affidabile e carica solo il risultato verificato se serve una copia nel cloud. Per un elemento troppo grande per il visualizzatore integrato, usa **Scarica questo file** invece di modificare l'archivio.

Gli indici degli archivi possono essere conservati in una cache privata per un massimo di 3.600 secondi, ma le richieste includono la versione scelta. Dopo aver sostituito il file, chiudi il visualizzatore e riapri la versione desiderata; non presumere che l'albero di una versione descriva anche un'altra.

## Risultato previsto

Il problema dell'archivio viene classificato come errore di accesso o di rete, formato non valido, limite della directory, cifratura o compressione dell'elemento oppure limite del visualizzatore. La sola diagnosi non riscrive, elimina o estrae l'oggetto archiviato.

## Guide correlate

- [Ispezionare un archivio prima di estrarre i file](/files/archive-preview)
- [Visualizzare l'anteprima dei file in dosya](/files/preview-files)
