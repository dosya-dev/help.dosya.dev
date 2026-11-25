---
{
  "articleId": "hc-remove-from-group",
  "locale": "it",
  "revision": 1,
  "title": "Rimuovere un file da un gruppo",
  "summary": "Rimuovi un file aggiunto a un gruppo personale in dosya Desktop, poi verifica che il file originale resti nella sua cartella e scompaia solo il collegamento.",
  "category": "files",
  "articleSlug": "remove-from-group",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto al codice sorgente locale il 2026-10-14 in apps/desktop/src/renderer/pages/GroupsPage.tsx, apps/desktop/src/renderer/lib/groups-api.ts, apps/mobile/app/groups.tsx, apps/web/src/components/files-sidebar.tsx, apps/api/src/pages/api/groups/[id]/files/[fileId].ts e relativo test unitario. I dati dei gruppi in produzione non sono stati modificati.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "rimuovere dal gruppo",
    "preferiti e gruppi",
    "guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "91e2d2e8e87780892f506a709917f4fe3c600ef1bc5b90b2e0c9bda4f980fb8a"
}
---
Un gruppo conserva collegamenti personali a oggetti esistenti. Rimuovere il collegamento di un file lascia invariati file, cartella, versioni, commenti, condivisioni e spazio utilizzato.

Il comando verificato **Rimuovi dal gruppo** è disponibile nella pagina **Gruppi** di dosya Desktop. Le viste dei gruppi su browser e mobile non mostrano attualmente un pulsante per rimuovere elementi.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" alt="Scheda di gruppo dosya Desktop con riga di file aggiunto, X Remove from group e file conservato nella posizione normale." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Rimuovi il collegamento dalla scheda del gruppo, poi apri File per verificare che l'oggetto originale esista ancora. <a class="workflow-map-full" href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Apri dosya Desktop e scegli lo spazio di lavoro che contiene il gruppo personale.
- Scegli **Gruppi**, trova la scheda del gruppo e annota il numero di elementi.
- Annota la cartella normale e la dimensione del file aggiunto. Il gruppo può includere oggetti con lo stesso nome da cartelle diverse.
- Solo chi ha creato il gruppo può modificarne i collegamenti. Il gruppo di un altro utente viene volutamente segnalato come “Group not found”, anche a un amministratore dello spazio di lavoro.

## Passaggi

1. Espandi la scheda del gruppo desiderato se necessario e trova la riga del file tramite nome e dimensione mostrata.
2. Scegli il pulsante X su quella riga. Il suo suggerimento è **Rimuovi dal gruppo**.
3. L'app desktop invia subito la rimozione; non appare una finestra di conferma.
4. Attendi l'aggiornamento dell'elenco dei gruppi. Verifica che la riga scompaia e il numero sulla scheda diminuisca di uno.
5. Apri **File**, raggiungi la cartella annotata e apri il file originale.

Il server restituisce una conferma anche se il collegamento al file era già assente, quindi è sicuro riprovare. Registra un'attività di rimozione solo se trova effettivamente un collegamento salvato corrispondente. Un gruppo sconosciuto o di un altro utente produce “Group not found”; un rifiuto di rete o API compare nella notifica di errore desktop.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Contenuto di un gruppo personale che distingue la rimozione di un collegamento dall'eliminazione del gruppo o del file originale." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La X accanto a un elemento incide solo sulla sua presenza nel gruppo; il comando separato Delete group rimuove tutti i collegamenti ma lascia intatti i dati originali. <a href="/screenshots/organize-create-group-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il file scompare da quel gruppo personale e resta apribile nella cartella originale. Altri gruppi possono ancora rimandare a esso e le viste organizzative degli altri utenti non cambiano.

La rimozione non si annulla automaticamente, ma è reversibile: apri il menu delle azioni del file, scegli **Aggiungi al gruppo** e scegli di nuovo il gruppo originale.

## Risoluzione dei problemi

**Non c'è una X accanto all'elemento.** Verifica di usare la pagina Gruppi di dosya Desktop. La barra laterale del browser può espandere un gruppo, ma le righe degli elementi aprono solo i rispettivi oggetti.

**È stato rimosso il file sbagliato.** Nulla è stato eliminato. Trova l'originale in File e aggiungilo di nuovo al gruppo.

**La riga resta dopo un errore.** L'operazione non ha ricevuto conferma, quindi l'elenco non è stato aggiornato. Verifica che l'account attivo possieda il gruppo, ripristina la connessione e riprova.

## Guide correlate

- [Organizzare i file](/files/organize-files)
- [Cercare i file](/files/search-files)
