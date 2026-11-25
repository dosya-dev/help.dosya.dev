---
{
  "articleId": "hc-cloud-import-cancel-before-transfer",
  "locale": "it",
  "revision": 1,
  "title": "Annullare un’importazione dal cloud prima del trasferimento",
  "summary": "Esci dal selettore del fornitore prima che venga creato un processo, scopri cosa cancella Annulla e verifica che non sia iniziata la ricerca o il trasferimento dei file cloud.",
  "category": "integrations",
  "articleSlug": "cloud-import-cancel-before-transfer",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/stores/cloud-imports.ts, apps/api/src/pages/api/cloud/imports/index.ts. Il comportamento in produzione di “Annullare un’importazione dal cloud prima del trasferimento” non è stato provato; questa revisione attende la pubblicazione. Correzione circoscritta sul momento dell’invio verificata il 2026-10-22 rispetto a apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/stores/cloud-imports.ts e apps/api/src/pages/api/cloud/imports/index.ts: il server inserisce il processo prima di restituire il successo e il browser mostra la notifica di avvio solo dopo la risoluzione della promessa di creazione. L’assenza di notifica dopo l’invio non prova che il processo non esista. Verificate anche le etichette di importazione nelle tre pagine dei fornitori. La data lastReviewed dell’intero articolo resta invariata.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "annullare importazione dal cloud prima del trasferimento",
    "controlli del fornitore per importazione dal cloud",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "01c9b53253776c9319cec852b07e60555246f323cdc44b548ec2f576381c8d45"
}
---
Usa questa procedura solo se non hai ancora inviato la selezione nel selettore di importazione dal fornitore. Prima di inviare la richiesta con **Importa**, le righe spuntate esistono solo nello stato del browser. Il server può creare un processo prima che il browser mostri **Importazione avviata**, quindi la sola assenza della notifica non prova che non esista un processo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: verifica che non sia comparsa la notifica Import started e non inviare la richiesta. Scegli Cancel nel selettore senza premere Import mentre si chiude. Riaprilo e verifica Home e 0 selected. Se è comparso Import started, annulla il processo attivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa invita prima a verificare che non sia comparsa la notifica Import started e a non inviare la richiesta; indica infine di annullare il processo attivo se Import started è comparso. <a class="workflow-map-full" href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Prima di agire, verifica di non aver inviato la richiesta con **Importa** per questa selezione e che nessuna richiesta di avvio sia in corso. Un pulsante abilitato o l’assenza della notifica di avvio non provano da soli che una richiesta precedente non abbia creato un processo.
2. Nel selettore dell’importazione dal cloud annota eventuali nomi remoti che potrebbero servirti: la chiusura cancella il percorso di navigazione e le righe spuntate.
3. Scegli **Annulla** nel piè di pagina o chiudi la finestra, senza premere **Importa** durante la chiusura.
4. Riapri il selettore con il pulsante di importazione specifico della stessa pagina del fornitore e verifica che il percorso inizi da **Home** e che il conteggio sia zero (nell’immagine inglese `0 selected`).
5. Controlla la pagina del fornitore e la barra laterale Integrazioni: nessuna delle due dovrebbe mostrare un indicatore di ricerca o importazione in corso per la selezione abbandonata.
6. Se hai inviato la richiesta con **Importa**, visto **Importazione avviata** o non sai se la richiesta è stata accettata, aggiorna la pagina del fornitore e controlla i processi attivi e la destinazione prima di riprovare. Per un processo attivo usa la guida al suo annullamento; la chiusura del selettore non lo annulla.

Per una selezione non inviata, la chiusura del selettore non effettua chiamate API a `/api/cloud/imports`, quindi non crea cartelle, file, ricevute del processo o addebiti di archiviazione. Lo stato della selezione non inviata viene cancellato e non può essere recuperato: devi esplorare e spuntare di nuovo gli elementi remoti. **Annulla** nel piè di pagina è diverso da **Annulla** sulla scheda di avanzamento, che interrompe un processo sul server.

## Risultato previsto

Riaprendo il selettore compaiono **Home**, nessuna casella spuntata e conteggio zero (immagine inglese `0 selected`); non appare una nuova scheda di avanzamento né una notifica di importazione dal cloud completata. L’account del fornitore resta collegato: annullare la bozza non disconnette OAuth.

## Guide correlate

- [Collegare un account cloud](/integrations/connect-cloud-account)
- [Esplorare i file del fornitore](/integrations/cloud-import-browse-provider)
