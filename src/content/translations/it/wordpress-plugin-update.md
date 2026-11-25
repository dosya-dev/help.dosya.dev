---
{
  "articleId": "hc-wordpress-plugin-update",
  "locale": "it",
  "revision": 1,
  "title": "Aggiornare il plugin WordPress di dosya",
  "summary": "Aggiorna il plugin WordPress di dosya, verifica che l'aggiornamento del database sia completato e prova la pianificazione e la connessione allo spazio di lavoro conservate.",
  "category": "integrations",
  "articleSlug": "wordpress-plugin-update",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/wordpress/dosya-backup.php, apps/wordpress/src/Wp/Plugin.php, apps/wordpress/src/Wp/SettingsSchema.php, apps/wordpress/readme.txt, apps/web/src/pages/integrations/wordpress.tsx. Il comportamento in produzione per “Aggiornare il plugin WordPress di dosya” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "aggiornamento plugin WordPress",
    "problemi copia di sicurezza WordPress",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "08b723e6491dbd3ca8bd029508f91a3bec9a407503bdf612cbe1bb2d2af65ae6"
}
---
La versione attuale nel repository si identifica come dosya Backup 0.3.0. Al cambio di versione, il plugin installa o aggiorna la tabella delle attività e conserva le impostazioni; un sito senza impostazioni salvate mantiene la pianificazione automatica disattivata, senza ricevere copie giornaliere inattese.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano i dati di impostazioni e connessione, l'installazione del pacchetto ufficiale, il controllo di pianificazione e spazio di lavoro conservati e una copia di sicurezza di prova del database completata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano i dati di impostazioni e connessione, l'installazione del pacchetto ufficiale, il controllo di pianificazione e spazio di lavoro conservati e una copia di sicurezza di prova del database completata. <a class="workflow-map-full" href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Prima di aggiornare, apri **dosya Backup → Schedule** e annota pianificazione, ora, numero di copie locali da conservare, esclusioni, scelta della copia di sicurezza e opzioni email. Annota lo spazio di lavoro e la cartella collegati dalla scheda **dosya**.
2. Verifica che il server soddisfi ancora i requisiti WordPress 6.0+, PHP 7.4+, PHP a 64 bit e MySQL o MariaDB. Crea una copia di sicurezza utilizzabile del sito prima di modificare il codice del plugin.
3. Usa **Plugins → Add New → Upload Plugin** con il pacchetto ufficiale `dosya-backup.zip`, oppure il normale comando di aggiornamento WordPress quando viene offerto lo stesso pacchetto. Non eliminare i dati del plugin per aggiornarlo.
4. Distingui l'attivazione da una successiva migrazione di versione. Gli errori di attivazione, inclusi PHP non a 64 bit quando `PHP_INT_SIZE < 8`, supporto database non disponibile o installazione della tabella delle attività, disattivano il plugin e si fermano con `wp_die`. Durante la normale inizializzazione `plugins_loaded`, un errore della tabella nella migrazione registra invece un errore di inizializzazione e lascia il plugin inattivo per quella richiesta.
5. Riapri **dosya Backup** e verifica pianificazione e connessione salvate. Se compare **Connection to dosya lost**, riconnetti invece di incollare o copiare la chiave del sito.
6. Esegui una copia di sicurezza manuale del database, poi esamina il contrassegno finale e il log. La prova verifica l'accesso alla tabella delle attività, la creazione dell'archivio e la credenziale remota esistente con dati limitati.

La disattivazione rimuove gli hook di Action Scheduler pianificati e in coda: non lasciare il plugin inattivo se sono previste copie di sicurezza automatiche. L'aggiornamento non verifica che una vecchia copia sia ripristinabile; conserva quella precedente.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Riferimento per “Aggiornare il plugin WordPress di dosya”: panoramica del plugin WordPress di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Aggiornare il plugin WordPress di dosya”: panoramica del plugin WordPress di dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il plugin aggiornato si carica, conserva la configurazione salvata desiderata e completa una copia di sicurezza controllata. La migrazione registra la nuova versione del database del plugin solo dopo la riuscita dell'installazione della tabella delle attività.

## Guide correlate

- [Collegare WordPress](/integrations/wordpress-connect)
- [Gestire le copie di sicurezza](/integrations/wordpress-backups)
