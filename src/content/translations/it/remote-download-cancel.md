---
{
  "articleId": "hc-remote-download-cancel",
  "locale": "it",
  "revision": 2,
  "title": "Annullare un download remoto attivo",
  "summary": "Annulla un download remoto in coda o in trasferimento, comprendi la possibile conclusione simultanea e rimuovi la riga finale senza eliminare un file già completato.",
  "category": "integrations",
  "articleSlug": "remote-download-cancel",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisione locale per “Annullare un download remoto attivo” rispetto all’implementazione rilasciata il 2026-10-14: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/[id].ts`, `apps/api/src/lib/remote-download/durable-object.ts`. La superficie di produzione resta gestita da `apps/web/src/router.tsx` e dai relativi handler API; non viene descritto comportamento non rilasciato. Revisione del 2026-12-18 per i limiti del download remoto basati sul piano, in apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "annullare download remoto",
    "operazioni download remoto",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "a6f2ad1329ac6b395892df84e79f0103405fc73b8281c1cd244a2abbc643691b"
}
---
La X nella tabella Download remoto rilasciata ha due significati: su una riga attiva usa **Annulla il download**, mentre su una riga completata, non riuscita o annullata usa **Rimuovi dall’elenco**. Non compare una finestra di conferma.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: individua la riga attiva per nome e ora di avvio e verifica lo spazio di lavoro. Scegli una volta la X con suggerimento Cancel download. Se appare Cancelled, controlla che nessun file parziale sia stato registrato nella destinazione. Se appare Done, conserva o elimina il file separatamente: rimuovere la riga elimina solo la cronologia." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra come individuare la riga attiva per nome e ora di avvio e verificare lo spazio di lavoro; scegliere una volta la X con suggerimento Cancel download; per Cancelled controllare che nessun file parziale sia stato registrato; per Done conservare o eliminare il file separatamente, perché rimuovere la riga elimina solo la cronologia. <a class="workflow-map-full" href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Usa lo stesso account dosya che ha avviato l’attività. Un altro membro riceve **Only the person who started this download can remove it** anche se può vedere lo spazio di lavoro.

Le attività in coda, in download e in finalizzazione sono attive. L’annullamento è tentato senza garanzia fino a un preciso punto di conferma: se la richiesta arriva dopo il completamento, la riga resta **Completato** e il file registrato viene conservato.

## Passaggi

1. Apri **Integrazioni → Download remoto** nello spazio di lavoro mostrato all’invio dell’attività e individua nome del file e ora di avvio.
2. Verifica che l’indicatore mostri **In coda**, **Scaricamento** o **Finalizing** e che il suggerimento della X indichi **Annulla il download**.
3. Scegli una volta la X; la pagina invia subito la richiesta di annullamento senza chiedere un’altra conferma.
4. Attendi l’aggiornamento successivo, che avviene ogni tre secondi mentre la pagina ha un’attività attiva, e leggi l’indicatore risultante invece di presumere che l’annullamento sia riuscito.
5. Se l’indicatore diventa **Annullato**, verifica che nella cartella scelta non sia stato registrato un file risultante dall’attività; i dati parziali del download remoto vengono rimossi.
6. Se la riga è **Completato**, conserva o elimina separatamente il file completato. Scegli la X della riga finale solo quando vuoi **Rimuovi dall’elenco** per nascondere l’attività.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Riferimento per annullare un download remoto attivo: pagina panoramica Download remoti di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per annullare un download remoto attivo: pagina panoramica Download remoti di dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Se l’annullamento prevale, il trasferimento si ferma, i dati parziali vengono rimossi e rimane una riga **Annullato**. Se prevale il completamento, resta **Completato** con il file intatto. Rimuovere una delle righe finali nasconde solo la cronologia: non elimina un file completato e non restituisce l’avvio che ha occupato nei conteggi mobili delle 24 ore.

Se la X mostra **Impossibile rimuovere il download**, ricarica lo spazio di lavoro e verifica di aver effettuato l’accesso come persona che ha avviato l’attività. Non cliccare ripetutamente mentre la finalizzazione si conclude.

## Guide correlate

- [Scaricare un URL remoto](/integrations/remote-download)
- [Capire i limiti di spazio](/uploading/storage-usage)
