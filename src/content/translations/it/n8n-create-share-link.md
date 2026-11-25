---
{
  "articleId": "hc-n8n-create-share-link",
  "locale": "it",
  "revision": 1,
  "title": "Creare un flusso n8n che genera un link di condivisione dosya",
  "summary": "Crea un flusso di condivisione n8n dall’ID di un elemento dosya precedente, prova un input controllato ed evita link duplicati dopo un risultato di rete ambiguo.",
  "category": "integrations",
  "articleSlug": "n8n-create-share-link",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice esaminato localmente il 2026-10-14 rispetto a apps/n8n/examples/02-store-and-share-pdf.json, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/actions.test.mts e apps/api/src/lib/share/create.ts. Il comportamento in produzione per “Creare un flusso n8n che genera un link di condivisione dosya” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-n8n-create-share-link-node",
    "hc-n8n-connect"
  ],
  "keywords": [
    "n8n creare link di condivisione",
    "flusso n8n link di condivisione",
    "integrazione dosya n8n",
    "condivisione file cloud n8n"
  ],
  "sourceRevision": 5,
  "sourceHash": "d1c6c329f9f8f6a7873ad0fca204977cc98acf0675272dbc9acf83887f58b32d"
}
---
Un flusso di condivisione n8n completo dovrebbe ricevere o creare un elemento dosya, passarne l’ID stabile a **Condividi link → Crea** e usare l’URL restituito. Il passaggio di condivisione crea l’accesso; da solo non carica byte né avvisa un destinatario.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: mappare un ID dosya precedente, configurare le opzioni del link, eseguire una prova manuale e verificare il risultato senza aver effettuato l’accesso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: mappa un ID dosya precedente, configura le opzioni del link, esegui una prova manuale e verifica il risultato senza aver effettuato l’accesso. <a class="workflow-map-full" href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Inizia con un elemento non riservato. Per un file caricato usa `id` del nodo dosya precedente; per una cartella conserva l’output `fld_…`.
2. Aggiungi **Create Share Link**, scegli **Condividi link → Crea** e mappa la destinazione tramite ID invece di scegliere un esempio non aggiornato dell’editor.
3. Configura **Access Code**, **Expires In Days** e **Solo lettura** per il destinatario reale. Usa un codice di accesso di almeno 8 caratteri e considera `0` giorni come valore predefinito dello spazio di lavoro.
4. Collega l’invio successivo solo a `url` restituito. Conserva `id` per gestire il link in seguito e `expires_at` se i destinatari hanno bisogno di una scadenza.
5. Esegui una prova manuale. Una prova riuscita crea un link reale attivo, quindi non premere ripetutamente il comando di prova e non presumere che disattivare il flusso lo rimuova.
6. Verifica il link senza aver effettuato l’accesso, poi attiva il flusso. Controlla la prima esecuzione effettiva e conferma che un input produca un solo link previsto prima di aumentare il volume.

L’esempio incluso **Store and share a PDF** restituisce `file_id`, `name`, `share_url` e `expires_at` da un nodo Upload seguito da Create Share Link. Aggiungi separatamente un’email o una risposta webhook se qualcuno deve ricevere l’URL.


## Risultato previsto

Ogni input accettato corrisponde alla risorsa dosya desiderata e produce un URL pubblico verificato con l’accesso effettivo configurato. Il passaggio di invio del flusso riceve l’URL solo dopo la riuscita della creazione.

Il nodo riprova automaticamente un 429 entro un massimo di tre tentativi totali quando l’attesa è di 30 secondi o meno. Non ripete intenzionalmente la creazione della condivisione dopo timeout, 502, 503 o 504 perché la prima richiesta potrebbe già aver creato un link; controlla dosya prima di riprovare manualmente.

## Guide correlate

- [Configurare il nodo n8n per il link di condivisione](/integrations/n8n-create-share-link-node)
- [Collegare n8n](/integrations/n8n-connect)
