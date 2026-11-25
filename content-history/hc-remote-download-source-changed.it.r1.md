---
{
  "articleId": "hc-remote-download-source-changed",
  "locale": "it",
  "revision": 1,
  "title": "Riprovare quando il file remoto di origine è cambiato",
  "summary": "Sostituisci un URL di origine modificabile quando dosya rileva una variazione di dimensione o validatore, avvia una nuova attività e verifica il file da zero.",
  "category": "integrations",
  "articleSlug": "remote-download-source-changed",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Revisione locale per “Riprovare quando il file remoto di origine è cambiato” rispetto all’implementazione rilasciata il 2026-10-14: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/remote-download/chunks.ts`, `apps/api/src/lib/remote-download/durable-object.ts`. La superficie di produzione resta gestita da `apps/web/src/router.tsx` e dai relativi handler API; non viene descritto comportamento non rilasciato.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "origine download remoto cambiata",
    "dettagli errore download remoto",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "4655b68664fc2589958d315d03eb0868d03d65fe8c8bb493955f2e2d965cd455"
}
---
dosya verifica l’origine prima del trasferimento e si aspetta lo stesso oggetto fino alla fine. Un’attività a intervalli invia l’ETag forte tramite `If-Range`; una risposta `200` dove era attesa `206` dimostra che il validatore non corrisponde più. La modalità streaming confronta anche il numero di byte ricevuti con la dimensione verificata.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: annota dimensione prevista e avanzamento, conservando la riga non riuscita. Ottieni un URL per una revisione immutabile, evitando link all’ultima versione modificabile. Avvia un nuovo trasferimento dal byte zero: i parziali cambiati non possono riprendere. Confronta la lunghezza salvata con l’origine finale e ripulisci solo dopo la corrispondenza in byte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra come annotare dimensione prevista e avanzamento conservando la riga non riuscita; ottenere un URL per una revisione immutabile; avviare un nuovo trasferimento dal byte zero perché i parziali cambiati non riprendono; confrontare la lunghezza salvata con l’origine finale e ripulire solo dopo la corrispondenza in byte. <a class="workflow-map-full" href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Considera **File modificato sul server di origine** uno stato finale. dosya ripulisce l’oggetto parziale e non prosegue mescolando byte di due revisioni.

Anche un URL firmato può diventare modificabile se il fornitore rigenera il contenuto allo stesso indirizzo. Preferisci l’URL di una versione immutabile o una nuova esportazione il cui contenuto resti invariato per tutto il trasferimento.

## Passaggi

1. Annota nome del file, totale previsto e avanzamento della riga non riuscita, poi lasciala visibile mentre controlli l’origine.
2. Chiedi al proprietario dell’origine se l’oggetto è stato sostituito, rigenerato, troncato o era ancora in caricamento dopo l’avvio dell’attività dosya.
3. Completa la produzione del file e ottieni un nuovo URL HTTPS pubblico legato alla versione finale invece di riutilizzare un indirizzo del servizio modificabile.
4. Prova l’URL in privato e verifica che il totale indicato resti costante in due richieste; un’origine che supporta gli intervalli dovrebbe restituire `206` con totale ed ETag forte.
5. Avvia una nuova attività Download remoto nella cartella desiderata; la riga non riuscita non ha un comando per riprendere dal parziale.
6. Verifica **Completato**, confronta la dimensione salvata in byte con l’origine finale e solo allora usa la X della riga finale per rimuovere quella vecchia.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Riferimento per riprovare dopo una modifica dell’origine: pagina panoramica Download remoti di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per riprovare dopo una modifica dell’origine: pagina panoramica Download remoti di dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il nuovo trasferimento parte dal byte zero e si completa interamente da una sola revisione dell’origine. Nessun byte parziale dell’attività cambiata diventa un file dosya.

Se il fornitore riscrive continuamente lo stesso URL, scarica l’oggetto completato in locale e caricalo su dosya. Una nuova attività remota verso un indirizzo instabile può riprodurre lo stesso errore finale.

## Guide correlate

- [Risolvere i problemi dei download remoti](/integrations/remote-download-errors)
- [Avviare un download remoto](/integrations/remote-download-start)
