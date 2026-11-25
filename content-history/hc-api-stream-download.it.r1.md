---
{
  "articleId": "hc-api-stream-download",
  "locale": "it",
  "revision": 1,
  "title": "Scarica un file API su disco in streaming",
  "summary": "Segui il reindirizzamento di download protetto di dosya senza inoltrare la chiave API, scrivi i byte su disco in streaming e verifica il file salvato rispetto ai metadati.",
  "category": "developers",
  "articleSlug": "api-stream-download",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/files/[id]/download.ts, apps/api/src/pages/api/files/[id]/download-url.ts, apps/api/src/pages/api/files/[id]/raw.ts e apps/api/src/lib/download-ttl.ts. Non sono stati scaricati dati dalla produzione.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "API download streaming",
    "flussi di lettura API REST",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "95d99f815c9dac9ded90c7251be6e135ec444f65be10a3e511bcd0ce67e8d2af"
}
---
L'endpoint standard per il download autorizza la richiesta e restituisce HTTP 302 con un URL di archiviazione prefirmato valido per cinque minuti. L'endpoint raw rimane su dosya e supporta intervalli di byte. I due endpoint funzionano in modo diverso: una risposta 302 non è di per sé un flusso del file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano la registrazione dei metadati, l'acquisizione dell'URL 302 protetto, lo streaming senza credenziale dosya e la verifica del numero di byte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma mostra la registrazione dei metadati, l'acquisizione dell'URL 302 protetto, lo streaming senza credenziale dosya e la verifica del numero di byte. <a class="workflow-map-full" href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- È sufficiente una chiave API con ambito di lettura, ma il ruolo nello spazio di lavoro deve consentire l'accesso alla pagina File e includere `download_files`.
- Procurati l'ID del file. Aggiungi `version=N` per una versione precedente o `ut=token` solo se il tuo flusso ha ricevuto un token di sblocco.
- Scrivi in un file locale temporaneo, così una risposta interrotta non sostituirà un file integro.

## Passaggi

1. Recupera prima i metadati e registra il nome e la dimensione attesi. Interrompi il processo se la versione scelta o il contesto di sblocco non corrispondono a quelli previsti da chi effettua la chiamata.
2. Richiedi `GET /api/files/file_id/download` senza seguire automaticamente il reindirizzamento. Verifica che la risposta sia 302 e leggi `Location`; l'URL firmato scade normalmente dopo 300 secondi.
3. Apri `Location` con una richiesta separata, senza `Authorization` né chiave API dosya. Scrivi i blocchi della risposta nel file temporaneo man mano che arrivano, senza tenere l'intero oggetto nel buffer.
4. In alternativa, chiama `GET /api/files/file_id/download-url`; la risposta JSON contiene `url`, `size`, `name` e `region`. Il TTL richiesto è di 300 secondi per impostazione predefinita ed è limitato a 3600.
5. Per riprendere il trasferimento dei byte, usa `GET /api/files/file_id/raw` con `Range: bytes=start-`. La risposta prevista è 206 con `Accept-Ranges`; un intervallo fuori dall'oggetto restituisce 416.
6. Dopo la chiusura del flusso, confronta i byte scritti con i metadati o con `size` di download-url. Rinomina il file temporaneo nella posizione finale solo dopo la verifica.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Panoramica per sviluppatori dosya con accessi ad API e SDK per scaricare un file API su disco in streaming." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica per sviluppatori fornisce i punti di accesso ad API e SDK citati in “Scarica un file API su disco in streaming”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il client archivia l'oggetto completo senza esporre la credenziale API all'host di archiviazione. Un download completo corrisponde al numero di byte previsto; una richiesta raw ripresa restituisce l'intervallo rimanente corretto.

## Risoluzione dei problemi

**La prima risposta è 302.** È la risposta prevista per l'endpoint standard. Segui `Location` con una richiesta priva di credenziali.

**L'URL firmato è scaduto.** Richiedi un nuovo URL dopo una nuova autorizzazione; non modificarne la query string.

**La richiesta raw restituisce 416.** Confronta la dimensione parziale locale con quella remota attuale. Ricomincia se il file parziale la supera o appartiene a un'altra versione.

## Guide correlate

- [Elenca i file con l'API](/developers/api-list-files)
- [Gestisci gli errori API](/developers/api-errors-pagination)
