---
{
  "articleId": "hc-folder-test-inherited-restriction",
  "locale": "it",
  "revision": 1,
  "title": "Verificare una restrizione ereditata della cartella",
  "summary": "Prova un elemento interno come membro interessato per individuare il blocco superiore, la regola di occultamento, il ruolo o la radice assegnata che controlla l’accesso.",
  "category": "files",
  "articleSlug": "folder-test-inherited-restriction",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/api/src/lib/folder-lock-gate.unit.test.ts, apps/api/src/lib/folder-lock-write-gate.unit.test.ts, apps/api/src/lib/hidden/rest-gate.ts e apps/api/src/lib/download-guard.ts. Il comportamento in produzione non è stato provato; questa revisione attende la pubblicazione. Verifica circoscritta del codice il 2026-10-23: verificata la gestione dello sblocco per visualizzatore in apps/api/src/lib/workspace-do/repo/gates.ts folderBlocksNewContent/filesBlockedByFolderLock e apps/api/src/lib/repo/file-move.ts; precisata la prova del rifiuto di scrittura per lo stato precedente allo sblocco della cartella superiore da parte del visualizzatore. Mantenuta la data originale della revisione completa; nessuna modifica dell’accesso in produzione.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "verificare restrizione ereditata cartella",
    "protezione cartelle e dettagli di accesso",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "8ae7eafcc6ff71003cb18efc1024a9da3e68e21237c66afbb57a9974e77c0c4c"
}
---
Un elemento interno può sembrare non protetto nel suo menu anche se una cartella superiore lo controlla ancora. Usa un account membro separato per verificare la regola effettiva, non solo l’impostazione salvata sull’elemento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" alt="Schema in tema chiaro: verifica delle cartelle superiori, accesso con password, controlli di sola visualizzazione e scrittura, condivisione e sincronizzazione separate." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema mostra ogni prova dell’accesso ereditato: individua le cartelle superiori, prova le password, controlla sola visualizzazione e scrittura, poi verifica separatamente condivisione e sincronizzazione. <a class="workflow-map-full" href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prepara una prova sicura**

Scegli un file interno non sensibile e annota ogni cartella del percorso. Annota ruolo del membro, radice assegnata e se una cartella superiore è nascosta o impostata su **Solo lettura** o **Password**. Proprietari e membri con privilegi elevati sugli elementi nascosti possono vedere più degli utenti normali e sono quindi poco adatti alla prova.

## Passaggi

1. Accedi come membro interessato in una finestra privata o un profilo separato. Parti dalla radice visibile al membro e raggiungi l’elemento interno senza usare lo stato memorizzato di un proprietario.
2. Con **Password** sulla cartella superiore, verifica che l’elemento interno non sia disponibile prima dello sblocco. Inserisci la password corretta sulla cartella superiore e riprova: lo sblocco del visualizzatore dura un’ora per quel membro.
3. Con **Solo lettura** sulla cartella superiore, verifica che navigazione e anteprima funzionino mentre il download è rifiutato. Un elemento interno contrassegnato **Sbloccato** non deve aggirare il blocco superiore.
4. Prova un’operazione di scrittura, come caricamento o spostamento, prima di sbloccare la cartella superiore con password. Il blocco rifiuta l’operazione anche se il ruolo del membro normalmente la consente. Dopo aver inserito la password della cartella, ripeti l’operazione: l’autorizzazione personale può soddisfare il controllo di quella cartella superiore, mentre restano validi il blocco dell’elemento, lo stato della destinazione, le altre cartelle superiori e i permessi del ruolo.
5. Prova separatamente il link e il client di sincronizzazione interessati. L’accesso tramite condivisione non usa il token di sblocco del visualizzatore del membro e le strutture con blocco completo o sola visualizzazione sono escluse dalla sincronizzazione.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Esempio di blocco file dosya con Unlocked, View only e Password per Launch review.pdf." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’esempio sul file mostra le tre modalità salvate usate anche per le cartelle; le prove dell’ereditarietà devono comunque esaminare le cartelle superiori perché la scelta Sbloccato su un elemento interno non prevale su di esse. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Interpretare un elemento mancante**

Un elemento interno mancante non prova che la causa sia solo il blocco. Le regole sugli elementi nascosti sono ereditate separatamente e possono restituire **Folder not found** o omettere righe. Il confinamento alla radice assegnata può rendere un percorso irraggiungibile. Il membro può anche non avere una capacità richiesta, come l’accesso alla pagina file o il download. Cambia un controllo alla volta, aggiorna e ripeti la stessa prova.

Se una password corretta smette di funzionare, verifica se lo sblocco di un’ora è scaduto o un responsabile ha cambiato la password. Non provare ripetutamente a indovinare: cinque errori possono produrre un blocco persistente di 15 minuti, mentre un limite separato di richieste per isolate può restituire **Too many requests** con `Retry-After`.

## Risultato previsto

La prova identifica la cartella superiore o il limite dello spazio di lavoro che controlla l’accesso; l’elemento interno segue tale regola per navigazione, anteprima, download, scritture, condivisioni e sincronizzazione.

## Guide correlate

- [Bloccare una cartella](/files/lock-folder)
- [Capire le restrizioni ereditate delle cartelle](/files/folder-restriction-inheritance)
