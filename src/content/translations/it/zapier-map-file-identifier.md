---
{
  "articleId": "hc-zapier-map-file-identifier",
  "locale": "it",
  "revision": 1,
  "title": "Associare un identificativo di file dosya in Zapier",
  "summary": "Associa l’ID stabile di un file dosya in Zapier, distingui la radice da una cartella sconosciuta e indirizza le azioni al file desiderato anche tra versioni diverse.",
  "category": "integrations",
  "articleSlug": "zapier-map-file-identifier",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/zapier/src/lib/file-row.js, apps/zapier/src/triggers/new-file.js, apps/zapier/src/searches/find-file.js, apps/zapier/src/lib/files.js. Il comportamento in produzione per “Map a Dosya file identifier in Zapier” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "zapier associare identificativo file",
    "Affidabilità dei flussi Zapier",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a307458d91413f172844e7b51a473d35354969fbec6bb9e4d9fd51b786a40a6"
}
---
I nomi dei file dosya possono ripetersi e cambiare. Zapier restituisce l’identificativo stabile sia come `id` sia come `file_id`; entrambi identificano lo stesso record del file, mentre `name` è un dato visualizzato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano il test di un file univoco, l’associazione di File ID o file_id, il valore nullo di folder_id come radice e il confronto dell’ID successivo con l’origine." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano il test di un file univoco, l’associazione di File ID o file_id, il valore nullo di folder_id come radice e il confronto dell’ID successivo con l’origine. <a class="workflow-map-full" href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Nell’evento di attivazione dosya di origine o nel passaggio **Find a File**, esegui un test con un file non riservato dal nome univoco ed esamina i campi restituiti.
2. Associa **File ID** (`file_id`) alle successive azioni dosya che richiedono un file. Anche `id` al primo livello è identico ed è presente affinché Zapier possa eliminare i duplicati delle consegne dell’evento di attivazione.
3. Non usare **Nome file** come identificativo. Due cartelle possono contenere lo stesso nome e una successiva ridenominazione non cambia l’ID stabile del file.
4. Usa `folder_id` solo per l’instradamento. Un ID cartella `null` indica esplicitamente la radice dello spazio di lavoro; non significa che l’integrazione non abbia potuto esaminare la cartella.
5. Quando la versione è rilevante, usa `version` da un webhook **New File** o da un campione dell’evento di attivazione. **Find a File** non garantisce una versione perché i suoi due percorsi di ricerca non restituiscono un campo versione coerente.
6. Esegui un test dell’azione successiva e confronta l’ID del file restituito con il risultato di origine. Se usi un campione salvato, aggiornalo prima di pubblicare per verificare che il record esista ancora e appartenga allo spazio di lavoro scelto.

Il campo `file` di un evento di attivazione è un puntatore differito. Zapier scarica i byte solo quando un passaggio successivo usa quel campo; associare solo nome o ID non trasferisce il file né consuma traffico in uscita per il download.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Riferimento per associare un identificativo di file dosya in Zapier: panoramica dell’integrazione Zapier di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per associare un identificativo di file dosya in Zapier: pagina di panoramica dell’integrazione Zapier di dosya. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

L’azione riceve l’ID stabile esatto del file dosya e punta al record desiderato anche se i nomi si ripetono o il file acquisisce nuove versioni. L’instradamento delle cartelle considera `null` come radice e i flussi non inventano una versione se manca nella risposta della ricerca.

## Guide correlate

- [Collegare dosya a Zapier](/integrations/zapier)
- [Risolvere i problemi di Zapier](/troubleshooting/zapier)
