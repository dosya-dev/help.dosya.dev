---
{
  "articleId": "hc-n8n-list-files-node",
  "locale": "it",
  "revision": 1,
  "title": "Elencare i file dosya in n8n",
  "summary": "Elenca i file della radice di uno spazio di lavoro dosya o di una cartella con opzioni di ordinamento, limite e sottocartelle, poi verifica ID e campi di output derivati dalle pagine.",
  "category": "integrations",
  "articleSlug": "n8n-list-files-node",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice esaminato localmente il 2026-10-14 rispetto a apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/methods.ts e apps/n8n/test/actions.test.mts. Nessun elenco di file in produzione è stato recuperato.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "n8n nodo elenco file",
    "dettagli operazioni flusso n8n",
    "assistenza dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "f37d61294622b5e5b235a1f7759375f48391c0f13411636d8657e11c790c216b"
}
---
L’operazione **File → Get Many** del nodo dosya elenca la radice di uno spazio di lavoro o una cartella. Restituisce un flusso piatto di elementi file; le sottocartelle facoltative sono record cartella, senza elencarne ricorsivamente il contenuto.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" alt="Procedura in quattro passaggi: scegli File Get Many, limita gli elementi restituiti, decidi se includere sottocartelle e controlla campi di output rappresentativi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procedura in quattro passaggi: scegli File Get Many, limita gli elementi restituiti, decidi se includere sottocartelle e controlla campi di output rappresentativi. <a class="workflow-map-full" href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Aggiungi **dosya.dev**, scegli **Resource: File** e **Operation: Get Many**, poi scegli lo **Spazio di lavoro** desiderato.
2. Scegli **Cartella** o lascia **radice dello spazio di lavoro**. Il selettore delle cartelle mostra percorsi completi come `Clients / Acme / Final` per distinguere nomi finali duplicati.
3. Lascia **Return All** disattivo per una prova limitata e imposta **Limit** almeno a 1; il valore predefinito è 50. Il nodo recupera pagine API fino a 500 voci, fermandosi al limite scelto.
4. In **Options**, scegli **Sort By**: **Più recenti per primo**, **Più vecchi per primo**, **Nome**, **Largest First** o **Smallest First**.
5. Attiva **Include Subfolders in Output** solo se la logica successiva si aspetta record con `type: folder`. L’opzione non percorre il contenuto delle sottocartelle.
6. Esegui una volta e confronta con dosya valori rappresentativi di `id`, `name`, `size`, `mime_type`, `extension`, `version`, `workspace_id`, `folder_id`, `created_at` e `updated_at`.

Quando **Return All** è attivo, il nodo segue la paginazione dei file fino all’ultima pagina indicata dall’API. Le sottocartelle vengono prese solo dalla prima risposta perché l’API ripete l’elenco completo su ogni pagina di file.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Riferimento per “Elencare i file dosya in n8n”: pagina panoramica dell’integrazione n8n dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Elencare i file dosya in n8n”: pagina panoramica dell’integrazione n8n dosya. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Risultato previsto

L’output contiene file solo dalla radice dello spazio di lavoro o dalla cartella scelta, nell’ordine selezionato, si ferma al limite richiesto salvo **Return All** attivo e include solo record delle sottocartelle immediate se richiesti.

Un output vuoto è valido se l’ambito scelto non ha file visibili. Uno spazio di lavoro mancante viene rifiutato prima della richiesta; per errori di accesso controlla il vincolo della credenziale allo spazio di lavoro, l’ambito Full/Read e il permesso di visualizzazione dei file del proprietario della chiave.

## Guide correlate

- [Collegare dosya a n8n](/integrations/n8n-connect)
- [Creare un flusso n8n](/integrations/n8n-workflow)
