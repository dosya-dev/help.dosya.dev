---
{
  "articleId": "hc-cloud-import-destination",
  "locale": "it",
  "revision": 1,
  "title": "Scegliere la destinazione dell’importazione dal cloud",
  "summary": "Verifica dove vengono importati i file nella versione attuale, scegli prima lo spazio di lavoro attivo e controlla la destinazione nella radice prima del trasferimento.",
  "category": "integrations",
  "articleSlug": "import-destination",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/imports/index.ts. Il comportamento in produzione di “Scegliere la destinazione dell’importazione dal cloud” non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress",
    "hc-import-google-drive",
    "hc-organize-files"
  ],
  "keywords": [
    "destinazione importazione",
    "cartella importazione dal cloud",
    "scegliere file da importare",
    "destinazione Google Drive",
    "destinazione OneDrive",
    "destinazione Dropbox",
    "integrazione archiviazione cloud",
    "assistenza dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "3305fdca181d23a54c24fccf72e766fbba780d7310bd44a8d5bb77591525d79d"
}
---
Le pagine di configurazione pubblicate di Google Drive, OneDrive e Dropbox passano attualmente `destFolderId=null`; il loro selettore importa quindi nella radice dello spazio di lavoro attivo. Il piè di pagina è il riferimento definitivo per la destinazione e riporta “Importazione in radice dello spazio di lavoro”.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/import-destination-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: passa allo spazio di lavoro dosya di destinazione prima di aprire l’importazione dal cloud. Verifica di essere membro e di avere il permesso di caricare. Controlla che il piè di pagina indichi l’importazione nella radice. Al termine, trova l’elemento importato nella radice dello spazio di lavoro attivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra come passare allo spazio di lavoro dosya di destinazione prima di aprire l’importazione dal cloud e trovare l’elemento importato nella radice dello spazio attivo al termine. <a class="workflow-map-full" href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. In dosya, passa allo spazio di lavoro che deve ricevere i file prima di aprire la pagina di integrazione del fornitore.
2. Verifica che il tuo ruolo consenta il caricamento: l’API rifiuta chi non è membro con **Not a member of this workspace** e chi non ha il permesso di caricare con **No upload permission**.
3. Scegli l’azione **Importa** dell’account, scegli un file o una cartella che hai esaminato e leggi il piè di pagina prima di procedere.
4. Verifica che il piè di pagina mostri il conteggio desiderato seguito dall’indicazione di importazione nella radice dello spazio di lavoro; fermati se ti aspettavi un selettore di sottocartelle.
5. Scegli **Importa** e attendi **Importazione avviata**: il processo registra lo spazio di lavoro e la radice come destinazione, con ID cartella nullo.
6. Al termine, apri la radice dello spazio di lavoro attivo e trova il file importato o la cartella selezionata al primo livello.

Il componente della finestra può accettare un ID cartella e l’API verifica che la destinazione sia attiva, ma nessuna pagina pubblicata dei fornitori ne fornisce attualmente uno. Non promettere una destinazione in una sottocartella sulla base del supporto del componente usato solo nei test. Se scegli una cartella remota, viene creata o riutilizzata nella radice dello spazio di lavoro e i suoi contenuti sono collocati al suo interno.

## Risultato previsto

L’importazione compare nella radice dello spazio di lavoro attivo. Un file remoto selezionato arriva direttamente lì; una cartella remota selezionata compare come cartella principale e i suoi contenuti vengono individuati in background.

## Guide correlate

- [Collegare un account cloud](/integrations/connect-cloud-account)
- [Monitorare l’avanzamento dell’importazione dal cloud](/integrations/import-progress)
- [Importare da Google Drive](/integrations/google-drive)
- [Organizzare i file dopo l’importazione](/files/organize-files)
