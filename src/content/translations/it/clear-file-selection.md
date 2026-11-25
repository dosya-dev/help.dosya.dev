---
{
  "articleId": "hc-clear-file-selection",
  "locale": "it",
  "revision": 1,
  "title": "Annullare una selezione multipla di file",
  "summary": "Deseleziona tutti i file e le cartelle dalla barra delle azioni collettive in File. Scopri quando la selezione si azzera da sola ed evita di usare elementi rimasti selezionati per errore.",
  "category": "files",
  "articleSlug": "clear-file-selection",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti esaminate localmente il 2026-10-14 rispetto a apps/web/src/pages/files.tsx, apps/web/src/hooks/use-files-listing.ts, apps/web/src/lib/files-request.ts e apps/web/src/lib/library-request.ts. La procedura di selezione non è stata provata nella pagina File di produzione.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "annullare selezione file",
    "azioni collettive sui file",
    "assistenza dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "2096885fd11a1cba87f47c0703f116210778ac6ad14a475b1497f28ac8c4f9cc"
}
---
La pagina File nel browser conserva in memoria sul client gli ID dei file e delle cartelle selezionati. **Pulisci** svuota entrambi gli insiemi senza chiamare l’API: nessun oggetto archiviato o processo sul server cambia.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" alt="Barra delle azioni collettive di Files con conteggio degli elementi selezionati e pulsante Clear per deselezionare file e cartelle." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa il comando Clear nella barra delle azioni collettive, poi verifica che il conteggio e tutte le evidenziazioni della selezione siano scomparsi. <a class="workflow-map-full" href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Usa la pagina File nel browser: la barra delle azioni collettive descritta è un controllo web.
- Controlla il conteggio, ad esempio **3 selected**, prima di annullare la selezione, così puoi verificare che sia completamente azzerata.
- Se è già aperta una finestra di conferma per l’eliminazione o un’altra operazione, annullala prima. Annullare la selezione non revoca una richiesta già avviata.

## Procedura

1. Individua le righe o i riquadri evidenziati. Cartelle e file contribuiscono allo stesso conteggio degli elementi selezionati.
2. Nella barra delle azioni collettive scegli **Pulisci** accanto a **Seleziona tutto**.
3. Attendi che la barra si chiuda: l’animazione dura 140 ms, mentre con il movimento ridotto la chiusura è immediata.
4. Verifica che il conteggio scompaia e che ogni casella, contorno o riga evidenziata torni allo stato normale.
5. Inizia la selezione successiva da zero.

La selezione si annulla automaticamente quando cambi spazio di lavoro, cartella, filtro, gruppo, testo di ricerca, ordinamento, pagina dell’elenco normale, tipo di libreria o ordinamento della libreria. Un aggiornamento in background non cancella una selezione in corso solo perché le righe sono cambiate.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Panoramica di Files per verificare che nessun file o cartella sia ancora selezionato dopo l’annullamento della selezione." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Quando la selezione è vuota, la vista File rimane invariata e la barra delle azioni collettive non è utilizzabile. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il conteggio della selezione diventa zero, la barra delle azioni collettive è chiusa e inattiva e nessun endpoint delle azioni collettive riceve richieste. File, cartelle, preferiti, gruppi, versioni e totali di archiviazione restano invariati.

Non c’è un’azione da annullare: si tratta solo di un ripristino locale dell’interfaccia. Se l’hai fatto per errore, seleziona di nuovo gli elementi necessari.

## Risoluzione dei problemi

**Pulisci non è visibile.** La barra appare solo dopo aver selezionato almeno un elemento con una casella o con un clic e un tasto modificatore. Se nessun elemento è evidenziato, non c’è nulla da deselezionare.

**Il vecchio conteggio lampeggia mentre la barra si chiude.** Il componente conserva l’ultimo conteggio durante la chiusura di 140 ms, per evitare che mostri brevemente zero. Quando la selezione è vuota, non è più possibile fare clic.

**Un’azione collettiva è proseguita.** **Pulisci** non annulla uno spostamento, un’eliminazione, un ripristino o un’archiviazione già inviati. Leggi la notifica del risultato e aggiorna la cartella interessata.

## Guide correlate

- [Organizzare file](/files/organize-files)
- [Spostare e rinominare file](/files/move-and-rename)
