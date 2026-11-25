---
{
  "articleId": "hc-wordpress-connect",
  "locale": "it",
  "revision": 1,
  "title": "Collegare un sito WordPress",
  "summary": "Collega dosya Backup da wp-admin, scegli uno spazio di lavoro consentito, approva il sito e verifica chiave limitata, cartella e stato delle copie.",
  "category": "integrations",
  "articleSlug": "wordpress-connect",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente esaminato il 2026-10-14; nessun sito di produzione collegato. Affermazioni controllate rispetto a apps/wordpress/README.md; apps/wordpress/src/Wp/Plugin.php; apps/wordpress/src/Wp/Connector.php; apps/wordpress/src/Wp/Admin/Connect.php; apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php; apps/web/src/pages/connect/wordpress.tsx; apps/api/src/lib/wp/connect.ts; apps/api/src/lib/plans.ts; apps/api/src/pages/api/wp/connect/authorize.ts; e apps/web/src/pages/connect/wordpress.test.tsx. I diagrammi descrivono controlli e risultati verificati, non una schermata di produzione.",
  "related": [
    "hc-cloud-import-connect",
    "hc-contact-support"
  ],
  "keywords": [
    "copia di sicurezza WordPress",
    "collegare WordPress",
    "integrazione WordPress",
    "caricamento file"
  ],
  "sourceRevision": 7,
  "sourceHash": "c0ec17ca9752810ab1a19dba869e4ed76a3b5d2fa929e85f9d12b00974169ce8"
}
---
Collega il plugin dosya Backup da WordPress, scegli dove conservare le copie fuori dal sito e approva una credenziale creata appositamente per quel sito. La connessione non richiede mai la password di amministratore WordPress.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" alt="Mappa di connessione WordPress dalla scheda dosya all’approvazione dello spazio di lavoro e allo stato Connected to dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Inizia nella schermata dosya Backup del sito, approva host e spazio di lavoro mostrati nel browser e torna alla scheda di connessione. <a class="workflow-map-full" href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di collegarti

- Il plugin richiede WordPress 6.0 o successivo, PHP 7.4 o successivo, PHP a 64 bit e MySQL o MariaDB tramite `mysqli`. Non richiede l’estensione ZIP di PHP.
- In un sito singolo, accedi con un ruolo che abbia la capacità WordPress `manage_options`. Su multisito usa un amministratore di rete con `manage_network_options`.
- L’account dosya che approva la richiesta deve essere membro senza limitazioni dello spazio scelto, con `create_folders` e `upload_files`. Un membro limitato a una cartella non può creare la cartella del sito nella radice dello spazio.
- I piani fissano limite di siti collegati e massimali di conservazione/protezione: Free 1 sito / 7 giorni / 24 ore; Starter 3 / 30 / 72; Plus 10 / 90 / 168; Pro 25 / 180 / 336; Business illimitati / 365 / 720. Sono limiti del piano, non impostazioni assegnate automaticamente. Le nuove connessioni partono attualmente da 7 giorni di conservazione e 24 ore di protezione, entro i limiti del piano effettivo. Controlla **Retention** e **Protection** del sito collegato per i valori effettivi.

## Passaggi

1. In wp-admin apri **dosya Backup**, scegli la scheda **dosya** e premi **Connect to dosya**.
2. Se dosya richiede l’accesso, completalo nello stesso browser. Non riutilizzare un URL di connessione salvato: WordPress conserva la richiesta in attesa per 15 minuti e il codice di approvazione monouso dura 5 minuti.
3. In **Collega _host_ a dosya**, confronta nome e host con l’installazione WordPress da cui hai iniziato.
4. In **Salva le copie di sicurezza nello spazio di lavoro**, scegli lo spazio di lavoro previsto. La pagina mostra numero di siti, giorni di conservazione e ore di immutabilità del piano.
5. Premi **Consenti**. dosya crea `WordPress Backups/<site name> (<host>)`; se il nome esiste, usa `(2)`, `(3)` o un altro suffisso disponibile.
6. Quando il browser torna a wp-admin, cerca **Connected to dosya**. Controlla account, spazio di lavoro, **Folder**, **Retention** e **Protection** prima di eseguire una copia di sicurezza.

La chiave emessa può scrivere nella cartella delle copie di sicurezza del sito e registrarne le copie. Non può esplorare il resto dello spazio di lavoro, sovrascrivere una copia o eliminarne una protetta.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Pagina Zapier di dosya, distinta da WordPress, che crea la propria chiave con Allow invece di incollare una chiave API." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Altre integrazioni possono richiedere una chiave API; WordPress usa l’approvazione dedicata <strong>Connect to dosya</strong> e non dovrebbe ricevere una chiave con accesso completo creata manualmente. <a href="/screenshots/zapier-setup-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La scheda wp-admin indica **Connected to dosya**, identifica spazio e cartella scelti e offre **Open in dosya ↗** e **Disconnect**. Una prima copia può ora restare sul server ed essere caricata anche nella cartella mostrata.

## Se la connessione non riesce

- **Your plan's connected site limit is reached.** Scollega un sito inutilizzato o scegli un piano con limite superiore.
- **You don't have permission to back up a site into this workspace.** Chiedi a un amministratore dello spazio i permessi di creazione cartelle e caricamento, oppure scegli uno spazio in cui li possiedi già.
- **This connect link expired or was already used. Start again.** Torna alla scheda **dosya** del plugin e avvia una nuova richiesta.
- **This connect link does not match the request this site started. Start again.** Usa la stessa sessione wp-admin e la scheda più recente; lo stato appartiene a una sola richiesta.
- **The site's folder in dosya no longer exists. Connect the site again.** Una nuova approvazione crea una nuova cartella e chiave limitata; non ripristina la cartella eliminata.
- **Connecting was cancelled. Nothing was changed.** Ricomincia solo quando sei pronto ad approvare sito e spazio di lavoro indicati.

## Guide correlate

- [Collegare un account cloud](/integrations/connect-cloud-account)
- [Contattare l’assistenza](/troubleshooting/contact-support)
