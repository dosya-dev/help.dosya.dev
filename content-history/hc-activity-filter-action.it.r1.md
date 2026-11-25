---
{
  "articleId": "hc-activity-filter-action",
  "locale": "it",
  "revision": 1,
  "title": "Filtrare le attività per azione",
  "summary": "Scegli tipi di evento specifici dello spazio di lavoro, combinali con altri filtri e verifica che restino solo le azioni corrispondenti e che la paginazione riparta.",
  "category": "workspaces",
  "articleSlug": "activity-filter-action",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Il 2026-10-14 sono stati verificati i componenti locali dei filtri nel browser, il vocabolario generato delle azioni, la costruzione delle query API, le regole di paginazione e i test di permessi e risposte in apps/web/src/pages/activity.tsx, apps/web/src/lib/activity-catalog.generated.ts, apps/api/src/pages/api/activity.ts, apps/api/src/lib/paging.ts e apps/web/src/pages/activity.test.tsx. Non è stata eseguita una verifica in produzione.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-filter-category",
    "hc-activity-open-log"
  ],
  "keywords": [
    "filtrare registro di controllo per azione",
    "tipo evento spazio di lavoro",
    "evento registro download file",
    "cronologia azioni dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "9d1d9046b4c147289045597e2fb8fa7bbb60cde105dd993b2cc46e7b70e6cf68"
}
---
Usa **Azione** per isolare operazioni specifiche, come un download, un'eliminazione definitiva, un invito revocato o una modifica alle impostazioni dello spazio di lavoro. Il filtro è di sola lettura e non può annullare l'operazione registrata in una riga.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp" alt="Procedura dosya in quattro fasi per scegliere tipi di azione precisi, tornare alla prima pagina e verificare che ogni evento rimasto corrisponda alla selezione." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La sequenza del filtro per azione mostra come un tipo di evento preciso restringe il registro senza modificarne i record. <a href="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Etichette di azione disponibili

Con **Categoria** impostata su **Tutte le categorie**, nel browser puoi filtrare le seguenti azioni:

- File: **File caricati**, **Versione caricata**, **File scaricato**, **File eliminato**, **Eliminato definitivamente**, **File ripristinato**, **File rinominato**, **File spostato**, **File copiato**, **File bloccato** e **File nascosto**.
- Cartelle: **Cartella creata**, **Cartella rinominata**, **Cartella spostata** e **Cartella eliminata**.
- Condivisioni: **File condivisi (link)**, **File condivisi (email)**, **Cartella condivisa**, **Collegamento revocato**, **Richiesta di file creata**, **Richiesta di caricamento** (caricamento tramite richiesta) e **Richiesta revocata**.
- Membri: **Membro invitato**, **Membro aggiunto** (membro che ha aderito), **Membro rimosso**, **Membro uscito**, **Invito revocato**, **Proprietà trasferita**, **Ruolo membro modificato** e **Accesso cartella modificato**.
- Spazio di lavoro: **Spazio di lavoro creato**, **Spazio di lavoro aggiornato**, **Impostazioni modificate**, **Ruolo aggiornato** e **Ruolo eliminato**.
- Commenti: **Commento aggiunto** e **Commento eliminato**.

Il registro attività può mostrare nelle righe altri codici evento leggibili che non compaiono in questo elenco di filtri. Per esempio, il catalogo condiviso di etichette include eventi di sincronizzazione, gruppi, profilo, piano, coupon e preferiti. Quelle righe restano visibili con **Tutte le azioni**, ma il menu non può filtrarle finché i relativi codici non diventano opzioni.

La pagina web richiede **Visualizza il registro attività** e non è accessibile ai membri confinati a una sola cartella. Il filtro per azione non richiede un piano a pagamento separato. Attualmente l'app desktop mostra il registro in pagine di 50 righe senza i menu Category, Member o Action: segui quindi questa procedura nel browser.

## Passaggi

1. Imposta lo spazio di lavoro desiderato, apri il campo di ricerca in alto e inserisci `Activity`.
2. Scegli la pagina **Attività** nei risultati e verifica che compaia **Registro attività**.
3. Se il menu delle azioni è insolitamente breve, controlla prima **Categoria**. Le categorie scelte limitano i nomi delle azioni disponibili.
4. Apri **Azione**. L'etichetta iniziale è **Tutte le azioni**.
5. In **Azione**, spunta ogni operazione da includere. Il menu rimane aperto per permetterti di fare più scelte in una volta.
6. Chiudi il menu e controlla il totale contrassegnato da **(filtered)**. Una modifica ad Action ricarica subito il registro e riporta a **Page 1**.
7. Puoi aggiungere **Categoria** o **Membro** come ulteriori filtri. Le azioni scelte sono alternative tra loro; gli altri menu aggiungono condizioni da soddisfare contemporaneamente.

Se modifichi **Categoria** dopo il passaggio 5, dosya rimuove le selezioni Action. Così un'azione nascosta dalle nuove categorie non continua a limitare i risultati senza che tu possa vederla.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Registro Activity nel browser con il menu Action accanto a Category e Member sopra le righe del registro dello spazio, ordinate dalla più recente." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il controllo per azione precisa usa caselle di spunta, mostra l'etichetta o il numero selezionato e aggiorna automaticamente la pagina di 30 elementi. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Ogni riga mostrata ha uno dei tipi di azione selezionati e soddisfa anche eventuali condizioni Category o Member attive. Se selezioni una sola azione, la sua etichetta sostituisce **Tutte le azioni**; se ne selezioni più di una, compare il numero di azioni selezionate. Oltre 30 risultati vengono suddivisi in pagine numerate e il conteggio copre tutte le pagine, non solo le righe visibili.

## Risolvere problemi di selezione

**Compaiono solo alcune etichette di azione.** Rimuovi le spunte sotto **Categoria**, poi riapri Action. Senza categorie selezionate, il menu mostra di nuovo tutti i tipi di azione attualmente presenti nel catalogo.

**Un evento noto non compare.** Scegli **Cancella filtri**, verifica che l'evento sia nel registro completo ordinato dal più recente, poi scegli la sua etichetta di azione esatta. Operazioni simili hanno valori distinti, come **File eliminato** e **Eliminato definitivamente**.

**La pagina indica No activity found.** Nessun evento soddisfa tutte le condizioni selezionate nei menu. Rimuovi qualche filtro Member o Category prima di concludere che il record manchi dal registro.

**La schermata mostra Could not load the activity log.** Usa **Riprova**. Se il dettaglio indica **You don't have permission to view the activity log**, un proprietario o amministratore deve cambiare il ruolo; riprovare non concede l'accesso.

## Guide correlate

- [Interpretare le voci del registro dello spazio di lavoro](/workspaces/activity)
- [Esaminare ruoli personalizzati e predefiniti](/workspaces/roles)
- [Raggruppare gli eventi per categoria di prodotto](/workspaces/activity-filter-category)
- [Aprire e sfogliare le attività](/workspaces/activity-open-log)
