---
{
  "articleId": "hc-remote-download-direct-url",
  "locale": "it",
  "revision": 1,
  "title": "Distinguere un URL diretto al file da una pagina di condivisione",
  "summary": "Verifica se un URL HTTPS restituisce i byte di un file con dimensione affidabile invece di una pagina HTML, una schermata di accesso o reindirizzamenti bloccati.",
  "category": "integrations",
  "articleSlug": "remote-download-direct-url",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Revisione locale per “Distinguere un URL diretto al file da una pagina di condivisione” rispetto all’implementazione rilasciata il 2026-10-14: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/remote-download/probe.ts`, `apps/api/src/lib/ssrf-guard.ts`. La superficie di produzione resta gestita da `apps/web/src/router.tsx` e dai relativi handler API; non viene descritto comportamento non rilasciato.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "download remoto URL diretto",
    "dettagli errore download remoto",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "1150e8134b1169e54fdcb73030e26cce571049899607e0416e456b8648279960"
}
---
Il modulo Download remoto richiede un URL che restituisca direttamente i byte del file. dosya lo verifica con `GET` e `Range: bytes=0-0`; le risposte HTML e XHTML sono considerate pagine di condivisione anche se il browser mostra un pulsante di download.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: apri l’URL candidato senza cookie del fornitore e verifica che restituisca i byte del file. Controlla ogni reindirizzamento: servono HTTPS pubblico e porta 443. Verifica nelle intestazioni finali la dimensione totale Content-Range o Content-Length. Confronta nome e dimensione in byte in coda con il file del fornitore." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra come aprire l’URL candidato senza cookie del fornitore e verificare i byte del file; controllare ogni reindirizzamento per HTTPS pubblico e porta 443; verificare la dimensione totale nelle intestazioni Content-Range o Content-Length; confrontare nome e dimensione in byte in coda con il file del fornitore. <a class="workflow-map-full" href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Usa un URL HTTPS pubblico autorizzato sulla porta 443. L’origine deve funzionare senza la sessione del browser perché dosya non inoltra cookie, stato di accesso interattivo o intestazioni personalizzate.

Una risposta utilizzabile indica una dimensione totale positiva tramite `Content-Range` in una risposta `206` oppure tramite un `Content-Length` numerico negli altri casi. dosya segue al massimo cinque reindirizzamenti e controlla l’indirizzo pubblico a ogni passaggio.

## Passaggi

1. Apri il link candidato in una finestra privata del browser senza accesso al fornitore.
2. Scarta le pagine che chiedono l’accesso, mostrano controlli di condivisione o restituiscono HTML invece della risposta effettiva del file.
3. Controlla l’indirizzo HTTPS finale dopo i reindirizzamenti e verifica che non usi nomi host locali, IP privati o porte diverse da 443.
4. Verifica che la risposta indichi una lunghezza positiva in byte; uno stream a blocchi senza totale non può essere prenotato come download remoto.
5. Incolla l’URL diretto finale in **Integrazioni → Download remoto**, scegli la destinazione e seleziona **Scarica il file**.
6. Verifica **Download avviato**, poi confronta nome e numero totale di byte in coda con il file del fornitore prima di lasciare la pagina.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Riferimento per distinguere un URL diretto: pagina panoramica Download remoti di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per distinguere un URL diretto: pagina panoramica Download remoti di dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La verifica accetta la risposta, ricava il nome da `Content-Disposition` o dall’URL finale e crea un’attività con numero totale di byte noto. Il nome salvato viene ripulito e limitato a 200 caratteri.

**Non è un link diretto a un file** indica che l’origine ha restituito HTML. **Source returned HTTP N** indica che la risposta finale aveva uno stato di errore HTTP. Genera un URL di download dal fornitore invece di riutilizzarne la pagina di condivisione.

## Guide correlate

- [Risolvere i problemi dei download remoti](/integrations/remote-download-errors)
- [Avviare un download remoto](/integrations/remote-download-start)
