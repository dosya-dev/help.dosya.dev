---
{
  "articleId": "hc-wordpress-verify-backup",
  "locale": "it",
  "revision": 1,
  "title": "Verificare una copia di sicurezza WordPress completata",
  "summary": "Verifica che una copia WordPress sia completata localmente, distingui caricamento e verifica remota ed esegui un controllo facoltativo dell’integrità dei volumi locali.",
  "category": "integrations",
  "articleSlug": "wordpress-verify-backup",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Cli.php, apps/wordpress/src/Archive/VolumeReader.php, apps/api/src/pages/api/wp/backups/[id]/complete.ts, apps/wordpress/src/Wp/Admin/ListPayload.php. Il comportamento in produzione per “Verify a completed WordPress backup” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "wordpress verificare copia di sicurezza",
    "dettagli copie di sicurezza WordPress",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b4925cd8c4b95dbbbfc303d8ed6d7c8a470362a8bf135077b666b59a2962e6f7"
}
---
Archivio completato, caricamento riuscito e verifica remota sono tre stati distinti. Controlla prima le azioni disponibili sulla riga e l’indicatore di archiviazione, poi usa WP-CLI se devi convalidare i byte dei volumi locali.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la riga completata, gli indicatori remoti, il controllo dei volumi locali con wp dosya verify e una prova di ripristino su un sito sacrificabile." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano la riga completata, gli indicatori remoti, il controllo dei volumi locali con wp dosya verify e una prova di ripristino su un sito sacrificabile. <a class="workflow-map-full" href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri **dosya Backup → Copie di sicurezza** e individua la riga per ora di creazione, nota, tipo e contenuto. Una riga non riuscita non offre azioni Restore o Download e non è una copia di sicurezza completata.
2. Verifica la conferma locale: una normale riga completata elenca dimensione e download dei volumi e offre **Ripristina**. **Locale** significa che la copia esiste solo su questo server WordPress.
3. Leggi l’indicatore remoto. **dosya · uploading** indica che il caricamento non è terminato; **dosya · not verified** indica che il completamento è stato accettato ma dosya non ha confermato tutti i volumi; **dosya · verified** conferma la verifica remota.
4. Se hai accesso alla riga di comando, esegui `wp dosya list` per copiare l’ID esatto della copia, poi `wp dosya verify <backup-id>`. Il comando legge ogni volume locale e ne controlla SHA-256 e struttura dell’archivio.
5. Considera **N volumes verified.** solo una prova di integrità locale. **Volume N is missing or damaged.** identifica il primo volume locale non valido; non cambia l’indicatore remoto.
6. Per maggiore fiducia nel recupero, conserva la riga e le sue dipendenze ed esegui una prova controllata di ripristino su un’installazione sacrificabile. La verifica non dimostra che l’applicazione ripristinata funzioni correttamente.

Il completamento remoto convalida fino a 2.000 volumi e 2.000 riferimenti, verifica che i file siano attivi e nelle cartelle corrette, controlla le dimensioni e accetta riferimenti solo a copie caricate o verificate dello stesso sito.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Riferimento per verificare una copia WordPress completata: panoramica del plugin WordPress di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per verificare una copia WordPress completata: panoramica del plugin WordPress di dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

La copia ha una riga locale completata utilizzabile, uno stato remoto chiaramente identificato e, se hai usato WP-CLI, una conferma dell’integrità dei volumi locali. Sai se è solo locale, caricata ma in attesa di verifica o verificata da remoto.

## Guide correlate

- [Gestire le copie di sicurezza WordPress](/integrations/wordpress-backups)
- [Controllare lo stato delle copie di sicurezza](/integrations/wordpress-review-backup-status)
