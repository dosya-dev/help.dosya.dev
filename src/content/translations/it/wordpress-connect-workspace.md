---
{
  "articleId": "hc-wordpress-connect-workspace",
  "locale": "it",
  "revision": 1,
  "title": "Collegare un sito WordPress a uno spazio di lavoro dosya",
  "summary": "Autorizza un sito WordPress per uno spazio di lavoro dosya, scopri la chiave limitata del sito e verifica cartella, conservazione e protezione.",
  "category": "integrations",
  "articleSlug": "wordpress-connect-workspace",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/connect/wordpress.tsx, apps/api/src/lib/wp/connect.ts, apps/api/src/pages/api/wp/connect/authorize.ts, apps/api/src/pages/api/wp/connect/exchange.ts, apps/wordpress/src/Wp/Connector.php, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php e apps/wordpress/readme.txt. Il comportamento in produzione per “Collegare un sito WordPress a uno spazio di lavoro dosya” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress collegare spazio di lavoro",
    "operazioni copie di sicurezza WordPress",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b47995de6f0d65efb97c5758448b8f0000c6dc354f5f760702e0d2edb22786ba"
}
---
La connessione assegna a un'installazione WordPress una chiave `wp_site` dedicata e limitata a una nuova cartella del sito. Non concede al plugin accesso generale allo spazio di lavoro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano Connect to dosya, la scelta tra tutti gli spazi di lavoro con controllo dei permessi su Allow, l'approvazione dell'accesso limitato alla cartella e la verifica della connessione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano Connect to dosya, la scelta tra tutti gli spazi di lavoro con controllo dei permessi su Allow, l'approvazione dell'accesso limitato alla cartella e la verifica della connessione. <a class="workflow-map-full" href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Verifica WordPress 6.0 o successivo, PHP 7.4 o successivo, una connessione MySQL o MariaDB e PHP a 64 bit. Accedi all'account dosya appartenente allo spazio di lavoro desiderato.
2. In wp-admin apri **dosya Backup → dosya** e scegli **Connect to dosya**. La richiesta di approvazione nel browser scade dopo 15 minuti sul lato WordPress.
3. In **Salva le copie di sicurezza nello spazio di lavoro**, scegli lo spazio di lavoro desiderato. Il selettore elenca tutti gli spazi di lavoro di cui sei membro e propone quello attivo se presente, altrimenti la prima riga; non filtra prima le righe in base ai permessi per le copie di sicurezza.
4. Leggi l'autorizzazione e scegli **Consenti** una volta. L'autorizzazione richiede separatamente sia `create_folders` sia `upload_files`; un ruolo insufficiente restituisce **You don't have permission to back up a site into this workspace** e non crea alcuna connessione. La chiave accettata è limitata alla nuova cartella del sito `WordPress Backups`.
5. Torna a wp-admin entro la finestra di scambio monouso. Il codice di autorizzazione dura 5 minuti e non è riutilizzabile; un tentativo scaduto mostra **This connect link expired or was already used. Start again.**
6. Verifica **Connected to dosya** e annota **Cartella**, **Retention** e **Protection**. Poi esegui una copia di sicurezza manuale e attendi un contrassegno di copia esterna.

Il sito invia a dosya indirizzo, nome e dati delle copie di sicurezza. Se PHP sodium non è disponibile, il plugin avverte che la chiave salvata del sito è memorizzata senza cifratura nel database WordPress.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Riferimento per “Collegare un sito WordPress a uno spazio di lavoro dosya”: panoramica del plugin WordPress di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Collegare un sito WordPress a uno spazio di lavoro dosya”: panoramica del plugin WordPress di dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il sito ha una propria credenziale limitata e una cartella univoca sotto `WordPress Backups`; la scheda dosya indica account e spazio di lavoro. Le connessioni attuali iniziano con 7 giorni di conservazione e 24 ore di protezione; valgono i dati mostrati, anche se la pagina del piano indica limiti superiori.

## Guide correlate

- [Collegare WordPress](/integrations/wordpress-connect)
- [Gestire le copie di sicurezza WordPress](/integrations/wordpress-backups)
