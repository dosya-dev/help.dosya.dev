---
{
  "articleId": "hc-remote-download-destination",
  "locale": "it",
  "revision": 1,
  "title": "Scegliere una cartella per un download remoto",
  "summary": "Scegli Home o una cartella consentita nello spazio di lavoro attivo, verifica la scelta prima di avviare e trova il file completato nella destinazione.",
  "category": "integrations",
  "articleSlug": "remote-download-destination",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Revisione locale per “Scegliere una cartella per un download remoto” rispetto all’implementazione rilasciata il 2026-10-14: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/index.ts`, `apps/api/src/lib/ingest/register.ts`. La superficie di produzione resta gestita da `apps/web/src/router.tsx` e dai relativi handler API; non viene descritto comportamento non rilasciato.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "destinazione download remoto",
    "operazioni download remoto",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "36589b3ee2acbc6108763cd63edecb70cd6b32fbd2f3245ffa28baa8f5367a46"
}
---
Un download remoto viene inviato allo spazio di lavoro attivo e a **Home** o a una cartella attiva scelta tramite **Scarica nella cartella**. La destinazione viene fissata nell’attività quando **Scarica il file** riesce.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: passa allo spazio di lavoro destinatario prima di iniziare e verifica che debba ricevere i dati. Usa Choose folder, scegli la destinazione e controlla il nome accanto all’URL. Confronta spazio di lavoro e cartella, poi invia solo se corretti. Dopo Done apri la destinazione e confronta la dimensione in byte salvata con l’origine." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra come passare allo spazio di lavoro destinatario prima di iniziare; usare Choose folder e controllare il nome scelto accanto all’URL; confrontare spazio di lavoro e cartella prima dell’invio; dopo Done aprire la destinazione e confrontare la dimensione salvata con l’origine. <a class="workflow-map-full" href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Il ruolo nello spazio di lavoro deve consentire il caricamento di file. Un membro limitato a una cartella è automaticamente confinato a quella struttura: scegliendo Home, la destinazione diventa il punto di accesso assegnato, non la radice effettiva dello spazio di lavoro.

Cambiare spazio di lavoro dopo aver scelto una cartella può lasciare nel modulo un nome non aggiornato. L’API rifiuta questa combinazione con **Folder not found in this workspace**, quindi scegli di nuovo la destinazione dopo ogni cambio di spazio.

## Passaggi

1. Passa allo spazio di lavoro che deve ricevere i dati prima di aprire **Integrazioni → Download remoto**.
2. Scegli il pulsante della cartella, inizialmente **Home**, e usa la finestra **Scarica nella cartella** per esplorare solo la struttura consentita.
3. Evidenzia la cartella desiderata e scegli **Seleziona**; verifica che il suo nome sostituisca **Home** accanto al campo URL.
4. Incolla l’URL HTTPS diretto al file, ricontrolla insieme lo spazio di lavoro attivo e la cartella mostrata, poi scegli **Scarica il file**.
5. Verifica **Download avviato** e annota nome e dimensione della riga in coda; puoi uscire dalla pagina mentre il server continua il recupero.
6. Quando l’indicatore mostra **Completato**, apri la cartella scelta e verifica la dimensione salvata. Se il nome esisteva già, cerca il suffisso numerico, per esempio `report (2).pdf`.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Riferimento per scegliere la cartella di un download remoto: pagina panoramica Download remoti di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per scegliere la cartella di un download remoto: pagina panoramica Download remoti di dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il file completato viene registrato nella cartella fissata all’invio. Un file con lo stesso nome viene conservato e quello importato riceve un suffisso invece di diventare una nuova versione. A questa acquisizione sul server si applicano comunque regole di caricamento, quota di spazio e blocchi delle copie di sicurezza.

Se una cartella è stata spostata, cestinata o appartiene a un altro spazio di lavoro, scegli una destinazione attuale e crea una nuova attività. Non puoi cambiare la destinazione di quella esistente dopo l’invio.

## Guide correlate

- [Scaricare un URL remoto](/integrations/remote-download)
- [Capire i limiti di spazio](/uploading/storage-usage)
