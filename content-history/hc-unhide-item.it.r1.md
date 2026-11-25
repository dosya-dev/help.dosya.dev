---
{
  "articleId": "hc-unhide-item",
  "locale": "it",
  "revision": 1,
  "title": "Rendere di nuovo visibile un elemento nascosto",
  "summary": "Scegli Visibile per un file o una cartella nascosti, mantieni gli altri controlli di accesso e verifica se una regola su una cartella superiore continua a nasconderli ai membri.",
  "category": "files",
  "articleSlug": "unhide-item",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminato il 2026-10-14 rispetto a apps/web/src/pages/files.tsx, apps/web/src/components/hide-modal.tsx, apps/api/src/pages/api/files/[id]/hide.ts, apps/api/src/pages/api/folders/[id]/hide.ts, apps/api/src/lib/hidden/decide.ts, apps/api/src/lib/hidden/rest-gate.ts e apps/api/src/lib/repo/types.ts. Verificate le etichette Unhide/Visible/Apply, il permesso hide_files, gli errori e le notifiche esatti, la rimozione atomica delle regole, il limite di 200 destinatari, la visibilità privilegiata e il comportamento delle cartelle superiori nascoste. Solo codice locale e test mirati; nessuna regola di visibilità in produzione è stata modificata.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "mostrare elemento nascosto",
    "protezione di file e cartelle",
    "guida dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "349ab1cce50d273cc527dc44b6b838ed4d404e0f5bb0e9e6de8a86e40ca027e0"
}
---
Rendere visibile un elemento rimuove la sua modalità nascosta e le regole sui destinatari. Non concede l’accesso allo spazio di lavoro, non amplia i limiti di un membro confinato a una cartella, non rimuove blocchi né annulla una cartella superiore nascosta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/unhide-item-workflow-map-2026-10-14.webp" alt="Procedura per mostrare un elemento nascosto: menu, opzione Visible, pulsante Apply e controllo separato della visibilità per il membro interessato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Rimuovi la regola che nasconde l’elemento con <strong>Visible</strong>, poi verifica il risultato effettivo con un account che era escluso. <a class="workflow-map-full" href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Accedi con un ruolo che includa **Nascondi file e cartelle**. Questo permesso abilita anche la visibilità privilegiata: chi lo possiede può vedere gli elementi nascosti agli altri membri.
2. In **File**, fai clic con il pulsante destro sul file o sulla cartella nascosti e scegli **Mostra**. Il titolo della finestra rimane **Nascondi file** o **Nascondi cartella**, perché lo stesso editor gestisce entrambe le modifiche alla visibilità.
3. Controlla l’opzione attiva prima di cambiarla: **Nascosto a tutti**, **Nascosto a utenti specifici** o **Nascosto a ruoli specifici**. Le opzioni per utenti e ruoli mostrano i destinatari attuali.
4. Scegli **Visibile**, la cui descrizione è **Visibile a tutti**, quindi scegli **Applica**. Il server scrive `hidden_mode: none`, rimuove il contrassegno di elemento nascosto, cancella chi lo ha impostato e quando, ed elimina le regole sui destinatari salvate per quell’elemento nella stessa operazione.
5. Attendi la notifica di conferma. Attualmente il testo web dice **File di nuovo visibile** e **Questo file è ora visibile a tutti.** anche per una cartella; interpretalo come conferma dell’aggiornamento della visibilità, non come una modifica del tipo di elemento.
6. Aggiorna la cartella che contiene l’elemento usando l’account del membro precedentemente interessato. Verifica che la riga compaia solo se il membro dispone anche dei normali accessi allo spazio di lavoro e alla cartella e dei permessi del ruolo.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Schermata di riferimento della protezione dosya che distingue le regole di visibilità dai controlli Unlocked, View only e Password." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le modalità di visibilità e blocco sono indipendenti; rendere visibile un elemento non modifica le eventuali protezioni **View only** o **Password**. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Se la riga continua a non comparire, controlla ogni cartella superiore. Una regola che nasconde una cartella superiore continua a filtrare l’elemento al suo interno, anche dopo che la modalità dell’elemento diventa **Visibile**. Verifica anche che l’accesso del membro di prova non sia limitato a un’altra cartella principale e che il suo ruolo includa **Accedi a File**.

L’API restituisce `You don't have permission to hide files` per un file o `You don't have permission to hide folders` per una cartella quando manca il permesso **Nascondi file e cartelle**. Se l’elemento è nascosto a chi effettua la richiesta, viene intenzionalmente segnalato come `File not found` o `Folder not found` prima di rivelare informazioni sui permessi. `Access denied` indica che l’account non è membro dello spazio di lavoro.

Quando modifichi una regola per destinatari specifici invece di rimuoverla, l’interfaccia richiede almeno un utente o ruolo e impedisce di nascondere l’elemento a te stesso o al tuo ruolo. I messaggi dell’API sono `You must select at least one user` e `You must select at least one role`; il repository conserva al massimo 200 destinatari. Questi limiti contano se decidi di restringere una regola anziché rendere l’elemento del tutto visibile.

Puoi annullare la modifica applicando una nuova modalità nascosta, ma l’aumento della visibilità ha effetto su tutti i membri altrimenti autorizzati che erano esclusi dalla regola rimossa. Verifica i destinatari previsti prima di selezionare **Applica**, soprattutto per una cartella i cui elementi interni ne ereditano la visibilità.

## Risultato previsto

L’elemento non ha più una regola che lo nasconde direttamente, i precedenti destinatari sono rimossi e i membri autorizzati possono vederlo dopo l’aggiornamento. Regole delle cartelle superiori, blocchi, limiti di appartenenza e restrizioni del ruolo continuano a controllare l’accesso.

## Guide correlate

- [Bloccare e nascondere file](/files/lock-and-hide)
- [Criteri dello spazio di lavoro](/workspaces/policies)
