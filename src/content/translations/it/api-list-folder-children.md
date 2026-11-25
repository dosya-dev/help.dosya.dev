---
{
  "articleId": "hc-api-list-folder-children",
  "locale": "it",
  "revision": 1,
  "title": "Elenca le sottocartelle dirette con l'API REST",
  "summary": "Elenca solo le sottocartelle dirette di una cartella, interpreta ogni riga e usa l'endpoint separato dell'elenco file quando servono anche i file.",
  "category": "developers",
  "articleSlug": "api-list-folder-children",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/api/src/pages/api/folders/children.ts, apps/api/src/lib/listing/folder-children-core.ts, apps/api/src/lib/repo/types.ts e apps/api/src/pages/api/folders/hidden-gate.routes.unit.test.ts. Stato produzione: l'output delle sottocartelle dirette del servizio attivo deve ancora essere ricontrollato dopo questa modifica.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "API elenco sottocartelle",
    "flussi di lettura API REST",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "8cd12fb74f2196fc76a17287a4593b159205b7de9ffdbeabde5c9675ea3921cb"
}
---
L'endpoint delle sottocartelle restituisce solo cartelle. Usalo per caricare un livello dell'albero su richiesta; usa l'endpoint dell'elenco file quando servono anche i file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano la scelta di una cartella principale, la richiesta delle sottocartelle dirette, l'uso di has_children per espanderle e il passaggio a GET files quando servono righe di file." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano la scelta di una cartella principale, la richiesta delle sottocartelle dirette, l'uso di has_children per espanderle e il passaggio a GET files quando servono righe di file. <a class="workflow-map-full" href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Contratto dell'endpoint

Chiama `GET /api/folders/children?workspace_id=wks_…&parent_id=fld_…`. Se ometti `parent_id`, richiedi le cartelle alla radice. La risposta è `{ok:true,folders:[…]}` e contiene solo le sottocartelle dirette, senza paginazione.

Ogni riga contiene `id`, `name`, `parent_id`, `file_count` e `has_children`. Le colonne interne relative allo stato nascosto vengono rimosse prima della serializzazione.

## Passaggi

1. Usa una chiave **Sola lettura** o **Accesso completo** che consenta REST, non sia vincolata a una cartella e appartenga a un ruolo con `access_files`.
2. Scegli un ID di cartella principale noto da una risposta attendibile oppure ometti il parametro per scegliere la radice dello spazio di lavoro.
3. Invia la richiesta delle sottocartelle con `workspace_id` e l'eventuale `parent_id`, poi verifica che la risposta contenga HTTP 200 e `ok:true`.
4. Verifica che ogni riga restituita abbia il `parent_id` richiesto e usa `has_children` per decidere se l'interfaccia debba offrire l'espansione.
5. Considera `file_count` come metadati della riga della cartella; non aspettarti oggetti file né un campo di continuazione in questa risposta.
6. Se servono i file, chiama `GET /api/files?workspace_id=wks_…&folder_id=fld_…` e confronta i suoi `folders`, `files` e i dati di paginazione separati.

## Accesso e privacy

Se manca `workspace_id`, viene restituito `workspace_id is required`. Se manca l'appartenenza, la risposta è `Not a member`. Una cartella principale nascosta a chi effettua la richiesta restituisce 404 `Folder not found`; una cartella principale fuori dal sottoalbero consentito a un membro umano restituisce `This folder is outside the folder you're confined to`.

Per un membro umano limitato a una cartella, se ometti `parent_id`, la radice dell'elenco coincide con la cartella a cui è vincolato il membro. È diverso dal vincolo a una cartella di una chiave API: una normale credenziale vincolata viene rifiutata su REST e deve usare WebDAV o S3.

L'endpoint non restituisce ricorsivamente i discendenti. Chiamalo di nuovo con un ID restituito per cui `has_children` sia valutato come vero.

## Risultato previsto

Il corpo contiene solo le cartelle visibili subito sotto la cartella principale scelta. Per recuperare i file, paginarli ed espandere i livelli più profondi servono richieste esplicite separate.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per elencare le sottocartelle dirette: panoramica dell'API REST dosya con link per ottenere una chiave API e aprire la documentazione SDK." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica dell'API REST offre i punti di partenza per credenziali e SDK da usare prima di richiedere le sottocartelle dirette. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Guide correlate

- [Elenca i file con l'API](/developers/api-list-files)
- [Gestisci gli errori API](/developers/api-errors-pagination)
