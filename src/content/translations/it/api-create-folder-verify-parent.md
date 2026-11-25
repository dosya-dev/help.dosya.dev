---
{
  "articleId": "hc-api-create-folder-verify-parent",
  "locale": "it",
  "revision": 1,
  "title": "Crea una cartella via API e verifica la cartella padre",
  "summary": "Crea una cartella con l'API REST, interpreta correttamente i segmenti di percorso riutilizzati e verifica la cartella restituita sotto la cartella padre prevista.",
  "category": "developers",
  "articleSlug": "api-create-folder-verify-parent",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/folders/children.ts, apps/api/src/lib/listing/folder-children-core.ts e apps/api/src/pages/api/folders/index.create-gated.unit.test.ts. Stato produzione: il flusso rivisto di verifica della cartella padre non è ancora stato controllato sul servizio attivo.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API crea cartella verifica cartella padre",
    "precauzioni modifiche API REST",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebf9363cdb9bcaa1678d0fef6fcaee6f529478530841433f04c82f9c2b890b32"
}
---
La creazione di una cartella accetta un singolo nome o un percorso annidato. La risposta distingue la cartella finale, ora esistente, dai segmenti di percorso effettivamente creati dalla richiesta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano la scelta di un ID padre, l'invio di un nome univoco, la lettura della cartella finale e di created_count nel 201 e il confronto dell'ID nella risposta delle figlie dirette." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano la scelta di un ID padre, l'invio di un nome univoco, la lettura della cartella finale e di created_count nel 201 e il confronto dell'ID nella risposta delle figlie dirette. <a class="workflow-map-full" href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Requisiti di accesso

Usa una chiave **Accesso completo** con la superficie **API REST**, così la stessa credenziale può creare e poi leggere le cartelle. **Solo caricamento** può chiamare la route di creazione ma non eseguire la GET di verifica. Una chiave può essere vincolata allo spazio di lavoro di destinazione; aggiungere un vincolo a una cartella disabilita l'uso REST.

Il ruolo del membro richiede `create_folders` per la modifica e `access_files` per elencare le sottocartelle.

## Passaggi

1. Scegli una cartella padre visibile e copia l'identificatore `fld_…`, oppure ometti `parent_id` per creare la cartella alla radice dello spazio di lavoro.
2. Scegli un nome di prova univoco composto da un solo segmento, lungo al massimo 100 caratteri, affinché il `created_count` previsto sia inequivocabile.
3. Invia `POST /api/folders` con `{ "workspace_id":"wks_…", "parent_id":"fld_…", "name":"API verification" }`.
4. Verifica che la risposta sia HTTP 201 e registra `folder.id`, `folder.parent_id`, `created_count` e l'array `created_folders`.
5. Chiama `GET /api/folders/children?workspace_id=wks_…&parent_id=fld_…`; ometti `parent_id` solo se la cartella padre scelta è la radice dello spazio di lavoro.
6. Trova una sola cartella restituita il cui ID sia uguale a `folder.id`, poi confronta nome e cartella padre prima di conservare la cartella di prova o spostarla nel cestino.

## Comportamento dei percorsi

La route di creazione separa i segmenti sia con `/` sia con `\`, quindi `Reports/2026/October` può creare più livelli in una sola richiesta. Il percorso completo è limitato a 500 caratteri e ogni segmento a 100. I segmenti esistenti vengono riutilizzati: una ripetizione riuscita può restituire `created_count:0` e un percorso misto può segnalare meno cartelle create dei segmenti.

Il corpo della risposta 201 contiene la cartella finale come `folder:{id,name,parent_id,workspace_id}`. `created_folders` contiene solo le righe inserite da quella richiesta. La creazione modifica subito l'albero dello spazio di lavoro; rimuovere la cartella di prova in seguito è un'operazione separata.

## Risultato previsto

L’ID della cartella finale nella risposta di creazione appare tra le sottocartelle dirette della cartella padre richiesta. Una prova univoca con un solo segmento restituisce `created_count:1` e una voce in `created_folders`.

## Risoluzione dei problemi

`workspace_id is required` o `Folder name is required` indica che il corpo è incompleto. Gli errori di appartenenza e ruolo riportano `Not a member of this workspace` o `You don't have permission to create folders`. Destinazioni mancanti o bloccate restituiscono `Parent folder not found` o una risposta strutturata `folder_locked`. Una condizione di concorrenza può produrre 409 `A folder named "<part>" already exists here`; elenca le sottocartelle della cartella padre prima di decidere se riprovare.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per “Crea una cartella via API e verifica la cartella padre”: pagina REST API dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Crea una cartella via API e verifica la cartella padre”: pagina REST API dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Guide correlate

- [Usa le operazioni sulle cartelle](/developers/api-folder-operations)
- [Guida rapida all'API REST](/developers/rest-api-quickstart)
