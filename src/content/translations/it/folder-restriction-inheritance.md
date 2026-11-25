---
{
  "articleId": "hc-folder-restriction-inheritance",
  "locale": "it",
  "revision": 1,
  "title": "Capire le restrizioni ereditate delle cartelle",
  "summary": "Segui le regole di password, sola visualizzazione, elementi nascosti e ambito delle cartelle dalla cartella superiore agli elementi interni, senza indebolire l’accesso.",
  "category": "files",
  "articleSlug": "folder-restriction-inheritance",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice verificato il 2026-10-14 rispetto a apps/web/src/lib/lock-mode.ts, apps/web/src/components/lock-modal.tsx, apps/web/src/components/hide-modal.tsx, apps/api/src/lib/download-guard.ts, apps/api/src/lib/hidden/decide.ts, apps/api/src/lib/hidden/rest-gate.ts, apps/api/src/lib/sync/exclusions.ts, apps/api/src/lib/access/scope.ts, apps/api/src/lib/folder-lock-gate.unit.test.ts e apps/api/src/lib/folder-lock-write-gate.unit.test.ts. Verificati gli effetti di password e sola visualizzazione delle cartelle superiori, l’ereditarietà delle regole sugli elementi nascosti, gli sblocchi per visualizzatore, il comportamento di sincronizzazione e condivisione e il confinamento delle cartelle per i membri. Solo codice e test locali; nessuna identità in produzione usata.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "ereditarietà restrizioni cartelle",
    "protezione file e cartelle",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "995d13cda9d7e1d9bc55dfd3398725b60b8f3efd0d9bac4925ce6fbffe11a340"
}
---
L’indicatore di un elemento interno descrive solo parte del suo accesso effettivo. dosya valuta l’elemento, ogni cartella superiore, il ruolo del membro richiedente e l’eventuale limite di cartella assegnato. Analizza l’accesso dall’alto del percorso verso il basso prima di modificare l’elemento interno.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" alt="Schema delle restrizioni per un file interno: regole sugli elementi nascosti, cartelle superiori in sola visualizzazione o con password, ambito del membro e accesso finale." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Valuta l’intera catena di cartelle e l’identità del visualizzatore prima di considerare lo stato **Unlocked** o **Visible** dell’elemento interno come accesso effettivo. <a class="workflow-map-full" href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Annota il membro interessato, lo spazio di lavoro e il percorso completo della cartella. Prova con l’account di quel membro: i token di sblocco e le regole di occultamento rivolte agli utenti dipendono dall’identità.
2. Controlla la cartella radice assegnata al membro. Un membro confinato a una cartella può usare solo l’ancoraggio e i suoi discendenti. Una password non autorizza un percorso sopra o accanto a tale struttura.
3. Esamina ogni cartella dalla radice dello spazio di lavoro all’elemento interno. La finestra di blocco offre **Sbloccato**, **Solo lettura** e **Password** per ogni cartella scelta.
4. Per una cartella superiore **Password**, aprila e inserisci la sua password. Il valore corretto concede a questo membro accesso per un’ora. Il token di un collega non vale per lui e una condivisione pubblica non usa mai il token del membro.
5. Per **Solo lettura**, verifica che l’elemento interno sia navigabile e visualizzabile in anteprima, mentre il download come allegato è negato. I client di sincronizzazione escludono le strutture in sola visualizzazione o bloccate da password, anche se la route web di anteprima consente intenzionalmente contenuti in sola visualizzazione.
6. Controlla lo stato nascosto con un account dotato di **Hide files**. La scelta **Visibile** dell’elemento non prevale su una cartella superiore nascosta. Le regole che nascondono a tutti, a utenti selezionati o a ruoli selezionati si applicano ai discendenti.
7. Riprova l’azione effettiva: elenco, anteprima, download, caricamento, spostamento, eliminazione, condivisione o sincronizzazione. Queste funzioni usano intenzionalmente controlli diversi: un’anteprima riuscita non prova che download o modifica debbano riuscire.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Opzioni di blocco dosya per verificare se una cartella superiore è Unlocked, View only o protetta da Password." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La modalità della cartella superiore può essere più restrittiva di quella della riga dell’elemento interno: usa la gerarchia del percorso per individuare il limite che controlla l’accesso. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Una cartella superiore bloccata da password impedisce nuovi file e sottocartelle nella sua struttura finché quel visualizzatore non la sblocca. Blocca anche le normali azioni sui metadati, download, copia, spostamento ed eliminazione dei discendenti. Creazione e accesso ai link di condivisione valutano i blocchi completi senza rispettare i token di sblocco personali; un membro temporaneamente all’interno del blocco non può pubblicare un percorso per aggirarlo.

L’ereditarietà della sola visualizzazione è più limitata. Blocca i byte scaricabili ma lascia disponibili navigazione e anteprime supportate. Non usa un indirizzo del servizio per la password. Cambiare un elemento interno in **Sbloccato** non può quindi ripristinare i download finché una cartella superiore resta **Solo lettura**.

Le regole sugli elementi nascosti filtrano la visibilità, non richiedono password. I membri senza **Hide files** ricevono una risposta di elemento non trovato quando una regola per il loro utente, ruolo o per tutti si applica all’elemento o a una cartella superiore. Chi ha **Hide files** può vedere e configurare i contenuti nascosti: usa un account di prova senza questo privilegio per verificare l’esperienza degli interessati. Ogni configurazione per utente o ruolo accetta fino a 200 destinatari salvati.

Quando un blocco viene rimosso o modificato, le cache delle istantanee di sincronizzazione sono invalidate affinché i client successivi rivalutino la struttura. Un client può richiedere il normale aggiornamento. Rimuovere una regola di occultamento invalida lo stato di visibilità dello spazio di lavoro, ma una regola superiore rimasta continua a nascondere l’elemento interno.

Non risolvere un rifiuto ereditato spostando contenuti sensibili nella radice dello spazio di lavoro, a meno che anche lo spostamento sia approvato. Rimuovi o modifica la regola superiore che controlla l’accesso, oppure concedi il ruolo o l’ambito corretto, poi riprova con l’identità interessata.

## Risultato previsto

Il comportamento osservato dell’elemento interno corrisponde alla regola superiore e di identità più restrittiva applicabile alla funzione provata. Dopo una modifica voluta della cartella superiore, scompare solo quel controllo; gli altri permessi dello spazio di lavoro, le regole sugli elementi nascosti e il confinamento restano in vigore.

## Guide correlate

- [Bloccare e nascondere file](/files/lock-and-hide)
- [Criteri dello spazio di lavoro](/workspaces/policies)
