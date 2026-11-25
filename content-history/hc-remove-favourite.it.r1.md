---
{
  "articleId": "hc-remove-favourite",
  "locale": "it",
  "revision": 1,
  "title": "Rimuovere un elemento dai preferiti",
  "summary": "Rimuovi dai preferiti un collegamento personale a un file senza spostare o eliminare l’originale, poi verifica barra laterale e stato del file.",
  "category": "files",
  "articleSlug": "remove-favourite",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Fonti verificate localmente il 2026-10-14 in apps/web/src/components/files-sidebar.tsx, apps/web/src/pages/files.tsx, apps/web/src/components/file-viewer.tsx, apps/mobile/src/player/useFavourite.ts, apps/mobile/src/files/mutations.ts e apps/api/src/pages/api/favourites.ts. La rimozione in produzione non è stata eseguita intenzionalmente.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "rimuovere preferito",
    "preferiti e gruppi",
    "guida dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "4675f4ad802a4bd037822ab603b0dfca129e93ac86525afa4522818c100a415d"
}
---
Rimuovere un preferito elimina solo la riga del tuo collegamento. Non sposta il file originale nel cestino, non rimuove versioni, non revoca condivisioni e non modifica l’elenco di un altro membro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" alt="Percorso di rimozione del preferito tramite X laterale o stella piena del file, fino al file originale invariato in File." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Rimuovi il riferimento personale, poi torna alla cartella originale per verificare che il file archiviato resti presente. <a class="workflow-map-full" href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Annota cartella originale e nome del file per distinguere la rimozione del collegamento dall’eliminazione del contenuto.
- Nel browser mantieni espansa la sezione **Preferiti**. La X appare passando sulla riga e mostra il suggerimento **Rimuovi dai preferiti**.
- Il menu delle azioni può invece indicare **Rimuovi dai preferiti**, mentre le stelle nella griglia e nel visualizzatore usano **Rimuovi dai preferiti**. Tutti e tre rimuovono la stessa riga personale.

## Passaggi

1. Scegli un controllo di rimozione:
   - Passa sul preferito nella barra laterale del browser e scegli la X.
   - Apri il menu del file e scegli **Rimuovi dai preferiti**.
   - Scegli la stella piena **Rimuovi dai preferiti** nella griglia o nel visualizzatore.
   - Nel lettore audio mobile tocca **Rimuovi dai preferiti**.
2. Attendi il completamento della richiesta. I controlli del browser si aggiornano solo in caso di successo; il lettore mobile rimuove subito il preferito dalla cache e lo ripristina se la richiesta fallisce. I messaggi di errore variano in base al controllo del browser, quindi annota se hai usato X o stella/menu.
3. Aggiorna o riapri Preferiti e verifica che il collegamento non compaia più.
4. Raggiungi la cartella annotata e apri il file. Controlla che nome, dimensione, versione attuale e commenti siano ancora presenti.

L’indirizzo del servizio di eliminazione è idempotente per il tuo collegamento. Rimuovere un preferito già assente restituisce comunque successo e non genera un evento di rimozione fuorviante. Non può rimuovere un preferito di un altro account perché il server associa sempre l’eliminazione all’utente connesso.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Elenco Preferiti e area di organizzazione File per confrontare un collegamento rimosso con il file originale conservato." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Il collegamento scompare dall’elenco personale di navigazione mentre il file originale resta disponibile nel percorso normale. <a href="/screenshots/organize-create-group-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L’elenco Preferiti non contiene più quel file, che resta archiviato nella cartella originale. Utilizzo dello spazio di archiviazione e permessi dello spazio di lavoro non cambiano.

Non c’è alcun effetto distruttivo da annullare. Per ripristinare il collegamento apri il file originale e usa di nuovo **Aggiungi ai preferiti**.

## Risoluzione dei problemi

**La X laterale non è visibile.** Passa il puntatore sulla riga del preferito oppure usa la stella piena sul file.

**La X laterale segnala “Impossibile rimuovere.”** Il dettaglio è **Impossibile rimuovere dai preferiti.** Il collegamento resta nella barra laterale; ripristina la rete e riprova con la X.

**Una stella nella griglia, nel menu o nel visualizzatore segnala “Si è verificato un errore”** Il dettaglio è **Impossibile aggiornare i preferiti.** La stella precedente resta selezionata. Riprova quando la connessione torna; **Elimina** è un’azione distinta sul contenuto.

**Il collegamento è scomparso prima della rimozione.** Una regola di occultamento o una cartella superiore con blocco completo non aperta può filtrarlo dai preferiti. Trova il file tramite un percorso consentito o recupera l’accesso prima di cambiare il riferimento salvato.

## Guide correlate

- [Organizzare i file](/files/organize-files)
- [Cercare file](/files/search-files)
