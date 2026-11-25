---
{
  "articleId": "hc-zapier-refresh-trigger-sample",
  "locale": "it",
  "revision": 1,
  "title": "Aggiornare un campione dell’evento dosya in Zapier",
  "summary": "Crea un campione aggiornato di un file dosya per Zapier, scopri i limiti della scansione dello spazio di lavoro e associa di nuovo i campi senza cambiare l’ambito dell’evento attivo.",
  "category": "integrations",
  "articleSlug": "zapier-refresh-trigger-sample",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/zapier/src/triggers/new-file.js, apps/zapier/src/lib/file-row.js, apps/zapier/src/lib/samples.js, apps/zapier/test/triggers.new-file.test.js. Il comportamento in produzione per “Refresh a Dosya trigger sample in Zapier” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "zapier aggiornare campione evento di attivazione",
    "affidabilità dei flussi Zapier",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "6480726b7314009d8e3d228d5c9781777decc6ec4f24a2a93f7757440776d50a"
}
---
Il test di **New File** carica righe di file recenti; non attende la consegna di un webhook né esamina uno spazio di lavoro senza limiti. Il caricamento controlla prima la radice, poi un numero limitato di cartelle e restituisce gli stessi campi degli eventi attivi.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano lo spazio di lavoro invariato per l’evento, un campione univoco nella radice, la scelta del file aggiornato e la verifica del suo File ID in un’azione associata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano lo spazio di lavoro invariato per l’evento, un campione univoco nella radice, la scelta del file aggiornato e la verifica del suo File ID in un’azione associata. <a class="workflow-map-full" href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Verifica che lo Zap usi **New File** di dosya e il valore **Spazio di lavoro** desiderato. Aggiornare un campione non cambia lo spazio di lavoro salvato né ricrea da solo il webhook attivo.
2. Se possibile, crea un piccolo file dal nome univoco nella radice dello spazio di lavoro. La radice viene controllata per prima ed è la posizione più affidabile per un campione in uno spazio con molte cartelle.
3. Se il file deve essere in una cartella, inseriscilo in una che probabilmente apparirà presto nell’albero dello spazio di lavoro. Il campionamento controlla al massimo 12 cartelle e si ferma dopo circa 25 righe raccolte.
4. Esegui di nuovo il test dell’evento di attivazione in Zapier. Il caricamento richiede fino ai 100 file più recenti per ogni posizione esaminata e associa il vero `current_version`, senza assegnare sempre la versione 1 ai campioni.
5. Scegli il campione con il nuovo nome e associa di nuovo i campi successivi se il loro schema non era aggiornato. Controlla `file_id`, `folder_id` e `version`; un file nella radice ha correttamente `folder_id: null`.
6. Pubblica solo dopo che un test successivo usa il File ID aggiornato. Elimina il file di prova più tardi solo se nessun passaggio pubblicato dipende ancora da esso come input fisso.

Se il nuovo file è assente, il caricamento limitato potrebbe non aver raggiunto la sua cartella. Sposta un campione sacrificabile nella radice dello spazio di lavoro invece di creare ripetutamente file ovunque.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Riferimento per aggiornare un campione dell’evento dosya in Zapier: panoramica dell’integrazione Zapier di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per aggiornare un campione dell’evento dosya in Zapier: panoramica dell’integrazione Zapier di dosya. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

L’editor mostra un campione dosya aggiornato e identificabile con le stesse chiavi fornite da un evento attivo. Cartella e versione del campione sono corrette e l’evento attivo resta limitato allo spazio di lavoro scelto in precedenza.

## Guide correlate

- [Collegare dosya a Zapier](/integrations/zapier)
- [Risolvere i problemi di Zapier](/troubleshooting/zapier)
