---
{
  "articleId": "hc-api-list-files-pagination",
  "locale": "it",
  "revision": 1,
  "title": "Scorri le pagine dei risultati file dell'API REST",
  "summary": "Scorri le pagine dei risultati dell’API REST dalla pagina 1 fino a total_pages, rispetta i limiti di 10–500 elementi per pagina ed evita elaborazioni duplicate durante le modifiche.",
  "category": "developers",
  "articleSlug": "api-list-files-pagination",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/api/src/pages/api/files/index.ts, apps/api/src/lib/paging.ts, apps/api/src/lib/listing/folder-listing-core.ts e src/pages/developer/api.astro. Stato produzione: dopo questa revisione non è ancora stato effettuato un campionamento della paginazione numerica sul servizio attivo.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "API paginazione elenco file",
    "flussi di lettura API REST",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "722da09bba46cefd9876ca24d82b2c08bd50888cf0bf0f086459b594e6eaffbc"
}
---
Gli elenchi di file usano pagine numeriche con offset. `GET /api/files` non restituisce token di continuazione, cursori o valori per la pagina successiva da salvare.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano come fissare una query, leggere i metadati numerici di paginazione, scorrere le pagine fino a total_pages e confrontare gli ID file unici al termine." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano come fissare una query, leggere i metadati numerici di paginazione, scorrere le pagine fino a total_pages e confrontare gli ID file unici al termine. <a class="workflow-map-full" href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Richiesta e risposta

Chiama `GET /api/files?workspace_id=wks_…&folder_id=fld_…&page=1&per_page=100`. Ometti `folder_id` per la radice dello spazio di lavoro. `page` vale 1 per impostazione predefinita; `per_page` vale 100 ed è ricondotto a 10 o 500 se fuori da questi limiti. Le pagine sono limitate a 10.000.000, le frazioni arrotondate per difetto e i valori malformati sostituiti da valori predefiniti.

La risposta contiene `folders`, `files` suddivisi in pagine, `breadcrumbs`, i valori risolti `workspace_id` e `folder_id`, `can_lock`, `can_hide`, `folder_view_only` e `pagination`.

## Passaggi

1. Mantieni invariati spazio di lavoro, cartella, filtro, ricerca e ordinamento durante la scansione e scegli un valore `per_page` tra 10 e 500.
2. Richiedi `page=1`, verifica che la risposta contenga `ok:true` e registra `pagination.page`, `per_page`, `total_files` e `total_pages`.
3. Elabora ogni elemento di `files` usando il suo `id` stabile; considera l'array `folders` come contesto delle cartelle, non come parte del conteggio della pagina di file.
4. Incrementa il numero di pagina e ripeti la stessa query finché la pagina restituita non coincide con `pagination.total_pages`.
5. Elimina i duplicati degli ID file ed evita caricamenti, spostamenti o eliminazioni contemporanei quando la scansione deve rappresentare un'esportazione stabile.
6. Confronta il numero di ID unici elaborati con l'insieme dei risultati visibili, conservando eventuali errori di pagina 403, 404, 429 o 503 per il recupero.

## Dettagli della paginazione

`pagination.total_files` conta i file, non le cartelle. `total_pages` è almeno 1 anche quando nessun file corrisponde. Poiché la paginazione usa limit e offset, le modifiche durante la scansione possono spostare righe tra le pagine; eliminare i duplicati in base all'ID evita elaborazioni doppie ma non può ricostruire un'istantanea storica.

L'endpoint supporta gli ETag nelle risposte. Una richiesta condizionale può restituire HTTP 304 se l'elenco serializzato è invariato.

Usa una chiave **Sola lettura** o **Accesso completo** con REST abilitato e un ruolo che possieda `access_files`. Solo caricamento viene rifiutato con `This credential's scope is 'upload' and cannot perform GET /api/files`. Le chiavi vincolate a cartelle non possono usare questa route REST.

## Risultato previsto

Il client visita le pagine da 1 a `total_pages`, elabora una sola volta ogni ID file visibile per la query scelta e non aspetta un campo di continuazione che l'API non restituisce.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per “Scorri le pagine dei risultati file dell'API REST”: pagina REST API dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Scorri le pagine dei risultati file dell'API REST”: pagina REST API dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Guide correlate

- [Elenca i file con l'API](/developers/api-list-files)
- [Gestisci gli errori API](/developers/api-errors-pagination)
