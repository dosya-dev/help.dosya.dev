---
{
  "articleId": "hc-cloud-import-connect",
  "locale": "it",
  "revision": 1,
  "title": "Collegare un account cloud per importare",
  "summary": "Collega Google Drive, OneDrive o Dropbox tramite la procedura OAuth disponibile, verifica l’identità restituita e risolvi gli specifici errori di callback.",
  "category": "integrations",
  "articleSlug": "connect-cloud-account",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/cloud-connect-notice.tsx, apps/api/src/pages/api/cloud/connect/[provider].ts, apps/api/src/pages/api/cloud/callback/[provider].ts, apps/api/src/pages/api/cloud/providers.ts. Il comportamento in produzione di “Collegare un account cloud per importare” non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-import-google-drive",
    "hc-import-onedrive",
    "hc-import-dropbox",
    "hc-cloud-import-disconnect"
  ],
  "keywords": [
    "collegare account cloud",
    "connessione Google Drive",
    "connessione OneDrive",
    "connessione Dropbox",
    "importazione OAuth",
    "account collegati",
    "trasferimento file"
  ],
  "sourceRevision": 6,
  "sourceHash": "e79c134b45df8f4ccaa4195a007bda1f9bdb028a93b89367ea66e6dc0eff2a19"
}
---
Collega l’account dalla pagina delle integrazioni di dosya: il server potrà creare una richiesta OAuth firmata e legata alla sessione. Il fornitore concede l’accesso in lettura per l’importazione; dosya non chiede mai di incollare password o token di accesso del fornitore.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" alt="Mappa in quattro passaggi: scegli Connect account per il fornitore cloud desiderato. Verifica l’email e l’accesso in lettura richiesto prima di autorizzare. Controlla che la stessa email compaia in Connected accounts. Apri Import per quell’account e verifica che il selettore mostri un elemento noto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa inizia con la scelta di Connect account per il fornitore cloud desiderato e termina aprendo Import per quell’account e verificando che il selettore mostri un elemento noto. <a class="workflow-map-full" href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Accedi a dosya nel browser, apri **Integrazioni** e scegli **Collega un account** per un fornitore configurato.
2. Nella schermata di consenso di Google Drive, OneDrive o Dropbox, verifica l’email dell’account attivo e l’accesso in lettura richiesto prima di autorizzare dosya.
3. Torna alla pagina di configurazione del fornitore e cerca l’email in **Account collegati**; la presenza dell’account conferma che il collegamento è riuscito.
4. Se la pagina indica che il collegamento è stato annullato, il tentativo di accesso è scaduto, il fornitore non ha accettato l’accesso o il salvataggio non è riuscito, avvia un nuovo collegamento da dosya.
5. Scegli **Importa** accanto al nuovo account, cerca un file o una cartella innocui e verifica che il selettore li mostri.
6. Chiudi il selettore senza importare se era solo una prova di connessione, oppure scegli contenuti verificati e prosegui con la guida all’importazione.

Sono elencati solo i fornitori configurati nell’API distribuita; quelli registrati sono Google Drive, OneDrive e Dropbox. Lo stato OAuth è monouso e legato alla sessione dell’utente autenticato. Un collegamento appartiene all’utente dosya e può essere usato in seguito per importare in uno spazio di lavoro in cui l’utente dispone del permesso `upload_files`.

## Risultato previsto

Nella pagina del fornitore, **Account collegati** mostra una riga con l’email autorizzata e il tempo trascorso dalla connessione; scegli **Importa** in quella riga per aprire la radice remota. La pagina rimuove i parametri di query dopo averli letti, quindi aggiornandola non vedrai di nuovo una vecchia notifica.

## Guide correlate

- [Importare da Google Drive](/integrations/google-drive)
- [Importare da OneDrive](/integrations/onedrive)
- [Importare da Dropbox](/integrations/dropbox)
- [Scollegare un account di importazione dal cloud](/integrations/disconnect-cloud-account)
