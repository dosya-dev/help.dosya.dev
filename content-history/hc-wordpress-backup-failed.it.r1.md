---
{
  "articleId": "hc-wordpress-backup-failed",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere un errore della copia di sicurezza WordPress",
  "summary": "Leggi l'errore esatto della copia di sicurezza WordPress, distingui una copia locale da un caricamento cloud non riuscito, correggi la causa e riprova con lo stesso ambito.",
  "category": "integrations",
  "articleSlug": "wordpress-backup-failed",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php, apps/wordpress/src/Wp/Admin/ListPayload.php, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Remote/RemoteStage.php, apps/wordpress/assets/js/api.js. Il comportamento in produzione per “Risolvere un errore della copia di sicurezza WordPress” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "copia di sicurezza WordPress non riuscita",
    "problemi copia di sicurezza WordPress",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "287526476d58e2169d2470738b745374ea65f59f6553c4c044a582651834684d"
}
---
Un'esecuzione non riuscita può fermarsi prima che esista una copia di sicurezza utilizzabile, oppure completare l'archivio locale e fallire solo nell'invio a dosya. La scheda di stato Backups e i contrassegni distinguono i casi: conserva il testo dell'errore prima di riprovare.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano il titolo dell'errore, la classificazione con View log, la correzione conservando l'ultima copia valida e un nuovo tentativo completato nello stesso ambito." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano il titolo dell'errore, la classificazione con View log, la correzione conservando l'ultima copia valida e un nuovo tentativo completato nello stesso ambito. <a class="workflow-map-full" href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. In wp-admin di WordPress, apri **dosya Backup → Copie di sicurezza**. Serve un amministratore su un sito singolo o un amministratore di rete su multisito; gli altri ruoli non possono avviare o esaminare attività.
2. Leggi il titolo dello stato e scegli **View log**. Annota ora della copia di sicurezza, ambito richiesto ed errore esatto. Una riga **Failed · …** non ha un archivio ripristinabile; **dosya · upload failed** indica che l'archivio locale esiste e che è fallita solo la copia esterna.
3. Risolvi la causa indicata prima di riprovare. Libera spazio su disco per errori dell'archivio, ripristina HTTPS in uscita per errori dosya oppure riconnetti se la scheda dosya indica **Connection to dosya lost** o **This site was disconnected from dosya.dev**.
4. Se lo spazio è quasi esaurito, controlla prima esclusioni o capacità. Il plugin avvisa al 90% di utilizzo; quando è pieno, il caricamento successivo viene saltato e la copia rimane solo su questo server.
5. Scegli **Retry now** una volta. La scheda di stato ripete l'ambito `full`, `db` o `files` dell'esecuzione non riuscita; non cambia automaticamente i contenuti richiesti.
6. Tieni aperta la pagina durante l'avanzamento. Le richieste controllano lo stato circa ogni 300 ms, rallentano a 3 secondi quando il sistema è occupato e riprovano una connessione interrotta dopo 1, 3 e poi 10 secondi prima di mostrare un errore.

Non eliminare l'ultima copia di sicurezza valida mentre analizzi l'errore. Le cartelle di lavoro incomplete più vecchie di 24 ore possono essere ripulite, ma le copie locali completate seguono l'impostazione separata **Keep on this server**.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Riferimento per “Risolvere un errore della copia di sicurezza WordPress”: panoramica del plugin WordPress di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Risolvere un errore della copia di sicurezza WordPress”: panoramica del plugin WordPress di dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La nuova riga viene completata con **Locale**, **dosya · not verified** o **dosya · verified** invece di un contrassegno di errore. Se fallisce solo il caricamento, la riga locale resta scaricabile e ripristinabile; riprova quando torna la connessione. Una copia successiva riuscita cancella lo stato persistente di errore della copia di sicurezza.

## Guide correlate

- [Collegare WordPress](/integrations/wordpress-connect)
- [Gestire le copie di sicurezza](/integrations/wordpress-backups)
