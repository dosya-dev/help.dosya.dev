---
{
  "articleId": "hc-wordpress-open-backup-folder",
  "locale": "it",
  "revision": 1,
  "title": "Aprire la cartella delle copie di sicurezza di un sito WordPress",
  "summary": "Apri la cartella dosya del sito collegato corretto, verifica il percorso generato e le copie di sicurezza salvate e gestisci l’assenza del comando per aprire la cartella.",
  "category": "integrations",
  "articleSlug": "wordpress-open-backup-folder",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato il 2026-10-14; nessuna cartella o copia di sicurezza in produzione è stata modificata. Affermazioni controllate rispetto a apps/web/src/pages/integrations/wordpress.tsx; apps/web/src/pages/integrations/wordpress.test.tsx; apps/api/src/pages/api/wp/sites/index.ts; apps/api/src/pages/api/wp/connect/authorize.ts; apps/api/src/lib/wp/names.ts; apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php; e apps/wordpress/src/Wp/Admin/templates/partials/connect-card.php. Le immagini sono schemi e illustrazioni generali, non dati di archiviazione effettivi.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "wordpress aprire cartella copie di sicurezza",
    "operazioni copie di sicurezza WordPress",
    "cartella copie di sicurezza WordPress",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f9625c1221b8312e624346babc19f130289b72d54c00df90562a00d8b5a8b4a"
}
---
Ogni connessione WordPress approvata riceve una propria cartella sotto `WordPress Backups`. Aprila dalla riga del sito collegato, per evitare di scegliere le copie di sicurezza sbagliate tra siti con nomi simili.

<figure class="help-screenshot"><a href="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp" alt="Sequenza dalla riga verificata di un sito WordPress all’apertura della sua cartella di copie di sicurezza nei file dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confronta prima il nome e l’host del sito; **Open folder** apre direttamente la cartella radice registrata per quella connessione. <a href="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Usa l’account dosya che ha approvato il sito e apri **Integrazioni → WordPress**.
2. In **I tuoi siti WordPress**, confronta sia il nome del sito in grassetto sia l’host più piccolo. Così eviti di confondere installazioni di produzione, staging e cloni.
3. Scegli **Apri cartella** su quella riga. Il comando appare solo se il record del sito collegato ha un `root_folder_id`; apre i file dosya con quella cartella selezionata.
4. Controlla il percorso di navigazione e il nome della cartella. La connessione crea `WordPress Backups/<site name> (<host>)`; in caso di conflitto aggiunge `(2)`, `(3)` o un suffisso successivo libero, senza riutilizzare la cartella di un altro sito.
5. Esamina i file ordinari in quella posizione. Confronta date, ore e dimensioni delle copie di sicurezza con la scheda WordPress **Copie di sicurezza** prima di scaricare o ripristinare un insieme di copie.
6. Per raggiungere la stessa destinazione da wp-admin, apri **dosya Backup → dosya** e scegli **Open in dosya ↗**. Il dato **Cartella** deve corrispondere alla destinazione nell’app web.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Panoramica dell’integrazione WordPress da cui si raggiunge il comando per la cartella del sito collegato." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Parti dalla panoramica dell’integrazione WordPress e usa la destinazione sulla riga, invece di cercare un titolo del sito potenzialmente duplicato. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

I file dosya si aprono nella radice assegnata al sito WordPress scelto e il percorso visibile della cartella corrisponde alla connessione controllata. Aprire la cartella è di per sé un’operazione di sola lettura: non avvia copie di sicurezza, non ripristina WordPress e non modifica la conservazione.

## Se il comando per aprire la cartella manca o è errato

- Se manca **Apri cartella**, l’elenco dei siti non ha ricevuto un ID della cartella radice. Aggiorna la pagina, poi controlla **dosya Backup → dosya** in wp-admin per **The site's folder in dosya no longer exists. Connect the site again.**
- Se hai effettuato l’accesso con un altro membro dello spazio di lavoro, il sito potrebbe non comparire: questa pagina elenca i siti collegati dall’account dosya.
- Se la cartella è stata eliminata, una nuova connessione crea una nuova chiave limitata e una cartella con un nome univoco. Non può ricostruire i file rimossi.
- Se l’host o il nome del sito non è quello previsto, fermati prima di scaricare o ripristinare e risolvi l’eventuale avviso di clone nella tabella dei siti collegati.

## Guide correlate

- [Collegare WordPress](/integrations/wordpress-connect)
- [Gestire le copie di sicurezza WordPress](/integrations/wordpress-backups)
