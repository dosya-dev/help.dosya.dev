---
{
  "articleId": "hc-remote-download-unknown-size",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere un download remoto di dimensione sconosciuta",
  "summary": "Scegli un’origine che indichi un Content-Length positivo o un Content-Range totale, oppure scarica in locale se dosya non può riservare un numero di byte sconosciuto.",
  "category": "integrations",
  "articleSlug": "remote-download-unknown-size",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Revisione locale per “Risolvere un download remoto di dimensione sconosciuta” rispetto all’implementazione rilasciata il 2026-10-14: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/remote-download/probe.ts`, `apps/api/src/lib/remote-download/chunks.ts`, `apps/api/src/lib/remote-download/types.ts`. La superficie di produzione resta gestita da `apps/web/src/router.tsx` e dai relativi handler API; non viene descritto comportamento non rilasciato.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "download remoto dimensione sconosciuta",
    "dettagli errore download remoto",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "20a21c43d191fdb75d3431cf213eb070d545124c0008f7991d469fbceb987628"
}
---
dosya deve conoscere il numero totale di byte prima di scegliere una strategia di trasferimento e controllare la quota. La verifica richiede `bytes=0-0`; una risposta `206` deve includere un totale numerico in `Content-Range`, mentre una risposta senza intervallo richiede un `Content-Length` numerico.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: controlla stato e intestazioni della risposta finale dopo i reindirizzamenti. Per 206 serve un totale Content-Range positivo: un asterisco indica un totale sconosciuto. Per 200 serve un Content-Length positivo: zero o assenza sono rifiutati. Invia una volta e verifica un totale reale di byte nella riga Queued." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra come controllare stato e intestazioni della risposta finale dopo i reindirizzamenti; richiedere un totale Content-Range positivo per 206, poiché l’asterisco è sconosciuto; richiedere un Content-Length positivo per 200; inviare una volta e verificare un totale reale di byte nella riga Queued. <a class="workflow-map-full" href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

La notifica iniziale dice **The server didn’t report a file size, so this link can’t be fetched**. Poiché la verifica fallisce prima dell’inserimento, non esiste una riga non riuscita e il tentativo non consuma un posto nella quota giornaliera.

Sono rifiutati totali pari a zero, negativi, mancanti, non validi o non rappresentabili in sicurezza da JavaScript. `Transfer-Encoding: chunked` da solo non fornisce la dimensione che dosya deve riservare.

## Passaggi

1. Prova il link HTTPS diretto fuori dalla sessione autenticata del browser e individua la risposta finale dopo i reindirizzamenti.
2. Controlla la risposta alla verifica dell’intervallo: accetta `206` solo quando `Content-Range` termina con un totale positivo come `/1048576`.
3. Se il server risponde `200`, richiedi un `Content-Length` decimale positivo; una dimensione stimata nel testo della pagina non basta.
4. Genera un altro indirizzo di esportazione o download del fornitore che riporti una di queste intestazioni esatte e restituisca i byte del file anziché HTML.
5. Incolla l’URL sostitutivo in Download remoto, scegli la cartella di destinazione e premi **Scarica il file** una volta.
6. Verifica **Download avviato** e che la riga in coda mostri un totale reale invece di `-` prima di affidarti al trasferimento.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Riferimento per un download remoto di dimensione sconosciuta: pagina panoramica Download remoti di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per un download remoto di dimensione sconosciuta: pagina panoramica Download remoti di dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La verifica restituisce una dimensione positiva nota, dosya controlla regole e quota e viene creata un’attività in coda. La modalità a intervalli può accettare fino a 1 TB se è presente anche un ETag forte; lo streaming alternativo è limitato a 10 GiB.

Se l’origine non può esporre una lunghezza stabile, scarica il file in locale e usa un normale caricamento dosya. L’API rilasciata per il download remoto non ha una modalità di streaming a lunghezza sconosciuta.

## Guide correlate

- [Risolvere i problemi dei download remoti](/integrations/remote-download-errors)
- [Avviare un download remoto](/integrations/remote-download-start)
