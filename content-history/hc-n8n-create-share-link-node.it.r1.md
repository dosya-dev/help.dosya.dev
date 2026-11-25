---
{
  "articleId": "hc-n8n-create-share-link-node",
  "locale": "it",
  "revision": 1,
  "title": "Creare un link di condivisione dosya in n8n",
  "summary": "Configura l’operazione Share Link Create di dosya per un file o una cartella, imposta scadenza e accesso e verifica i campi del link pubblico restituito.",
  "category": "integrations",
  "articleSlug": "n8n-create-share-link-node",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/actions.test.mts e apps/api/src/lib/share/create.ts. Non sono stati creati link o esecuzioni n8n in produzione.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "n8n nodo creare link di condivisione",
    "dettagli funzionamento flusso n8n",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "473211d190316f5661a7d03d856e0a72cdadb75a7e7766e601cc32769d4e43e3"
}
---
Usa il nodo della community **dosya.dev** con **Resource: Share Link** e **Operation: Create**. Ogni esecuzione riuscita crea un nuovo link pubblico, quindi prova con un elemento controllato ed esamina il record restituito prima di abilitare nuovi tentativi.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: aggiungi Share Link Create, associa un ID elemento stabile, imposta scadenza e sola visualizzazione e prova l’URL senza aver effettuato l’accesso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: aggiungi Share Link Create, associa un ID elemento stabile, imposta scadenza e sola visualizzazione e prova l’URL senza aver effettuato l’accesso. <a class="workflow-map-full" href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Aggiungi un nodo **dosya.dev** per **Condividi link → Crea**, poi scegli una credenziale **dosya.dev API** verificata.
2. In **Condividi**, scegli **File** o **Cartella**. Associa un ID `file_…` o `fld_…` da un nodo precedente; **Spazio di lavoro** è facoltativo se l’ID è inserito direttamente e limita solo i selettori degli elenchi.
3. Apri **Options**. Se serve, imposta **Access Code** con almeno 8 caratteri; questo codice del destinatario non è la password dell’account dosya.
4. Imposta **Expires In Days**. `0` omette il valore e usa quello predefinito dello spazio di lavoro; il piano gratuito limita i link a 7 giorni. Abilita **Solo lettura** per richiedere l’anteprima senza download.
5. Esegui il nodo una volta ed esamina `id`, `url`, `target_type`, `target_id`, `expires_at`, `view_only`, `access_code_required`, `access_mode` e `created_at`.
6. Apri `url` in un browser senza aver effettuato l’accesso, inserisci il codice se configurato e verifica il file o la cartella previsti prima di passare l’URL a un altro nodo.

Un ruolo dello spazio di lavoro deve consentire la creazione di link di condivisione e la chiave richiede accesso completo. REST rifiuta le chiavi ancorate a una cartella, che funzionano solo con WebDAV o S3. Gli account gratuiti possono avere cinque link attivi; quando l’API restituisce `share_free_link_limit`, revocane uno o attendi che scada prima di crearne un altro.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Riferimento per creare un link di condivisione dosya in n8n: panoramica dell’integrazione n8n di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per creare un link di condivisione dosya in n8n: panoramica dell’integrazione n8n di dosya. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Il nodo restituisce un record del link creato dal server per l’elemento desiderato, con i campi effettivi di scadenza e accesso. Il test pubblico raggiunge solo quel file o cartella e il flusso non espone chiave API o codice di accesso nell’output ordinario.

**The access code is shorter than 8 characters** viene verificato prima di ogni richiesta. **Nessuna cartella** indica che la destinazione Folder corrisponde alla radice o è vuota. Dopo **Could not reach dosya.dev**, controlla prima i link esistenti: una risposta ambigua potrebbe essere arrivata dopo la creazione.

## Guide correlate

- [Collegare dosya a n8n](/integrations/n8n-connect)
- [Creare un flusso n8n](/integrations/n8n-workflow)
