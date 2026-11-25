---
{
  "articleId": "hc-mobile-move-file",
  "locale": "it",
  "revision": 1,
  "title": "Spostare un file da dispositivo mobile",
  "summary": "Sposta un file cloud in una cartella visibile del suo spazio di lavoro, gestisci errori di accesso, blocchi e conflitti e verifica il risultato: cambiano solo i metadati.",
  "category": "files",
  "articleSlug": "mobile-move-file",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente con apps/mobile/app/pick-destination.tsx, src/files/FileActionsSheet.tsx, mutations.ts, mutationHooks.ts e apps/api/src/pages/api/files/[id]/move.ts, oltre a test soggetti a condizioni. La guida aggiornata è in attesa di pubblicazione in produzione.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "spostare file mobile",
    "azioni file mobile",
    "spostare file cloud",
    "spazio di archiviazione cloud",
    "copia di sicurezza file"
  ],
  "sourceRevision": 6,
  "sourceHash": "f20737d1b506147608771fee977aec1bd3b829ed443a8eb264d079b0ab65befe"
}
---
Sposta trasferisce un singolo file archiviato tra le cartelle del suo spazio di lavoro corrente. Modifica i metadati nel cloud senza scaricare o duplicare i byte; il selettore mobile non può trasferire un file in un altro spazio di lavoro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" alt="Procedura mobile per spostare un file: dal menu delle azioni alla navigazione limitata alle cartelle e ai controlli della destinazione sul server." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Naviga nella struttura delle cartelle dello spazio di lavoro corrente, scegli la directory visualizzata e lascia che l’API convalidi sia l’origine sia la destinazione. <a class="workflow-map-full" href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **File**, seleziona lo spazio di lavoro corretto e individua il file da spostare.
2. Apri le sue azioni e premi **Sposta**. L’azione viene mostrata ai ruoli il cui insieme di permessi caricato include `upload_files`; l’API verifica nuovamente il permesso all’invio.
3. In **Sposta in…**, tocca le cartelle per aprirle. Il selettore mostra solo le sottocartelle, ordinate per nome; **Nessuna sottocartella** indica che la cartella visualizzata non ha sottocartelle visibili, ma può comunque essere selezionata.
4. Premi **Sposta qui** per usare la cartella visualizzata. Al livello superiore, questa corrisponde alla radice dello spazio di lavoro.
5. Attendi **Spostato**. Il selettore si chiude e le query dei file vengono aggiornate. Apri la destinazione e verifica che l’elemento non sia più nella cartella precedente.

Il selettore usa lo spazio di lavoro attivo e non offre destinazioni in altri spazi di lavoro. Un membro limitato a una cartella può esplorare e spostare file solo all’interno della cartella assegnata. Se sceglie la radice dello spazio di lavoro, compare **You cannot move a file outside the folder you're confined to**; se seleziona un’origine fuori dall’ambito consentito, compare **This file is outside the folder you're confined to**.

Altri messaggi di rifiuto indicano il controllo non superato:

- **You don't have permission to move files** indica che al ruolo manca `upload_files`.
- **This file is locked and cannot be moved** indica che il file di origine è bloccato.
- **This file is inside a locked folder. Unlock the folder to move it.** riguarda una cartella superiore bloccata.
- **Target folder not found** indica una destinazione mancante o nascosta.
- **Target folder is locked** indica che il blocco della destinazione impedisce la scrittura.
- **File is already in this folder** indica che lo spostamento nella stessa cartella è rifiutato.
- **A file with this name already exists in the target folder** indica un conflitto che blocca lo spostamento; l’app mobile non rinomina automaticamente il file spostato.

Anche il blocco di una copia di sicurezza WordPress in corso può impedire l’uso di un’origine o di una destinazione e indica l’ora UTC fino alla quale la copia di sicurezza è protetta. La notifica di errore arriva dal server, il selettore rimane aperto e non avvengono spostamenti parziali.

Se l’operazione riesce, l’API modifica il riferimento alla cartella del file, invalida gli elenchi di origine e destinazione e le istantanee di sincronizzazione e registra l’attività `file_moved`. L’ID del file, i byte archiviati e la cronologia delle versioni rimangono invariati. Lo stato nel cloud è condiviso immediatamente; non esiste un pulsante dedicato per annullare. Se la destinazione era sbagliata, sposta il file indietro manualmente.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Schede per scaricare le app iPhone e Android con il selettore nativo della destinazione dei file cloud." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Usa l’attuale app mobile per accedere al selettore **Move to…** descritto sopra, che mostra solo le cartelle. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Dopo l’aggiornamento, il file cloud esistente compare una sola volta nella cartella scelta e non compare più nell’elenco di origine. Non viene creata una copia sul dispositivo e lo spazio di archiviazione usato nello spazio di lavoro non dovrebbe aumentare per il solo spostamento.

Se un errore persiste, risolvi il problema indicato relativo a ruolo, limitazione alla cartella, blocco, destinazione o conflitto prima di riprovare. Cambiare l’intestazione dello spazio di lavoro modifica ciò che viene mostrato in File, ma non consente a Sposta di trasferire file tra spazi di lavoro.

## Guide correlate

- [Trovare i file archiviati da dispositivo mobile](/files/mobile-browse-files)
- [Comprendere i controlli di accesso da dispositivo mobile](/account/mobile-permissions)
