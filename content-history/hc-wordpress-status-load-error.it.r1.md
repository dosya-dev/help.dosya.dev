---
{
  "articleId": "hc-wordpress-status-load-error",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere il mancato caricamento dello stato delle copie WordPress",
  "summary": "Distingui l'errore della richiesta dell'elenco dei siti WordPress da quello delle copie di un singolo sito, conserva le informazioni e riprova senza disconnettere siti funzionanti.",
  "category": "integrations",
  "articleSlug": "wordpress-status-load-error",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/wordpress.tsx, apps/api/src/pages/api/wp/sites/index.ts, apps/api/src/pages/api/wp/sites/[id]/backups.ts, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php. Il comportamento in produzione per “Risolvere il mancato caricamento dello stato delle copie WordPress” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "errore caricamento stato WordPress",
    "problemi copie di sicurezza WordPress",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "982ad96605f6142742f5c2d0c2fe23b5f767fa41521176fd4a209e24d2265f19"
}
---
La pagina dell'integrazione WordPress invia una richiesta per i siti e poi una per l'elenco delle copie di sicurezza di ogni sito visualizzato. Un errore generale e una riga con dettagli della copia sconosciuti hanno quindi cause diverse e non richiedono lo stesso intervento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano l'acquisizione dell'avviso per l'account, una riga di copia con stato Unknown, il confronto con wp-admin e la conservazione di una risposta oscurata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano l'acquisizione dell'avviso per l'account, una riga di copia con stato Unknown, il confronto con wp-admin e la conservazione di una risposta oscurata. <a class="workflow-map-full" href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Dopo aver effettuato l'accesso, apri **Integrazioni → WordPress** e copia l'avviso esatto. **Impossibile caricare i siti WordPress. Riprova.** indica che la richiesta dell'elenco dei siti non è riuscita.
2. Se la tabella si carica ma una riga mostra **Sconosciuto** o dettagli salvati vuoti, annota l'ID e l'URL del sito. La pagina trasforma l'errore della richiesta delle copie di quel sito in una riga con stato sconosciuto, lasciando visibili gli altri siti.
3. Dopo aver verificato che il browser sia online, ricarica una volta. Non disconnettere un sito solo per aggiornare lo stato: la disconnessione revoca la credenziale e non ricarica lo stato.
4. Controlla se la sessione dell'account è scaduta. Il percorso dei siti restituisce **Sign in required** per una sessione senza accesso, **Site not found** per un record mancante e **You can only view your own sites** per un altro proprietario.
5. Confronta lo stesso sito in wp-admin. La scheda **dosya** indica se la chiave locale è connessa, illeggibile o revocata; l'elenco Backups resta la fonte per l'archivio locale.
6. Se continua a non funzionare una sola riga, conserva lo stato della richiesta e il corpo della risposta per l'assistenza. Se tutte le righe non funzionano, conserva l'avviso generale, l'account, l'ora e il browser prima di accedere di nuovo.

La pagina recupera i dettagli delle copie di sicurezza solo per i primi 20 siti visualizzati. L'avviso **Showing 20 of N sites** indica che esistono altri siti attivi, anche se le loro righe di copie non sono state richieste in quella vista.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Riferimento per “Risolvere il mancato caricamento dello stato delle copie WordPress”: pagina panoramica del plugin WordPress di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Risolvere il mancato caricamento dello stato delle copie WordPress”: pagina panoramica del plugin WordPress di dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La pagina mostra nuovamente le righe dei siti attivi dell'account e lo stato delle loro copie più recenti, oppure le informazioni raccolte identificano l'errore nella richiesta generale dei siti o in quella delle copie di un singolo sito. Nessuna connessione funzionante viene revocata per aggiornare lo stato.

## Guide correlate

- [Collegare WordPress](/integrations/wordpress-connect)
- [Gestire le copie di sicurezza](/integrations/wordpress-backups)
