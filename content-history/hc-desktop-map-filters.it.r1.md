---
{
  "articleId": "hc-desktop-map-filters",
  "locale": "it",
  "revision": 1,
  "title": "Filtrare la mappa delle foto su desktop",
  "summary": "Filtra la mappa desktop per una cartella e le sue sottocartelle o per un intervallo inclusivo di date locali, osserva gli aggiornamenti immediati e azzera i criteri con Pulisci.",
  "category": "desktop",
  "articleSlug": "desktop-map-filters",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/desktop/src/renderer/components/map/MapFilterPanel.tsx, apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-pins.ts e apps/desktop/tests/e2e/map.spec.ts. Verificati comandi Everywhere e cartella, ambito ricorsivo, estremi inclusivi dei giorni locali, uso della data di acquisizione con ripiego sulla data di caricamento, interrogazioni immediate, comportamento di Clear e indipendenza delle posizioni approssimative. Il comportamento in produzione non è stato riprovato.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "filtri mappa desktop",
    "mappa duplicati e contenuti multimediali desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "4258fc5e2ec132db0ce48be460a97e5ecd66f37eaa8f63e78ed43d4a052834da"
}
---
La mappa desktop supporta un filtro per cartella e un intervallo di date **Da**/**A**. Non esistono un filtro per tipo di file né un pulsante Applica; ogni modifica richiede e inquadra subito gli indicatori corrispondenti.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" alt="Filtri Map desktop per Everywhere o una cartella consentita con sottocartelle e date inclusive From e To." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>**Pulisci** rimuove cartella e date scelte, mentre un ruolo limitato a una cartella resta nel sottoalbero assegnato. <a class="workflow-map-full" href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Apri **Mappa** nello spazio di lavoro desiderato. Il selettore elenca le cartelle restituite per l’area accessibile. **Ovunque** rimuove l’eventuale scelta di una cartella più specifica; per un membro limitato a una cartella, l’API mantiene la richiesta ancorata alla cartella assegnata e ai suoi discendenti. I filtri cambiano solo la ricerca corrente sulla mappa.

## Procedura

1. Apri il selettore delle cartelle e scegli una cartella. Le sottocartelle sono incluse ricorsivamente, quindi restano idonei gli elementi localizzati al loro interno.
2. Imposta **Da** per includere le voci dalle 00:00:00 di quel giorno del calendario locale.
3. Imposta **A** per includere le voci fino alle 23:59:59 del giorno locale scelto. Viene usata la data e ora di scatto della foto, se disponibile; altrimenti si usa quella del caricamento.
4. Osserva gli indicatori aggiornarsi dopo ogni modifica. Usa **Mostra posizioni approssimative** separatamente se vuoi includere gli indicatori basati sull’IP di caricamento.
5. Scegli **Pulisci** per rimuovere cartella scelta ed entrambe le date. Il pulsante compare solo se almeno uno dei tre controlli è attivo. Un membro limitato a una cartella torna al sottoalbero assegnato senza ottenere una vista dell’intero spazio di lavoro.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Contesto dello spazio desktop dosya usato per scegliere la cartella e le sottocartelle da cercare nella mappa." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Lo spazio di lavoro attivo determina sia le cartelle disponibili sia i risultati di posizione filtrati. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il filtro non riscrive metadati salvati. I confini dei giorni locali fanno sì che la stessa data possa rappresentare timestamp Unix diversi in fusi orari di sistema diversi.

## Risultato previsto

Restano solo gli indicatori della cartella selezionata e delle sue sottocartelle che rientrano nell’intervallo inclusivo di date. La cancellazione ripristina la ricerca più ampia consentita dal ruolo mantenendo l’impostazione corrente delle posizioni approssimative; l’accesso limitato resta ancorato.

## Risoluzione dei problemi

Se una foto appare fuori dalla data prevista, verifica se ha una data e ora di scatto; gli elementi senza data di scatto usano l’ora di caricamento. Controlla anche il fuso orario corrente del computer prima di confrontare gli estremi dei giorni.

Se scegliendo una cartella superiore manca un elemento annidato, cancella le date e verifica che l’elemento abbia una posizione GPS o approssimativa utilizzabile. **Nessun segnaposto** può anche significare che tutti gli indicatori rimanenti sono approssimativi e l’interruttore è spento.

## Guide correlate

- [Esplorare la mappa](/files/file-map)
- [Esaminare i duplicati](/files/review-duplicates)
