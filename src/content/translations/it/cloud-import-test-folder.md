---
{
  "articleId": "hc-cloud-import-test-folder",
  "locale": "it",
  "revision": 1,
  "title": "Importare una cartella del fornitore come prova",
  "summary": "Importa una cartella del fornitore con una prova a basso rischio. Verifica ricerca ricorsiva, conversione, permessi e regole di destinazione prima di uno spostamento più ampio.",
  "category": "integrations",
  "articleSlug": "cloud-import-test-folder",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts. Il comportamento in produzione di “Importare una cartella del fornitore come prova” non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "cartella di prova importazione dal cloud",
    "controlli del fornitore per importazione dal cloud",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b8de872ee1b772b52d24a329979fcae1d6549c8442a2b8b26e6dc202bf949a9b"
}
---
Una cartella di prova utile contiene pochi file comuni di piccole dimensioni, una sottocartella e, se pertinente, un documento nativo del fornitore. Le importazioni disponibili dai fornitori puntano alla radice dello spazio di lavoro attivo: assegna alla cartella di prova un nome univoco.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: scegli una piccola cartella non riservata del fornitore con un numero noto di elementi. Passa allo spazio di lavoro di destinazione e verifica il permesso di caricamento. Scegli la radice della cartella e verifica 1 selected e workspace root. Esplora la copia su dosya e apri file rappresentativi prima di procedere su scala maggiore." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa inizia scegliendo una piccola cartella non riservata del fornitore con un numero noto di elementi e termina esplorando la copia su dosya e aprendo file rappresentativi prima di procedere su scala maggiore. <a class="workflow-map-full" href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Crea o scegli una cartella non riservata del fornitore con nome univoco e numero noto di elementi diretti. Scegli un totale abbastanza piccolo da poterlo controllare a mano.
2. Passa allo spazio di lavoro desiderato su dosya e verifica che il tuo ruolo abbia il permesso `upload_files` richiesto dalle importazioni dal cloud.
3. Apri l’account corrispondente del fornitore, esamina la cartella di prova e annota ogni dicitura di conversione o riga **Impossibile importare.**
4. Torna alla cartella superiore, seleziona la cartella di prova stessa, conferma `1 selected — importing into workspace root` e scegli **Importa**.
5. Osserva la ricerca finché non passa da **Preparing import** al trasferimento, poi conserva i conteggi finali degli elementi completati, saltati e con errori nella notifica.
6. Apri la nuova cartella principale su dosya, esplora il ramo annidato e scarica o visualizza in anteprima ogni file rappresentativo prima di procedere su scala maggiore.

La ricerca ricorsiva conserva la gerarchia remota creando o riutilizzando cartelle con lo stesso nome. Gli oggetti non supportati del fornitore vengono saltati; ai documenti nativi esportati viene aggiunta l’estensione Office o PDF mostrata. Le regole dello spazio di lavoro su estensioni, dimensione per file e spazio disponibile valgono per ogni file trovato.

## Risultato previsto

La cartella di prova con nome univoco compare nella radice dello spazio di lavoro attivo, la gerarchia interna è intatta e ogni campione supportato si apre. La causa di ogni elemento saltato o con errore è chiarita prima di un’importazione più ampia.

## Guide correlate

- [Collegare un account cloud](/integrations/connect-cloud-account)
- [Esplorare i file del fornitore](/integrations/cloud-import-browse-provider)
