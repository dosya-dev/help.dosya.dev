---
{
  "articleId": "hc-select-multiple-files",
  "locale": "it",
  "revision": 1,
  "title": "Selezionare più file in sicurezza",
  "summary": "Scegli file e cartelle per un’azione in blocco, comprendi i limiti di pagina e blocco e controlla il conteggio prima di spostare, condividere, scaricare o eliminare.",
  "category": "files",
  "articleSlug": "select-multiple-files",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto all’implementazione locale il 2026-10-14 in apps/web/src/pages/files.tsx, apps/web/src/hooks/use-files-listing.ts, apps/web/src/lib/files-request.ts, apps/web/src/lib/library-request.ts, apps/web/src/lib/bulk-run.ts, apps/api/src/pages/api/files/index.ts e apps/api/src/pages/api/files/batch-delete.ts. Nessuna azione in blocco è stata eseguita in produzione.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "selezionare più file",
    "azioni sui file in blocco",
    "guida dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "4022a95e95ff7c79dfda6c46bbf874e0003f6e863c3f23d9bb404e9f603ea44c"
}
---
La selezione multipla nella pagina File del browser può includere file e cartelle. L’indicatore conta entrambi, mentre ogni azione in blocco applica le proprie regole di permesso e combinazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" alt="Procedura di selezione in Files nel browser con caselle, riquadri evidenziati, conteggio selezionato e azioni in blocco soggette a permessi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Crea la selezione dagli elementi visibili, confronta ogni evidenziazione con l’indicatore e solo dopo scegli un’operazione in blocco. <a class="workflow-map-full" href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Apri la pagina File sul web nello spazio di lavoro, nella cartella, nel filtro o nel gruppo personale corretti.
- Usa elementi sacrificabili per imparare a eliminare. L’eliminazione di una cartella include tutto ciò che contiene; una foto fissa Live Photo selezionata può includere il video associato.
- Un file con blocco completo non può essere selezionato finché non lo sblocchi. **Seleziona tutto** salta i file bloccati senza token di sblocco ma include comunque le cartelle visibili.

## Passaggi

1. Passa il puntatore su una riga o un riquadro della griglia e scegli la relativa casella. Anche Ctrl-clic su Windows/Linux o Command-clic su macOS seleziona o deseleziona l’elemento invece di aprirlo.
2. Continua finché l’indicatore **N selezionati** corrisponde ai file e alle cartelle evidenziati.
3. Per sostituire la selezione con tutti gli elementi del risultato attuale, scegli **Seleziona tutto**:
   - Un normale elenco di cartella o gruppo seleziona tutte le cartelle visibili più la pagina attuale dei file, che contiene fino a 100 file per impostazione predefinita.
   - Immagini, Video o Documenti selezionano gli elementi della raccolta già caricati in richieste da 60, non i risultati futuri ancora invisibili.
4. Rimuovi un elemento indesiderato scegliendo di nuovo la sua casella. Usa **Pulisci** per cancellare l’intera selezione di file e cartelle.
5. Controlla l’azione disponibile:
   - **Scarica ZIP** richiede il permesso di download.
   - **Condividi** richiede il permesso dei link di condivisione e accetta una cartella oppure uno o più file; è disattivato per selezioni miste e più cartelle.
   - **Sposta** compare quando il ruolo può caricare file o rinominare cartelle.
   - **Elimina** segue il permesso del ruolo di eliminare i propri file o quelli di chiunque e apre una conferma.
6. Procedi solo dopo aver verificato conteggio, tipi di elemento e destinazione o conferma dell’azione distruttiva.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Panoramica Files con il limite della pagina visibile usato da Select all negli elenchi ordinari di cartelle e gruppi." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Paginazione e caricamento progressivo della raccolta determinano quali righe può raggiungere l’operazione Select all mostrata. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Ogni elemento desiderato è evidenziato una sola volta e l’indicatore corrisponde al numero di ID dei file più quelli delle cartelle selezionati. I dati nel cloud cambiano solo dopo l’invio di un’azione in blocco.

La selezione appartiene alla vista. Passare a un’altra pagina, cartella, spazio di lavoro, filtro, gruppo, ricerca o ordinamento della raccolta la cancella, evitando che ID nascosti passino al nuovo risultato.

## Risoluzione dei problemi

**Un file bloccato non è stato selezionato.** Aprilo e sbloccalo prima, poi torna alla selezione. Il comando ignora volutamente un file con blocco completo non aperto.

**La selezione totale non ha incluso l’intero spazio di lavoro.** Copre la pagina dell’elenco attuale o le righe della raccolta già caricate. Vai alla pagina successiva o carica altri risultati ed elabora un gruppo separato dopo averlo verificato.

**Una notifica di eliminazione indica più elementi di quelli presenti in Eliminati.** Il web considera eliminati tutti gli ID inviati in un gruppo di 20 se la richiesta HTTP riesce e non usa i conteggi effettivi `deleted` e `folders_deleted` dell’endpoint. L’API può omettere senza avviso righe di file nascoste, mancanti, già eliminate o altrui quando è consentita solo l’eliminazione dei propri. Può anche saltare una cartella selezionata per proprietà, blocco diretto o superiore, autorizzazione sul sottoalbero, stato nascosto o errore interno di spostamento nel cestino. Aggiorna sia l’origine sia **Eliminati**, poi verifica gli ID rimasti prima di riprovare.

**Una selezione con proprietari diversi è stata completata solo in parte.** Con `delete_own_files`, i file caricati da altri sono omessi e una cartella viene saltata se un elemento al suo interno richiede `delete_any_file`. Un file visibile selezionato con blocco proprio o di una cartella superiore rifiuta invece l’intero gruppo HTTP. Dividi le righe rimaste per proprietario o stato del blocco e invia solo la selezione corretta.

**Un’altra azione in blocco segnala errori.** Spostamento e ripristino conteggiano successi ed errori per elemento. Aggiorna la cartella, confronta la notifica con le righe effettive e riprova solo per gli oggetti rimasti all’origine.

## Guide correlate

- [Organizzare i file](/files/organize-files)
- [Spostare e rinominare file](/files/move-and-rename)
