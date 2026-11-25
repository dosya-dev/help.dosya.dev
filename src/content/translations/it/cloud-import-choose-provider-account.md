---
{
  "articleId": "hc-cloud-import-choose-provider-account",
  "locale": "it",
  "revision": 1,
  "title": "Scegliere l’account corretto del fornitore cloud",
  "summary": "Identifica l’account collegato dall’email del fornitore, cambia account senza mantenere lo stato precedente e conferma l’origine desiderata prima di importare.",
  "category": "integrations",
  "articleSlug": "cloud-import-choose-provider-account",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/api/cloud-import.ts, apps/api/src/pages/api/cloud/accounts/index.ts. Il comportamento in produzione di “Scegliere l’account corretto del fornitore cloud” non è stato provato; questa revisione attende la pubblicazione. Nuova verifica circoscritta delle etichette di importazione il 2026-10-22 rispetto a apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx e apps/web/src/components/cloud-import/connected-accounts-card.tsx: le pagine dei fornitori usano etichette specifiche; le righe account usano Import. La data lastReviewed dell’intero articolo resta invariata.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "importazione dal cloud scegliere account fornitore",
    "controlli del fornitore per importazione dal cloud",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "c85a235d2f45d78181b51de580f78fa9146a2bbe942fbdcfbb9fc248f68ff8ce"
}
---
dosya salva ogni account Google Drive, OneDrive o Dropbox collegato in una riga separata. Il selettore mostra le email tra cui scegliere solo quando è collegato più di un account per quel fornitore.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: controlla Connected accounts e identifica l’email del fornitore desiderata. Scegli la stessa email nel selettore account. Verifica il ritorno a Home e la cancellazione delle selezioni precedenti. Avvia l’importazione e controlla che la ricevuta riporti l’email verificata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa inizia con il controllo di Connected accounts e dell’email del fornitore desiderata; termina avviando l’importazione e verificando che la ricevuta riporti la stessa email. <a class="workflow-map-full" href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Apri la pagina di configurazione del fornitore e controlla **Account collegati**, dove ogni riga mostra l’email del fornitore e il tempo trascorso dalla connessione.
2. Quando disponibile, usa **Importa** nella riga desiderata: l’ID di quell’account è preselezionato nel selettore.
3. Se hai usato il pulsante generale di importazione della pagina del fornitore invece di **Importa** nella riga dell’account, scegli l’email corrispondente nel selettore account.
4. Dopo il cambio, verifica che il percorso di navigazione sia tornato a **Home**, che l’elenco sia stato ricaricato e che il conteggio si sia azzerato, senza conservare gli ID delle cartelle dell’altro account.
5. Nell’account del fornitore scelto, esplora le cartelle fino a trovare una cartella o un nome file che permetta di identificare l’account, poi scegli solo le radici necessarie da importare.
6. Scegli **Importa** e verifica che la notifica **Importazione avviata** riporti **Da** seguito dalla stessa email controllata.

Il nome dell’account fornito dal fornitore viene salvato, ma la schermata di selezione attuale usa `account_email`: usa quell’email per identificare l’account. Gli account sono associati all’utente, non allo spazio di lavoro; l’importazione viene invece scritta nello spazio attivo in dosya. Cambiare account cancella il percorso e le selezioni precedenti.

## Risultato previsto

L’email di origine nella notifica di avvio e nella scheda di avanzamento corrisponde all’account scelto nella pagina di integrazione. I nomi nel servizio remoto provengono da quell’account e le selezioni di altri account collegati vengono cancellate al cambio.

## Guide correlate

- [Collegare un account cloud](/integrations/connect-cloud-account)
- [Esplorare i file del fornitore](/integrations/cloud-import-browse-provider)
