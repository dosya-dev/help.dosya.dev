---
{
  "articleId": "hc-wordpress-copy-detected-warning",
  "locale": "it",
  "revision": 1,
  "title": "Rispondere a un avviso di copia WordPress rilevata",
  "summary": "Risolvi un avviso di copia WordPress rilevata identificando il clone, fermando le nuove copie di sicurezza e collegando l'installazione che deve continuare.",
  "category": "integrations",
  "articleSlug": "wordpress-copy-detected-warning",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/api/src/pages/api/wp/sites/[id]/heartbeat.ts, apps/api/src/pages/api/wp/backups/index.ts, apps/wordpress/src/Wp/Connector.php, apps/web/src/pages/integrations/wordpress.tsx, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php. Il comportamento in produzione per “Rispondere a un avviso di copia WordPress rilevata” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "avviso copia WordPress rilevata",
    "dettagli copia di sicurezza WordPress",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "292a0612b7b9bf3f6210f9109ce9189ea92ac26f0dffb307a435c4beaf64c7a9"
}
---
dosya identifica un'installazione WordPress tramite un'impronta memorizzata. Se la stessa credenziale segnala un URL del sito o della pagina iniziale diverso, il servizio contrassegna la connessione **Rilevata una copia, controlla il sito** per impedire che un clone scriva senza avviso nella catena di copie di sicurezza del sito originale.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano come annotare la riga della copia rilevata, distinguere originale e clone, disconnettere la credenziale copiata e verificare una cartella separata per il sito desiderato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano come annotare la riga della copia rilevata, distinguere originale e clone, disconnettere la credenziale copiata e verificare una cartella separata per il sito desiderato. <a class="workflow-map-full" href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. In dosya apri **Integrazioni → WordPress** e individua la riga **Rilevata una copia, controlla il sito**. Annota nome del sito, URL, spazio di lavoro e ultima copia di sicurezza prima di modificare una delle installazioni.
2. Verifica se l'URL è cambiato per una migrazione intenzionale, un clone di staging o una copia inattesa del database. Non lasciare che entrambe le installazioni conservino la stessa chiave del sito.
3. Metti in pausa le copie di sicurezza pianificate sulla copia che non deve possedere la connessione. Un sito sospettato di essere un clone può segnalare lo stato e completare una copia già in corso, ma l'API rifiuta ogni nuova registrazione di copie.
4. Nell'installazione che deve continuare, apri **dosya Backup → dosya** e disconnetti la credenziale copiata se ancora leggibile. Le copie di sicurezza memorizzate su dosya vengono conservate.
5. Scegli **Connect again**, approva lo spazio di lavoro desiderato e lascia che il flusso crei una nuova connessione con accesso limitato. La riconnessione può creare una nuova cartella del sito con suffisso; non unisce la vecchia catena.
6. Esegui una copia manuale dall'installazione desiderata. Verifica la nuova riga del sito e la cartella, poi conserva o rimuovi separatamente la vecchia connessione solo dopo aver confermato la nuova copia.

Un avviso di copia tutela l'identità della credenziale e non prova una compromissione. Se la copia era inattesa, conserva entrambi gli URL e gli orari degli ultimi successi.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Riferimento per “Rispondere a un avviso di copia WordPress rilevata”: panoramica del plugin WordPress di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Rispondere a un avviso di copia WordPress rilevata”: panoramica del plugin WordPress di dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Solo l'installazione WordPress desiderata può registrare nuove copie di sicurezza con la sua nuova credenziale. Le copie remote precedenti restano nella cartella originale e la nuova connessione avvia una propria catena, senza aggiungere senza avviso i dati del clone al vecchio record.

## Guide correlate

- [Gestire le copie di sicurezza WordPress](/integrations/wordpress-backups)
- [Controllare lo stato delle copie di sicurezza](/integrations/wordpress-review-backup-status)
