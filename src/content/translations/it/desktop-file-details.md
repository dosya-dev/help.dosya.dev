---
{
  "articleId": "hc-desktop-file-details",
  "locale": "it",
  "revision": 1,
  "title": "Aprire i dettagli del file nell'app desktop",
  "summary": "Apri i metadati del file su desktop, distingui la finestra informazioni compatta dal pannello delle azioni e scopri blocchi, versioni, condivisioni e identificativi.",
  "category": "desktop",
  "articleSlug": "desktop-file-details",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificate etichette e azioni soggette a controllo in `apps/desktop/src/renderer/components/files/FileInfoDialog.tsx`, `FileDetailPanel.tsx`, `FileBrowserPage.tsx` e `main/menu-template.ts` il 2026-10-14. La produzione non è stata aperta.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "dettagli file desktop",
    "visualizzatore file desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "1b183b22dc5270852dbb7cb0a3a1924332647cdbe61cf1f28d89b6890571eea6"
}
---
dosya offre due schermate informative. **Vedi → Mostra dettagli del file** apre il pannello **Dettagli file** a destra quando è selezionato un solo file; non si apre per le cartelle. Il comando **Info** nel menu contestuale di un file o di una cartella apre la finestra compatta dei metadati in sola lettura.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp" alt="Dettagli file nell’app desktop: selezione di un file, controllo dei metadati e differenza tra visualizzare i dettagli e modificare il file." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Scegli esattamente un file, apri la schermata informativa e confronta nome e ID prima di usare qualsiasi azione. <a href="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Prima di iniziare

- Apri **File** nello spazio di lavoro corretto e trova il file desiderato.
- Scegli un solo file prima di usare il menu dell'applicazione. **Mostra dettagli del file** è attivo nella pagina File quando è selezionato un solo elemento, ma il pannello si apre solo se si tratta di un file e non è selezionata alcuna cartella.
- Aprire **Info** non modifica, scarica o elimina l'elemento. Le azioni nel pannello laterale possono cambiare lo stato nel cloud, quindi verifica prima il nome.
- I membri devono poter accedere all'elenco dei file. Le azioni di eliminazione, condivisione, ripristino e commento restano soggette a ruolo, proprietà, ambito della cartella e blocchi.

## Passaggi

1. Scegli un solo file in **File**, poi scegli **Vedi → Mostra dettagli del file** o premi **Command-I** su macOS / **Ctrl-I** su Windows o Linux. Si apre il pannello **Dettagli file** a destra; se scegli una cartella, il pannello non si apre.
2. Usa la scheda **Dettagli** del pannello per esaminare l'anteprima, la cronologia delle versioni, **Proprietà**, i **Link condivisi** attivi e le azioni disponibili **Apri file**, **Scarica**, **Condividi**, **Copia file** e **Elimina file**. La scheda **Commenti** mostra la discussione sul file.
3. Per aprire la finestra compatta dei metadati, fai clic destro su un file o una cartella e scegli **Info**. Confronta nome e tipo nell'intestazione prima di leggere le righe.
4. La finestra di un file può mostrare **Tipo**, **Dimensione**, **Dove** se disponibile, **Creato**, **Modificato**, **Versioni**, **Caricato da**, **Regione**, **Condivisione**, **Stato** e **ID**. La finestra di una cartella riporta invece il numero di elementi, la dimensione complessiva e i metadati della cartella. La dimensione include un valore leggibile e il numero esatto di byte.
5. Leggi attentamente **Stato**. Un elemento visibile senza restrizioni mostra **Normale**. Altri indicatori possono mostrare **Bloccato**, **Blocco** o **Nascosto**. Scegli la riga ID, il cui suggerimento è **Copia ID**, quando l'assistenza o una procedura API richiede l'identificativo stabile. Al termine scegli **Chiudi**; **Info** non prevede un salvataggio.
6. Per un file `full_lock`, inserisci la password in **Inserisci password** e scegli **Sblocca**. Finché il server non restituisce un token di sblocco, il pannello nasconde versioni e link di condivisione e mostra **Questo file è bloccato**. Un tentativo non valido può mostrare l'errore del server o **Password errata**; un errore di connessione indica **Impossibile raggiungere il server. Controlla la connessione e riprova.**

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Interfaccia desktop di dosya per aprire File e visualizzare i metadati di un singolo elemento selezionato." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Usa lo spazio di lavoro attivo nell'interfaccia desktop, poi esamina un file alla volta per assicurarti che la finestra e il pannello laterale si riferiscano all'elemento desiderato. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Risultato previsto

Il nome e l'identificativo del file selezionato corrispondono tra la riga in File e la schermata aperta. **Info** riporta i metadati salvati di un file o di una cartella senza modificarli. **Mostra dettagli del file** mostra solo informazioni e operazioni disponibili per il file selezionato; un file con blocco completo resta protetto finché la password corretta non viene accettata.

Il ripristino di versioni, la revoca di condivisioni e l'eliminazione sono modifiche separate. Se un ripristino riesce, vengono mostrati **Ripristinato** e **Restored to vN.** Se la revoca non riesce, può comparire **Revoca non riuscita.** / **Impossibile revocare il link di condivisione.** L'eliminazione avvia la normale procedura del cestino e non avviene per la sola apertura del pannello dei dettagli.

## Risoluzione dei problemi

**Mostra dettagli del file è disattivato.** Torna in File e seleziona un solo elemento. Il comando è disattivato altrove e se non selezioni un elemento o ne selezioni più di uno.

**Hai selezionato una cartella ma il pannello laterale non si apre.** Il conteggio include le cartelle, ma il pannello non si apre se è selezionata una cartella. Fai clic destro sulla cartella e scegli **Info** per aprire la finestra compatta dei metadati.

**Dove è assente.** La riga appare se disponibile; usa il percorso di navigazione o della cartella in File per stabilire la posizione. La sua assenza non significa che il file sia alla radice dello spazio di lavoro.

**Versioni o link di condivisione non compaiono.** Un file con una sola versione non mostra la cronologia. I link revocati vengono esclusi. Per un file con blocco completo, nessuno dei due elenchi viene caricato finché non viene sbloccato.

**I metadati sembrano non aggiornati.** Chiudi il pannello o la finestra, aggiorna l'elenco dei file e riapri l'elemento con lo stesso ID. Usa l'ID per distinguere copie con lo stesso nome.

## Guide correlate

- [Installare l'app desktop](/desktop/install-and-sign-in)
- [Anteprima dei file](/files/preview-files)
