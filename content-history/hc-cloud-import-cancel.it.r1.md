---
{
  "articleId": "hc-cloud-import-cancel",
  "locale": "it",
  "revision": 1,
  "title": "Annullare un’importazione dal cloud",
  "summary": "Interrompi un’importazione dal cloud in corso, scopri cosa succede se termina durante la richiesta e quali file importati ed elementi saltati rimangono.",
  "category": "integrations",
  "articleSlug": "cloud-import-cancel",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/[id]/cancel.ts, apps/api/src/lib/cloud-import/durable-object.ts. Il comportamento in produzione di “Annullare un’importazione dal cloud” non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "annullare importazione dal cloud",
    "operazioni di importazione dal cloud",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d92287e71edcd7c8d38136d84d9f3cc61df3d9714f9cbe849f8640c3ddf3248c"
}
---
Puoi annullare un’importazione solo quando la scheda di avanzamento indica che la preparazione o l’importazione è in corso. L’annullamento interrompe la ricerca di altri elementi o il trasferimento, ma non elimina file e cartelle già arrivati a destinazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi per annullare un’importazione dal cloud: individua quella attiva tramite il fornitore e l’email dell’account di origine. Leggi i conteggi Preparing import o Importing. Premi Cancel una volta e attendi la risposta. Apri la radice dello spazio di lavoro e conserva i file completati prima dell’annullamento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa inizia individuando l’importazione attiva tramite il fornitore e l’email dell’account di origine e termina aprendo la radice dello spazio di lavoro e conservando i file completati prima dell’annullamento. <a class="workflow-map-full" href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Apri **File** o la pagina del fornitore corrispondente e individua la scheda attiva tramite il fornitore e l’email dell’account di origine.
2. Controlla prima lo stato e i conteggi: durante la preparazione dell’importazione il totale è sconosciuto, mentre l’indicazione dei file importati sul totale segnala che la ricerca degli elementi è terminata.
3. Scegli **Annulla** una sola volta sulla scheda attiva e attendi la conclusione della richiesta senza premere di nuovo il pulsante.
4. Attendi la notifica **Importazione annullata** con **Da account@example.com**; un processo terminato durante la richiesta può invece mostrare il suo risultato finale effettivo.
5. Dopo **Importazione annullata**, apri la radice dello spazio di lavoro di destinazione: i file già importati dal cloud vengono conservati.
6. Confronta il risultato conservato con l’albero del fornitore prima di avviare un’altra importazione, evitando di scegliere di nuovo i file già arrivati.

Il server segna gli elementi rimasti in attesa o in elaborazione come saltati e interrompe i caricamenti multipart non completati. Le righe dei file completati e lo spazio usato restano invariati. Una seconda richiesta di annullamento per un processo completato, non riuscito o già annullato viene rifiutata con **Job is already …**; lo stato finale non cambia se premi il pulsante troppo tardi.

## Risultato previsto

La scheda di avanzamento attiva scompare e una notifica di annullamento identifica l’account del fornitore. Non vengono trasferiti altri elementi; i file importati completamente restano disponibili in dosya e, se non li vuoi, puoi eliminarli normalmente.

## Guide correlate

- [Collegare un account cloud](/integrations/connect-cloud-account)
- [Monitorare un’importazione](/integrations/import-progress)
