---
{
  "articleId": "hc-cloud-import-progress",
  "locale": "it",
  "revision": 1,
  "title": "Monitorare e verificare un’importazione dal cloud",
  "summary": "Interpreta correttamente ricerca, byte trasferiti, velocità, tempo stimato e notifiche finali. Verifica poi la destinazione: le schede attive non diventano una cronologia.",
  "category": "integrations",
  "articleSlug": "import-progress",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/components/layout/cloud-import-indicator.tsx, apps/web/src/lib/cloud-import-toasts.ts, apps/web/src/lib/import-rate.ts. Il comportamento in produzione di “Monitorare e verificare un’importazione dal cloud” non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-cloud-import-destination",
    "hc-cloud-import-troubleshoot",
    "hc-review-duplicates",
    "hc-storage-usage"
  ],
  "keywords": [
    "avanzamento importazione",
    "processo di importazione dal cloud",
    "verificare importazione",
    "elemento con errore di importazione",
    "importazione completata",
    "importazione duplicata",
    "trasferimento file"
  ],
  "sourceRevision": 6,
  "sourceHash": "9901adc85651c515f0435588a2c25fd6707fd135788b9402958f188abd04b85d"
}
---
dosya controlla i processi di importazione dal cloud ogni 5 secondi finché almeno uno è attivo. La pagina principale File mostra tutti i fornitori attivi; la pagina di ciascun fornitore mostra solo la scheda corrispondente. L’indicatore circolare nella barra laterale segue le importazioni tra le pagine.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-light-href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/import-progress-workflow-map-2026-10-14.webp" alt="Mappa in quattro passaggi: individua la scheda di avanzamento tramite il fornitore e l’email dell’account di origine. Durante la ricerca, leggi Preparing import e il numero di file trovati finora. Durante il trasferimento, segui conteggi, byte, velocità e tempo rimanente. Leggi la notifica finale e conserva i conteggi completi dei file con errori e di quelli saltati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa inizia con l’identificazione della scheda tramite fornitore ed email dell’account di origine e termina con la lettura della notifica finale e la conservazione dei conteggi completi dei file con errori e di quelli saltati. <a class="workflow-map-full" href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-light-href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Prima di leggere i conteggi, trova la scheda tramite il nome del fornitore e la riga dell’account di origine **- da account@example.com**.
2. Durante la ricerca, leggi **Preparazione dell’importazione. File trovati finora: N** e osserva la barra indeterminata; i totali e le percentuali non sono ancora definitivi.
3. Durante il trasferimento, consulta **Importazione di X file su Y** e i byte. La velocità e il tempo rimanente stimato richiedono due campioni validi e scompaiono se il trasferimento si blocca.
4. Tieni dosya aperto per i controlli dell’avanzamento ogni 5 secondi. La barra laterale Integrazioni combina le percentuali dei processi attivi con dimensioni note.
5. Leggi la notifica finale: **Importazione completata** riporta i conteggi dei file completati, saltati e con errori; **Impossibile completare l’importazione.** riporta l’errore del processo; la notifica di annullamento indica l’account.
6. Subito dopo la notifica, apri la radice dello spazio di lavoro e verifica cartelle e file rappresentativi: la scheda attiva scompare quando il processo raggiunge uno stato finale.

L’interfaccia web rilasciata non offre una cronologia permanente delle importazioni né mostra l’elenco dei problemi per singolo elemento dell’API. I byte durante la ricerca indicano quanto trovato finora, non un denominatore finale. Al completamento vengono invalidate le cache di File e Foto, ma devi comunque confrontare origine e destinazione prima di eliminare i dati dal fornitore.

## Risultato previsto

Puoi distinguere la ricerca dal trasferimento, evitare di considerare definitivo un conteggio iniziale e conservare i conteggi della notifica finale per registrarli. Gli elementi verificati nella destinazione si aprono correttamente e corrispondono alla struttura dell’origine.

## Guide correlate

- [Scegliere una destinazione per l’importazione](/integrations/import-destination)
- [Risolvere i problemi delle importazioni dal cloud](/troubleshooting/cloud-imports)
- [Esaminare i duplicati esatti](/files/review-duplicates)
- [Capire l’uso dello spazio di archiviazione](/uploading/storage-usage)
