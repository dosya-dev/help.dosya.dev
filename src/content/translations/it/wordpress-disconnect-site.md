---
{
  "articleId": "hc-wordpress-disconnect-site",
  "locale": "it",
  "revision": 1,
  "title": "Scollegare un sito WordPress in sicurezza",
  "summary": "Revoca la chiave limitata di un sito WordPress, interrompi i successivi caricamenti esterni, conserva le copie di sicurezza e scopri come ricollegarlo in sicurezza.",
  "category": "integrations",
  "articleSlug": "wordpress-disconnect-site",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente esaminato il 2026-10-14; lo scollegamento non è stato eseguito su un sito di produzione. Affermazioni controllate rispetto a apps/web/src/pages/integrations/wordpress.tsx; apps/web/src/pages/integrations/wordpress.test.tsx; apps/api/src/pages/api/wp/sites/[id]/disconnect.ts; apps/api/src/pages/api/wp/sites/[id]/disconnect.unit.test.ts; apps/wordpress/src/Wp/Connector.php; apps/wordpress/src/Wp/Admin/AdminPage.php; apps/wordpress/assets/js/dosya.js; e apps/wordpress/src/Wp/SiteKeyStore.php. Le illustrazioni mostrano la procedura confermata. Controllo circoscritto del codice il 2026-10-23: apps/wordpress/assets/js/dosya.js usa window.confirm per wp-admin, mentre apps/web/src/pages/integrations/wordpress.tsx mostra i pulsanti Cancel e Disconnect. Il testo della conferma è precisato in base all’interfaccia; data originale della revisione completa mantenuta.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "scollegare sito WordPress",
    "operazioni copie di sicurezza WordPress",
    "revocare chiave sito WordPress",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "b4cbdf67ff31ed04a3f2c6af9c79d3f774e39eef64753b8adec26ca670c5e1a7"
}
---
Lo scollegamento revoca la chiave dosya limitata del sito e impedisce i successivi caricamenti esterni. Le copie di sicurezza già salvate in dosya, la loro cartella, le righe del database e i blocchi di protezione attivi rimangono.

<figure class="help-screenshot"><a href="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp" alt="Procedura sicura per scollegare WordPress: identificazione del sito, controllo delle copie conservate, conferma e revoca dell’accesso." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Verifica che esistano copie recuperabili prima di confermare; lo scollegamento rimuove l’accesso del sito scelto ma conserva volutamente le copie caricate in precedenza. <a href="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Scegli il controllo adatto al tuo accesso. L’account che ha collegato il sito può usare **Integrazioni → WordPress** in dosya; un amministratore WordPress può usare **dosya Backup → dosya** in quell’installazione.
2. Prima di scollegare, verifica nome e host esatti del sito. Apri la sua cartella e controlla almeno una copia salvata utilizzabile se il recupero esterno è importante.
3. In dosya apri **Azioni per _sito_**, scegli **Scollega** e leggi **Vuoi scollegare _sito_ da dosya? Le copie di sicurezza già archiviate in dosya vengono conservate.** In wp-admin premi **Disconnect** e leggi l’avviso equivalente per il sito.
4. Nell’app web scegli **Annulla** per mantenere il collegamento oppure premi **Scollega** per procedere. In wp-admin annulla o accetta la conferma nativa del browser; i pulsanti sono forniti dal browser, non dal plugin.
5. Nell’app web attendi **Sito scollegato** e `_sito_ non è più collegato. Le sue copie di sicurezza vengono conservate.` La riga viene rimossa dall’elenco attivo.
6. In wp-admin la pagina si ricarica dopo la richiesta. La scheda di connessione torna a **Store copies in dosya** con **Connect to dosya**.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Panoramica dell’integrazione WordPress con azione Disconnect nel menu della riga del sito." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La procedura web scollega la riga indicata; anche wp-admin può scollegarsi usando la credenziale del sito stesso. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La chiave API viene eliminata, la relativa voce nella cache invalidata e il record del sito collegato diventa scollegato. I record delle copie remote, i file, le cartelle e i blocchi esistenti restano; le copie locali sul server WordPress non vengono toccate.

La revoca della credenziale non può essere annullata. Il ricollegamento autorizza una nuova chiave del sito e può creare un’altra cartella con un suffisso univoco: controlla il nuovo valore **Cartella** invece di presumere che sia stata riutilizzata la cartella conservata.

## Errori e recupero

- **Impossibile scollegare.** Il messaggio in dosya indica che il server non ha confermato la revoca; mantieni la finestra e riprova dopo aver controllato la connessione.
- Da wp-admin, il plugin tenta prima di interrompere un caricamento remoto aperto e scollegarsi da remoto, poi cancella la chiave salvata localmente anche se la chiamata remota non riesce. Se la pagina torna a **Store copies in dosya**, ricollega il sito prima di aspettarti un’altra copia esterna.
- Se dosya segnala in seguito **This site was disconnected from dosya.dev**, scegli **Connect again**. Le copie già conservate da dosya restano al sicuro mentre i caricamenti sono sospesi.
- Scollegare non annulla la pianificazione locale di WordPress. I lavori programmati possono continuare a creare copie solo sul server finché non imposti **Automatic backups** su **Off** nella scheda **Schedule**.

## Guide correlate

- [Collegare WordPress](/integrations/wordpress-connect)
- [Gestire le copie di sicurezza WordPress](/integrations/wordpress-backups)
