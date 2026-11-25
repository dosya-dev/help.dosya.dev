---
{
  "articleId": "hc-zapier-new-file-trigger",
  "locale": "it",
  "revision": 1,
  "title": "Usare l’evento dosya per nuovi file in Zapier",
  "summary": "Configura l’evento New File di dosya in Zapier con la chiave e lo spazio di lavoro richiesti, prova un campione attuale ed escludi i normali caricamenti di versioni.",
  "category": "integrations",
  "articleSlug": "zapier-new-file-trigger",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/zapier/src/authentication.js, apps/zapier/src/triggers/new-file.js, apps/zapier/src/lib/hooks.js, apps/zapier/src/lib/file-row.js, apps/zapier/test/acceptance.dedupe.test.js. Il comportamento in produzione per “Use the Dosya new-file trigger in Zapier” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "zapier evento di attivazione nuovo file",
    "automazione Zapier e n8n",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "8d1b509642f8e3327b71d72f60230554c72d29506b298bd8d8a972265df4678e"
}
---
**New File** iscrive un webhook dello Zap all’evento `file.uploaded` per uno spazio di lavoro obbligatorio. Restituisce solo record di file nuovi; un caricamento che crea una nuova versione di un file esistente viene ignorato intenzionalmente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano il collegamento di una chiave completa senza ancoraggio, la creazione del webhook dello spazio di lavoro, il caricamento di un file nuovo e la verifica dei campi prima della pubblicazione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano il collegamento di una chiave completa senza ancoraggio, la creazione del webhook dello spazio di lavoro, il caricamento di un file nuovo e la verifica dei campi prima della pubblicazione. <a class="workflow-map-full" href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Crea una chiave API dosya in `https://app.dosya.dev/profile/api` con ambito **Piena**. Non ancorarla a una cartella: REST rifiuta le chiavi ancorate. Vincolala a uno spazio di lavoro quando serve un accesso più ristretto.
2. In Zapier aggiungi l’evento di attivazione dosya **New File** e collega la chiave. Il test della connessione chiama l’indirizzo del servizio dell’utente corrente e rifiuta ambiti diversi da `full` prima dell’attivazione dello Zap.
3. Scegli **Spazio di lavoro**. L’iscrizione crea una destinazione webhook per questo Zap ed evento, denominata `Zapier (Zap <id>)` quando Zapier fornisce l’ID.
4. Carica un nuovo file non riservato nello spazio di lavoro scelto. Per il test non sovrascrivere un file esistente, perché gli invii con `is_new_version: true` non restituiscono elementi per l’evento di attivazione.
5. Usa il test dell’evento in Zapier per caricare un campione. Il campionamento elenca la radice dello spazio, poi al massimo 12 cartelle finché non trova circa 25 righe recenti; uno spazio molto grande non viene esaminato completamente per scelta.
6. Verifica **File ID**, **Nome file**, **Size in bytes**, **Folder ID** e **Versione**, poi pubblica lo Zap. Disattivalo correttamente affinché Zapier possa eliminare la destinazione webhook salvata.

Se l’annullamento dell’iscrizione mostra **Cannot unsubscribe: no dosya webhook endpoint id was stored for this Zap**, l’app non finge che la pulizia sia riuscita. Risolvi la connessione non aggiornata per non lasciare una destinazione webhook inutilizzata che pesa sui limiti dei webhook.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Riferimento per usare l’evento dosya per nuovi file in Zapier: panoramica dell’integrazione Zapier di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per usare l’evento dosya per nuovi file in Zapier: panoramica dell’integrazione Zapier di dosya. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Un file appena creato nello spazio di lavoro scelto produce un elemento dell’evento di attivazione i cui `id` e `file_id` sono l’ID stabile del file. Le nuove versioni sono ignorate e la consegna ripetuta dello stesso evento usa lo stesso `id`, così Zapier può eliminare i duplicati.

## Guide correlate

- [Collegare Zapier](/integrations/zapier)
- [Collegare n8n](/integrations/n8n-connect)
