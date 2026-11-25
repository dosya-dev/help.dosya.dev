---
{
  "articleId": "hc-batch-delete-files",
  "locale": "it",
  "revision": 1,
  "title": "Eliminare più elementi insieme",
  "summary": "Elimina più file e cartelle in sicurezza in dosya, scopri i limiti dei blocchi, i rifiuti dovuti a elementi bloccati e i risultati parziali, poi verifica ogni elemento in Eliminati.",
  "category": "files",
  "articleSlug": "batch-delete-files",
  "status": "published",
  "lastReviewed": "2026-11-11",
  "verification": "Esaminato localmente il 2026-11-10 rispetto a apps/web/src/pages/files.tsx (runBulkDelete), apps/web/src/lib/folder-trash.ts, apps/web/src/lib/folder-purge.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/pages/api/folders/[id].ts, apps/api/src/lib/backup-lock.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, ai relativi test unitari e a apps/desktop/src/renderer/pages/FileBrowserPage.tsx. La pulizia giornaliera del cestino applica il periodo di conservazione previsto dal piano effettivo del proprietario dello spazio di lavoro: 7 giorni per il piano gratuito e 30 per gli altri. Il comportamento in produzione non è stato testato durante questo aggiornamento.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "eliminare più file",
    "azioni collettive sui file",
    "assistenza dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 8,
  "sourceHash": "5b9d42d8872502b99579448d7213dc34ae308c1594c2cfbb57554f1cc6707ae3"
}
---
Una normale eliminazione collettiva è recuperabile: sposta i file e le cartelle selezionati con le loro intere sottostrutture in **Eliminati**. I dati continuano a occupare spazio nello spazio di lavoro fino alla loro eliminazione definitiva.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" alt="Eliminazione collettiva in dosya: conteggi degli elementi selezionati, conferma, avanzamento per blocchi e verifica in Deleted." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>L’eliminazione recuperabile conferma la selezione visibile, elabora blocchi di dimensione limitata e lascia nel cestino elementi radice recuperabili da verificare. <a class="workflow-map-full" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- `delete_any_file` consente di eliminare gli elementi indipendentemente da chi li ha creati. `delete_own_files` vale solo per gli elementi dell’utente connesso e per le sottostrutture i cui contenuti superano lo stesso controllo di proprietà.
- Un file selezionato bloccato o un file attivo all’interno di una cartella superiore bloccata provoca il rifiuto del suo intero gruppo di massimo 20 file, quindi anche gli altri file di quel gruppo restano attivi. Le righe nascoste sono escluse dall’elaborazione.
- Il blocco di una copia di sicurezza WordPress attiva è un controllo preliminare separato. Un gruppo di file o una cartella che interessa l’albero protetto restituisce HTTP 423 con `error: backup_locked` e viene rifiutato per intero. L’app desktop invia i file e le cartelle selezionati in un’unica richiesta, quindi lì un solo elemento protetto provoca il rifiuto dell’intera richiesta mista senza scrivere nessuna delle due parti. Superato il controllo, in una richiesta mista di questo tipo una cartella viene saltata se non supera il controllo di proprietà, se è bloccata o si trova in una cartella bloccata, oppure se la sottostruttura non è autorizzata. Le altre cartelle idonee vengono elaborate.
- La selezione di una cartella include tutte le cartelle e i file figli attivi nella sua istantanea autorizzata. La conferma indica le radici selezionate, non ogni discendente.
- L’API accetta al massimo 500 ID di file per richiesta. Sul web i file selezionati vengono inviati in gruppi sequenziali di 20 ID di file, poi ogni cartella selezionata viene spostata separatamente in passaggi limitati, così l’avanzamento continua anche con una selezione grande.

## Passaggi

