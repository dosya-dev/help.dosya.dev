---
{
  "articleId": "hc-activity-filter-category",
  "locale": "it",
  "revision": 1,
  "title": "Filtrare le attività per categoria",
  "summary": "Scegli una o più categorie di attività, scopri gli eventi inclusi in ciascun gruppo e verifica il totale corrispondente e il ritorno alla prima pagina dopo le modifiche.",
  "category": "workspaces",
  "articleSlug": "activity-filter-category",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Il 2026-10-14 sono stati verificati l'interfaccia delle attività nel browser locale, il catalogo condiviso delle attività, l'implementazione API dei filtri e della paginazione, i controlli dei permessi e i test delle attività in apps/web/src/pages/activity.tsx, packages/shared/src/activity/catalog.ts, apps/api/src/pages/api/activity.ts, apps/api/src/lib/paging.ts e apps/api/src/pages/api/activity.*.unit.test.ts. Non è stata eseguita una verifica in produzione.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-filter-action",
    "hc-activity-filter-member"
  ],
  "keywords": [
    "filtrare il registro di controllo per categoria",
    "categorie del registro dello spazio di lavoro",
    "eventi attività file",
    "categoria attività dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "e629197f0c8c67d3282318e85aa4cb05eb6fbc636d5d1aab93bede62c3232a13"
}
---
Usa **Categoria** quando conosci la parte dello spazio di lavoro interessata ma non il nome esatto dell'evento. L'app nel browser può mostrare più categorie insieme e combinare la scelta con **Membro** o **Azione**.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp" alt="Schema in quattro fasi per restringere il registro attività dosya per categoria, verificare il totale filtrato e tornare alla prima pagina dei risultati." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Il percorso per categoria, dall'apertura di All categories alla verifica dell'elenco aggiornato degli eventi e del numero di pagina. <a href="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa comprendono le categorie

Il menu **Categoria** contiene attualmente sei gruppi:

- **File** comprende caricamenti, download, versioni, eliminazione e recupero dei file, cambi di nome, spostamenti, copie, blocchi e modifiche alla visibilità.
- **Cartelle** raggruppa creazione, cambio di nome, spostamento ed eliminazione delle cartelle.
- **Condivisione** include condivisioni di file o cartelle, link revocati e creazione, caricamento o revoca di richieste di file.
- **Membri** contiene inviti, adesioni, rimozioni, uscite, inviti revocati, trasferimenti di proprietà, modifiche ai ruoli e all'accesso alle cartelle.
- **Spazio di lavoro** corrisponde alla creazione o agli aggiornamenti dello spazio di lavoro, alle modifiche delle impostazioni e all'aggiornamento o eliminazione dei ruoli.
- **Commenti** limita il registro ai commenti aggiunti ed eliminati.

Questi gruppi coprono gli ID azione elencati nel catalogo attività dosya. Un evento con un ID azione più recente non ancora assegnato a un gruppo può apparire nel registro senza filtri, ma non nei risultati di una selezione per categoria.

Per la pagina serve **Visualizza il registro attività**. Un membro limitato a una cartella non può aprire il registro dell'intero spazio di lavoro, anche se il suo ruolo concede altrimenti quel permesso. La pagina non controlla il livello di abbonamento: l'accesso dipende dall'ambito di appartenenza e dai permessi del ruolo. Il filtro per categoria legge solo i record e non può modificare, annullare o eliminare elementi dello spazio.

## Passaggi

1. Nell'app browser, scegli lo spazio di lavoro attivo che vuoi esaminare.
2. Da **Panoramica**, trova il riquadro **Attività** e scegli **Tutti**. In alternativa usa il campo di ricerca in alto, digita `Activity` e apri il risultato **Attività**.
3. Verifica che il titolo sia **Registro attività** e annota il totale sottostante.
4. Apri **Categoria**, il cui valore senza filtri è **Tutte le categorie**.
5. Spunta una o più categorie. Ogni selezione richiede subito nuovi risultati; non c'è un pulsante Applica separato.
6. Rileggi il conteggio. dosya aggiunge **(filtered)** e riporta la paginazione a **Page 1** ogni volta che cambi la selezione delle categorie.
7. Se necessario, aggiungi vincoli **Membro** o **Azione**. Più categorie corrispondono a una qualsiasi di quelle selezionate, mentre ogni altro menu di filtro deve corrispondere a sua volta. Per esempio, **File** più il membro Ada indica gli eventi della categoria file attribuiti ad Ada.

Quando cambi le categorie, la selezione corrente di **Azione** viene cancellata perché l'elenco delle azioni disponibili viene ricostruito in base ai gruppi scelti. Scegli prima le categorie se vuoi usare entrambi i menu.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Registro Activity nel browser dosya con menu Category, Member e Action sopra gli eventi dello spazio di lavoro ordinati dal più recente e i comandi di pagina." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il registro nel browser mostra All categories accanto agli altri filtri e il totale corrispondente sopra pagine di 30 righe. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L'intestazione riporta il numero di eventi che corrispondono alla combinazione completa di filtri, seguito da **(filtered)**. Le righe rimangono ordinate dalla più recente alla meno recente. Se ci sono più di 30 righe, i risultati mostrano **Page 1 of N** con i comandi avanti e indietro.

## Se il risultato sembra errato

**Una categoria non produce risultati.** La pagina mostra **Nessuna attività trovata** e **Prova a modificare i filtri**. Rimuovi un filtro Member o Action, oppure scegli **Cancella filtri** per riportare tutti e tre i menu allo stato `All`.

**L'azione cercata non compare dopo aver scelto una categoria.** Apri Category e aggiungi il gruppo a cui appartiene l'azione, oppure deseleziona tutte le categorie per visualizzare in **Azione** tutti i tipi del catalogo.

**Attività non è disponibile.** Un controllo dei permessi completato mostra **Non hai accesso a questa pagina.** Chiedi a un proprietario o amministratore di concedere **Visualizza il registro attività**. L'accesso confinato a una cartella non può essere ampliato da questa schermata.

**La richiesta restituisce un errore.** Il riquadro di errore indica **Impossibile caricare il registro delle attività** e include **Riprova**. Controlla la connessione e riprova; se la ricerca va a buon fine ma non trova risultati, compare **Nessuna attività trovata**.

## Guide correlate

- [Leggere i campi degli eventi e i limiti di privacy](/workspaces/activity)
- [Capire i permessi dei ruoli](/workspaces/roles)
- [Restringere il registro ad azioni precise](/workspaces/activity-filter-action)
- [Esaminare gli eventi dei membri scelti](/workspaces/activity-filter-member)
