---
{
  "articleId": "hc-cloud-import-duplicate-names",
  "locale": "it",
  "revision": 1,
  "title": "Gestire i nomi duplicati durante un’importazione dal cloud",
  "summary": "Prevedi le unioni di cartelle e i conflitti tra nomi di file, esegui una prova controllata e non eliminare nessuna delle due origini prima di un controllo accurato.",
  "category": "integrations",
  "articleSlug": "cloud-import-duplicate-names",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/lib/cloud-import/transfer.repo.unit.test.ts. Il comportamento in produzione di “Gestire i nomi duplicati durante un’importazione dal cloud” non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "nomi duplicati importazione dal cloud",
    "operazioni di importazione dal cloud",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "68af0b8b5d034b7917f16248c1777e82b41c6d41154cd51ea0ece5d45e98493e"
}
---
Le importazioni dal cloud non applicano una regola generale di rinomina per conservare entrambe le versioni. Una cartella di destinazione attiva con lo stesso nome viene riutilizzata. Se invece un nome di file è già occupato nella destinazione, l’elemento in arrivo genera un errore: il file esistente non viene sostituito né rinominato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: scegli una cartella del fornitore che contenga un nome già usato su dosya. Prima dell’importazione, registra i dati di entrambi i file e confronta dimensioni o contenuto. Leggi il conteggio finale degli errori per il nome duplicato. Apri il file già presente su dosya e verifica che l’importazione non lo abbia modificato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa inizia con la scelta di una cartella del fornitore che contiene un nome già usato su dosya e termina con l’apertura del file esistente per verificare che l’importazione non lo abbia modificato. <a class="workflow-map-full" href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Presso il fornitore, scegli una cartella piccola con un file che ha lo stesso nome di uno presente anche nella radice dello spazio di lavoro su dosya o nella cartella di destinazione corrispondente.
2. Prima dell’importazione, registra dimensioni o contenuto di entrambe le versioni: lo stesso nome non basta a capire quale file sia già su dosya.
3. Scegli la cartella di prova con il nome di file duplicato, conferma il nome della radice di importazione e avvia il processo.
4. Controlla la notifica di completamento: un nome di file duplicato aumenta il conteggio degli errori anche quando altri elementi vengono importati.
5. Apri la cartella riutilizzata su dosya e confronta il file omonimo già presente con i dati registrati prima dell’importazione. Deve essere rimasto invariato.
6. Se entrambi i file devono coesistere nella stessa cartella su dosya, rinomina una delle due versioni prima di una seconda importazione dei soli elementi mancanti.

Durante la ricerca, dosya cerca una cartella attiva con lo stesso nome sotto la stessa cartella superiore e vi associa il relativo sottoalbero remoto. L’inserimento dei file segue la regola di unicità dei nomi nella destinazione. Una riga in conflitto causa un errore per l’elemento dopo il rilascio dello spazio riservato. Il sistema non aggiunge automaticamente il suffisso `(2)`.

## Risultato previsto

Il contenuto esistente rimane intatto, gli elementi senza conflitti vengono importati nella cartella creata o riutilizzata e il file duplicato viene conteggiato tra gli errori. Dopo una rinomina intenzionale, una nuova importazione può creare una riga separata senza sovrascrivere nessuna delle due versioni.

## Guide correlate

- [Collegare un account cloud](/integrations/connect-cloud-account)
- [Monitorare un’importazione](/integrations/import-progress)
