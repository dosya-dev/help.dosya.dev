---
{
  "articleId": "hc-activity-filter-member",
  "locale": "it",
  "revision": 1,
  "title": "Filtrare le attività per membro dello spazio di lavoro",
  "summary": "Scegli i membri attuali dello spazio di lavoro, combina la selezione con altri filtri e verifica che il registro mostri solo eventi attribuiti a loro.",
  "category": "workspaces",
  "articleSlug": "activity-filter-member",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Il 2026-10-14 sono stati verificati nel browser locale i controlli delle attività, i controlli API sul filtro dei membri e sull'elenco, la limitazione dei dati per la privacy, il codice di paginazione e i test mirati in apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts, apps/api/src/pages/api/activity.roster-gate.unit.test.ts, apps/api/src/pages/api/activity.gate.unit.test.ts e apps/api/src/pages/api/activity.confined.unit.test.ts. Non è stata eseguita una verifica in produzione.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-open-log",
    "hc-activity-filter-action"
  ],
  "keywords": [
    "filtrare registro di controllo per membro",
    "attività membri spazio di lavoro",
    "filtro autore evento registro",
    "chi ha modificato file spazio di lavoro"
  ],
  "sourceRevision": 5,
  "sourceHash": "3bdec43e24838c2aa6dc9c60756be41cac1b4776f13f9b46aee1970028a6ffbb"
}
---
Il filtro **Membro** restringe il registro di controllo in base all'autore registrato. Usalo per esaminare le operazioni di una persona nello spazio di lavoro o confrontare un gruppo definito di membri attuali senza modificare ruoli, file o sessioni.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp" alt="Schema in quattro fasi per scegliere i membri dello spazio in Activity di dosya, verificare il totale filtrato e l'attribuzione delle righe." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Il percorso dal filtro dei membri attuali alla prima pagina con i soli record corrispondenti agli autori scelti. <a href="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Permessi e disponibilità dei membri

Per aprire la pagina del registro serve **Visualizza il registro attività**. Per vedere le opzioni nel menu Member serve anche **Visualizza i membri del team**, perché il menu contiene l'elenco dei membri dello spazio di lavoro, con nomi e indirizzi email. Un ruolo con il primo permesso ma non il secondo può leggere le righe consentite, mentre il menu Member si apre con **Nessuna opzione**.

Né il selettore dei membri né il registro dipendono dal livello di abbonamento. La disponibilità della procedura dipende dai due permessi e dall'assenza di una limitazione a una cartella.

Le opzioni sono i membri attuali, ordinati per nome. dosya mostra il nome del membro oppure l'email se il nome è vuoto. Chi è uscito o è stato rimosso può avere ancora eventi storici, ma non compare più nell'elenco selezionabile; cerca quelle righe usando data e ora, categoria e azione.

Una richiesta accetta al massimo 50 ID di membri selezionati. Se in uno spazio grande devi esaminare più di 50 autori, dividi la verifica in gruppi più piccoli affinché tutti gli ID desiderati arrivino al server.

## Passaggi

1. Scegli lo spazio di lavoro pertinente nell'app browser.
2. Apri **Registro attività** scegliendo **Tutto** nel riquadro Activity della panoramica, oppure cerca `Activity` nella barra in alto e apri la pagina nei risultati.
3. Scegli **Membro**. Se non hai selezionato nessuno, il selettore indica **Tutti i membri**.
4. Spunta la persona o le persone di cui cerchi le azioni. Il menu resta disponibile per più selezioni e il selettore mostra un nome o `N selected`.
5. Attendi l'aggiornamento: aggiungere o rimuovere un membro riporta il registro a **Page 1** senza dover scegliere Applica.
6. Sotto **Registro attività**, verifica che ogni riga visibile riporti uno degli autori scelti. Se Category o Action sono attivi, controlla che la riga soddisfi anche quelle condizioni.
7. Leggi il totale aggiornato sotto **Registro attività**. L'indicatore **(filtered)** significa che almeno uno dei tre menu limita i risultati.

In Member, basta che l'evento sia attribuito a una delle persone spuntate. I filtri dei diversi menu, invece, si combinano: due membri più **Condivisione** mostrano eventi della categoria condivisioni attribuiti a uno dei due autori scelti. Ogni pagina del browser contiene fino a 30 righe corrispondenti.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Registro Activity dello spazio nel browser dosya con selettore Member tra Category e Action e nomi degli autori nelle righe degli eventi." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il menu Member usa le identità dell'elenco attuale, mentre le righe risultanti restano ordinate dalla più recente e mostrano dettagli in base all'accesso. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il conteggio include tutti gli eventi del registro attribuiti a uno dei membri attuali scelti che soddisfano anche i filtri Category e Action attivi. I risultati visibili partono dalla pagina 1 e le righe restano ordinate dalla più recente alla meno recente.

Filtrare per persona non amplia le informazioni che puoi ottenere su di lei. Proprietari e amministratori possono vedere i campi di analisi disponibili. Gli altri ruoli con accesso al registro ricevono gli eventi di un altro membro senza IP di origine, dispositivo, posizione, sessione e identificativo della richiesta; vengono omessi anche i nomi di file o cartelle inaccessibili.

## Se mancano membri o eventi

**Member si apre con No options.** Verifica che il ruolo abbia **Visualizza i membri del team** oltre a **Visualizza il registro attività**. Questo stato può essere normale anche se le righe si caricano normalmente.

**Un ex membro non compare.** Il selettore mostra i membri attuali dello spazio di lavoro. Azzera Member, restringi con Action o Category e individua l'autore storico nelle righe restituite.

**L'elenco mostra No activity found.** Scegli **Cancella filtri**, seleziona un gruppo più piccolo di autori e aggiungi le altre condizioni una alla volta. Il messaggio indica che la ricerca è riuscita ma non ha restituito risultati.

**Compare Could not load the activity log.** Dopo aver verificato la connessione, scegli **Riprova**. Un account limitato a una cartella riceve **Not a member** da questo punto di accesso API per l'intero spazio e deve appartenere allo spazio senza limitazioni per usare la pagina.

## Guide correlate

- [Capire i metadati visibili del registro](/workspaces/activity)
- [Configurare l'accesso dei ruoli nello spazio di lavoro](/workspaces/roles)
- [Aprire il registro completo dello spazio di lavoro](/workspaces/activity-open-log)
- [Limitare i risultati a operazioni precise](/workspaces/activity-filter-action)