1. In **File**, seleziona le righe da rimuovere. Quando selezioni una Live Photo, anche il video abbinato viene incluso automaticamente nella richiesta di eliminazione; la conferma indica quanti video aggiuntivi sono inclusi.
2. Scegli **Elimina** nella barra di selezione.
3. Leggi **Vuoi eliminare gli elementi selezionati?** e verifica i conteggi separati di file e cartelle. Se ci sono cartelle, leggi l’avviso che anche tutto ciò che contengono viene eliminato.
4. Premi **Elimina**. Una volta iniziata, l’eliminazione recuperabile non può essere annullata; attendi che ogni gruppo di file e ogni cartella abbiano finito.
5. Se tutto è riuscito, vedrai **Eliminato**; altrimenti vedrai **Impossibile eliminare alcuni elementi**, con i conteggi degli elementi eliminati e non eliminati. Il messaggio riporta solo i conteggi: non dice perché un singolo elemento non è stato eliminato.
6. Apri **Eliminati** e verifica ogni file o cartella radice che cercavi. I discendenti di una cartella restano associati alla radice nel cestino e vengono ripristinati con essa, anziché apparire come radici indipendenti.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Elenco Files in dosya con caselle di selezione e area delle azioni collettive prima di un’eliminazione recuperabile." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Dopo l’operazione, confronta le righe selezionate con Eliminati, soprattutto se un ruolo può eliminare solo i propri caricamenti. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Gli elementi eliminati scompaiono dall’elenco attivo e restano recuperabili per il periodo di conservazione nel cestino previsto dal piano effettivo del proprietario dello spazio di lavoro: 7 giorni per il piano gratuito o 30 per gli altri. Una pulizia giornaliera elimina definitivamente i dati idonei dopo tale periodo, anche se eventuali operazioni in arretrato possono ritardarne l’eliminazione. Fino ad allora, i dati occupano spazio nello spazio di lavoro. I link di condivisione di file e cartelle vengono revocati durante lo spostamento nel cestino. Puoi scegliere prima **Elimina definitivamente**: questa azione separata rimuove i dati ed è irreversibile.

## Risoluzione dei problemi

- **Alcuni file sono rimasti attivi dopo un errore parziale.** Un file visibile con `view_only` o `full_lock`, o un file all’interno di una cartella bloccata, provoca il rifiuto di tutti i file del suo gruppo di massimo 20. Rimuovi il file bloccato dalla selezione, chiedi al proprietario di cambiare il blocco o sblocca la cartella superiore, poi seleziona di nuovo le righe rimanenti. I client API ricevono direttamente il motivo: “This file is locked and cannot be deleted” oppure “This file is inside a locked folder. Unlock the folder to delete it.”
- **La risposta è HTTP 423 con `error: backup_locked`.** Almeno un file o una cartella richiesti interessano una copia di sicurezza WordPress attiva e protetta. Nessun elemento di quel gruppo o di quella richiesta è stato eliminato; attendi l’ora `locked_until` restituita prima di selezionare di nuovo quegli elementi.
- **Una cartella è rimasta attiva.** Sul web la cartella viene conteggiata tra quelle non eliminate se il ruolo non ha i diritti su un discendente richiesto, se l’albero è bloccato o se la cartella è nascosta. Eliminala separatamente per ricevere il motivo specifico del rifiuto. Una richiesta che elenca le cartelle in `folder_ids`, come fa l’app desktop, procede per quanto possibile e salta quella radice senza far fallire le altre.
- **Una parte di una cartella grande è ancora attiva.** Il messaggio di errore indica quanti file erano già stati rimossi. Quei file si trovano in **Eliminati**; elimina di nuovo la cartella per continuare con il resto.
- **Il numero di elementi eliminati sembra superiore a quello in Eliminati.** Sul web una richiesta di file riuscita viene conteggiata come l’intero gruppo, mentre l’indirizzo del servizio può escludere righe nascoste, mancanti, già eliminate o non autorizzate. Verifica le radici effettive nel cestino e riprova solo con gli elementi visibili rimasti.
- **Ti serve spazio subito.** Apri **Eliminati**, seleziona gli elementi nel cestino confermati e scegli **Elimina definitivamente**. Questa azione separata è irreversibile e le cartelle grandi possono richiedere più passaggi di cancellazione limitati.

## Guide correlate

- [Organizzare i file](/files/organize-files)
- [Spostare e rinominare i file](/files/move-and-rename)
