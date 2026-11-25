---
{
  "articleId": "hc-cloud-import-disconnect",
  "locale": "it",
  "revision": 1,
  "title": "Scollegare un account di importazione dal cloud",
  "summary": "Rimuovi un account cloud collegato senza confondere la rimozione del token con il ripristino dello stato precedente; proteggi i trasferimenti attivi completandoli o annullandoli prima.",
  "category": "integrations",
  "articleSlug": "disconnect-cloud-account",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/api/src/pages/api/cloud/accounts/[id].ts, apps/api/migrations/0148_control_plane_fks_to_object_tables.sql. Il comportamento in produzione di “Scollegare un account di importazione dal cloud” non è stato provato; questa revisione attende la pubblicazione. Correzione circoscritta verificata il 2026-10-23 rispetto a apps/api/src/pages/api/cloud/accounts/[id].ts e apps/api/migrations/0148_control_plane_fks_to_object_tables.sql: la rimozione dell’account collegato e quella a cascata di processi ed elementi sono esplicitamente indicate come risultato di uno scollegamento riuscito. La data di revisione dell’intero articolo e le immagini mantengono l’ambito originale. Nessuna azione in produzione.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress",
    "hc-import-google-drive",
    "hc-sessions"
  ],
  "keywords": [
    "scollegare Google Drive",
    "scollegare OneDrive",
    "scollegare Dropbox",
    "rimuovere account cloud",
    "revocare accesso importazione",
    "account collegati",
    "archiviazione cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "2586853984daea0c48a1bd3ce9abb6e23ded9390ea8dd67233b5eefe87b03704"
}
---
Con **Scollega** rimuovi subito l’account collegato al servizio cloud, senza una richiesta di conferma. I processi di importazione associati vengono eliminati a cascata, quindi completa o annulla quelli attivi prima di scollegare l’account.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" alt="Mappa in quattro passaggi: cerca un’importazione attiva associata all’email dell’account. Completa o annulla il processo e attendi la notifica finale. Scegli Disconnect una sola volta e attendi mentre il pulsante è disabilitato. Verifica che appaia Account disconnected e che la riga dell’account scompaia." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra come cercare un’importazione attiva associata all’email dell’account e verificare che appaia Account disconnected e che la riga dell’account scompaia. <a class="workflow-map-full" href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Controlla in **File** e nella pagina del fornitore se è presente una scheda di importazione attiva associata all’email dell’account da rimuovere.
2. Lascia terminare il processo oppure scegli **Annulla** sulla scheda di avanzamento e attendi la notifica **Importazione annullata**.
3. Apri **Impostazioni → Integrazioni**, trova il gruppo Google Drive, OneDrive o Dropbox e verifica l’email completa.
4. Scegli **Scollega** una sola volta sulla riga dell’account. Durante la richiesta, il pulsante mostra un indicatore di caricamento ed è disabilitato.
5. Verifica che appaia la notifica **Account scollegato** con **L’account è stato rimosso.** e che la riga scompaia.
6. Apri un file già importato, poi visita separatamente le impostazioni di sicurezza del fornitore se vuoi revocare anche lì l’autorizzazione concessa all’app dosya.

Se non è possibile scollegare l’account, dosya mostra **Impossibile scollegare.** e il messaggio API oppure **Impossibile scollegare l’account.** Il server restituisce **Account not found** per un ID obsoleto o che non appartiene all’utente. Dopo uno scollegamento riuscito, i file già importati rimangono normali oggetti dosya; l’account collegato, le righe dei processi di importazione e i record degli elementi incompleti vengono rimossi.

## Risultato previsto

L’email del fornitore selezionata non compare più nelle impostazioni e nella pagina del fornitore. Le copie esistenti restano leggibili e per una nuova importazione dovrai ricollegare un account.

## Guide correlate

- [Collegare un account cloud](/integrations/connect-cloud-account)
- [Monitorare un’importazione](/integrations/import-progress)
- [Importare da Google Drive](/integrations/google-drive)
- [Controllare le sessioni dosya attive](/account/sessions)
