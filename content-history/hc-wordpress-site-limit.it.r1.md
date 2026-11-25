---
{
  "articleId": "hc-wordpress-site-limit",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere un errore del limite di siti WordPress",
  "summary": "Risolvi il limite di siti WordPress collegati contando i siti attivi, scollegando la riga inutilizzata corretta o aumentando la capacità del piano dell’account.",
  "category": "integrations",
  "articleSlug": "wordpress-site-limit",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/api/src/lib/plans.ts, apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/connect/authorize.ts, apps/web/src/pages/connect/wordpress.tsx, apps/web/src/pages/integrations/wordpress.tsx, apps/api/src/pages/api/wp/sites/[id]/disconnect.ts. Il comportamento in produzione per “Fix a WordPress site limit error” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "limite siti wordpress",
    "problemi copie di sicurezza WordPress",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "53f466dc6924e7c972772098c0598637c06de65da20d6c734e57f819f552721f"
}
---
Una connessione WordPress occupa un posto per sito attivo. La pagina di autorizzazione verifica il limite del piano con una transazione, così le approvazioni simultanee non possono superarlo; i siti scollegati non vengono più conteggiati, mentre le copie di sicurezza salvate restano.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano il confronto tra siti attivi e limite del piano, l’individuazione di un sito inutilizzato, la sua disconnessione conservando le copie di sicurezza e la verifica di una nuova connessione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano il confronto tra siti attivi e limite del piano, l’individuazione di un sito inutilizzato, la sua disconnessione conservando le copie di sicurezza e la verifica di una nuova connessione. <a class="workflow-map-full" href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. In dosya apri **Integrazioni → WordPress** e leggi la riga del piano sopra **I tuoi siti WordPress**. Mostra il conteggio attivo e il limite finito; Business non indica un massimo numerico.
2. Usa i limiti attuali per la diagnosi: Gratis 1, Starter 3, Plus 10, Pro 25 e Business siti WordPress attivi illimitati.
3. Individua un sito inutilizzato tramite URL, stato e ultima copia di sicurezza. La tabella web mostra al massimo 20 righe e indica **Visualizzati 20 di N siti.** quando ce ne sono altre: non presumere che quelle visibili siano tutte.
4. Se ne rimuovi uno, apri le sue azioni e scegli **Scollega**. Conferma il sito indicato; la chiave API viene subito revocata, ma le copie di sicurezza e i dati della cartella restano.
5. Altrimenti cambia il piano dell’account prima di riprovare l’approvazione. Quando l’account è al limite, la pagina di collegamento mostra **Hai raggiunto il limite di siti collegati del piano. Per collegarne altri, Vedi i piani.**
6. Riavvia **Connect to dosya** dall’installazione WordPress desiderata e approva una volta. Verifica che il nuovo sito compaia e che il conteggio del piano sia aumentato di uno.

Solo il browser autenticato del proprietario può approvare la connessione; le sessioni di impersonificazione sono rifiutate. L’indirizzo del servizio di approvazione è limitato a 10 richieste ogni 15 minuti e restituisce un tempo di attesa al raggiungimento del limite.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Riferimento per risolvere il limite di siti WordPress: panoramica del plugin WordPress di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per risolvere il limite di siti WordPress: panoramica del plugin WordPress di dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Il sito desiderato si collega entro la quota di siti attivi. Un sito scollegato libera un posto senza cancellare le copie di sicurezza precedenti; un’approvazione rifiutata oltre il limite non crea né una chiave utilizzabile né una connessione parziale del sito.

## Guide correlate

- [Collegare WordPress](/integrations/wordpress-connect)
- [Gestire le copie di sicurezza](/integrations/wordpress-backups)
