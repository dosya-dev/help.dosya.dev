---
{
  "articleId": "hc-cloud-import-disconnect-after-verify",
  "locale": "it",
  "revision": 1,
  "title": "Scollegare un account cloud dopo la verifica",
  "summary": "Verifica il risultato dell’importazione prima di rimuovere l’accesso al fornitore, poi scollega l’account. Le copie complete su dosya e lo spazio che occupano resteranno invariati.",
  "category": "integrations",
  "articleSlug": "cloud-import-disconnect-after-verify",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/api/src/pages/api/cloud/accounts/[id].ts, apps/api/migrations/0148_control_plane_fks_to_object_tables.sql. Il comportamento in produzione di “Scollegare un account cloud dopo la verifica” non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "scollegare account dopo la verifica dell’importazione dal cloud",
    "verifica risultato importazione dal cloud",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "24daef95b7f68269f789b8eadabed262a3eb9108bb0c219c8c16a710634c021c"
}
---
Scollega l’account solo dopo aver ricevuto una notifica finale e aver aperto risultati rappresentativi. Quando elimini un account collegato, vengono eliminati anche i relativi record di importazione: perdi quindi la ricevuta sul server e il lavoro incompleto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: attendi il risultato finale dell’importazione senza scollegare un trasferimento in corso. Verifica i nomi delle cartelle, i conteggi e un file prima di scollegare l’account. Apri Settings e identifica l’indirizzo email esatto dell’account del fornitore. Riapri la copia verificata su dosya dopo aver rimosso l’account." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra come attendere il risultato finale senza scollegare un trasferimento in corso e riaprire la copia verificata su dosya dopo aver rimosso l’account. <a class="workflow-map-full" href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Attendi **Importazione completata**, **Impossibile completare l’importazione.** o **Importazione annullata**; non scollegare l’account mentre una scheda di avanzamento indica che l’importazione è in preparazione o in corso.
2. Apri la cartella principale dello spazio di lavoro dell’importazione dal cloud; confronta le cartelle principali previste, i nomi dei file e il contenuto di un file con quelli dell’origine presso il fornitore.
3. Risolvi le omissioni, gli errori dovuti a nomi duplicati e i rifiuti dovuti alle regole prima di rimuovere l’account del fornitore, necessario per esplorare di nuovo i contenuti.
4. Apri **Impostazioni → Integrazioni**, individua il gruppo del fornitore e identifica l’indirizzo email esatto dell’account usato per l’importazione.
5. Scegli **Scollega** su quella riga e attendi **Account scollegato — L’account è stato rimosso.**
6. Torna a File e riapri il file verificato, confermando che la copia su dosya resta indipendente dalla connessione al fornitore.

Uno scollegamento avviato dall’utente elimina account e token salvati da dosya senza inviare una notifica di scollegamento involontario. Non elimina i file completati, non restituisce lo spazio che occupano e non rimuove l’autorizzazione dell’app dal pannello di sicurezza del fornitore. Ricollega l’account se serve un’altra importazione.

## Risultato previsto

L’indirizzo email scelto scompare da **Account collegati** e non puoi più esplorare i contenuti dalla relativa riga. I file completati in precedenza su dosya continuano ad aprirsi. Dopo la rimozione dell’account, la cronologia dei vecchi processi di importazione non è più disponibile.

## Guide correlate

- [Monitorare l’avanzamento dell’importazione](/integrations/import-progress)
- [Verificare la struttura delle cartelle](/integrations/cloud-import-verify-folders)
