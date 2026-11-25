---
{
  "articleId": "hc-webhook-payload-versioning",
  "locale": "it",
  "revision": 1,
  "title": "Gestire le versioni dei payload webhook",
  "summary": "Convalida l’attuale involucro webhook senza versione per tipo di evento, distingui la versione del file da quella dello schema e gestisci in sicurezza i campi aggiuntivi.",
  "category": "developers",
  "articleSlug": "webhook-payload-versioning",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente esaminato localmente il 2026-10-14 rispetto a apps/api/src/lib/webhooks/emit.ts, apps/api/src/lib/webhooks/events.ts, apps/api/src/lib/webhooks/is-new-version-contract.unit.test.ts, apps/api/src/lib/webhooks/share-accessed-timestamp-contract.unit.test.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/src/lib/s3/operations/delete-object.ts. Il comportamento in produzione per “Gestire le versioni dei payload webhook” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "versioni payload webhook",
    "operazioni sviluppatori",
    "guida dosya",
    "API spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "952a7e2ac1afc1f6f1293c5d611309f2723f742d293f4292a0dfe4720f9bf62f"
}
---
L’attuale involucro webhook di dosya non ha un campo di versione dello schema. La sua struttura esterna stabile comprende `id`, `type`, `created`, `workspace_id` e `data`; `data.version` in un caricamento è la versione del file, non dello schema del payload.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano la convalida dell’involucro senza versione, la scelta in base al tipo di evento, la distinzione tra versione del file e dello schema e l’accettazione dei campi aggiuntivi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano la convalida dell’involucro senza versione, la scelta in base al tipo di evento, la distinzione tra versione del file e dello schema e l’accettazione dei campi aggiuntivi. <a class="workflow-map-full" href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Verifica la firma sul corpo originale della richiesta, interpreta il JSON e richiedi al livello principale la stringa `id`, il tipo supportato `type`, il numero `created`, la stringa `workspace_id` e l’oggetto `data`.
2. Accetta solo i tipi di evento attuali `file.uploaded`, `file.deleted` e `share.accessed`. Invia gli input malformati o non supportati a una quarantena persistente invece di indovinare lo schema. Allega l’ID evento solo se `id` al livello principale ha superato la convalida; altrimenti registra un ID di tracciamento generato dal ricevitore.
3. Per `file.uploaded`, convalida `file_id`, `name`, `size` in byte, `folder_id` nullable, `version` intero e `is_new_version` booleano. Usa quella versione solo per ordinare le revisioni del file indicato.
4. Per `file.deleted`, convalida `file_id`, `name` e `permanent` booleano. Uno spostamento nel cestino invia `false`, mentre un’eliminazione definitiva di file o cartella invia `true` per ogni file cancellato.
5. Per `share.accessed`, richiedi `share_id`, il dato sensibile `token`, `accessed_at` e un `access_type` pari a `view`, `download` o `download_all`. Un `view` di gruppo può avere sia `file_id` sia `folder_id` impostati su `null`; convalida gli identificativi consentiti da quel tipo di accesso anziché richiederne uno per tutti. Non scrivere il token nella diagnostica.
6. Ignora i campi aggiuntivi non necessari al ricevitore, poi prova con una proprietà extra e una proprietà obbligatoria mancante. Il primo esempio deve essere elaborato; l’input malformato deve essere posto visibilmente in quarantena senza effetti parziali.

Poiché oggi non esiste una versione dello schema per l’instradamento, il codice che richiede `payload.version` rifiuterà ogni evento dosya valido. Distingui i casi per `type` e mantieni isolata la convalida specifica per evento, così potrai aggiungere consapevolmente un contratto futuro.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per gestire le versioni dei payload webhook: pagina panoramica REST API di dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per gestire le versioni dei payload webhook: pagina panoramica REST API di dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

I payload attuali superano la convalida specifica per tipo, le proprietà aggiuntive non interrompono l’elaborazione e `data.version` resta un numero di revisione del file. Gli eventi malformati vengono rifiutati visibilmente senza esporre il token di condivisione o applicare operazioni parziali.

**Ogni payload segnala una versione sconosciuta.** Rimuovi il requisito della versione dello schema al livello principale: l’implementazione attuale non emette quel campo.

**Un nuovo campo causa un rifiuto.** Sostituisci il confronto di uguaglianza rigorosa degli oggetti con la convalida dei campi obbligatori, mantenendo i controlli di tipo sui campi usati dal ricevitore.

## Guide correlate

- [Guida rapida REST API](/developers/rest-api-quickstart)
- [Controllare gli invii webhook](/developers/webhook-deliveries)
