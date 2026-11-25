---
{
  "articleId": "hc-wordpress-reconnect-site",
  "locale": "it",
  "revision": 1,
  "title": "Ricollegare un sito WordPress disconnesso",
  "summary": "Ricollega un sito WordPress dopo la revoca o la perdita delle chiavi locali, conserva le copie di sicurezza cloud e verifica in sicurezza il nuovo percorso di caricamento limitato.",
  "category": "integrations",
  "articleSlug": "wordpress-reconnect-site",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php, apps/wordpress/src/Wp/Connector.php, apps/api/src/pages/api/wp/connect/authorize.ts, apps/api/src/pages/api/wp/connect/exchange.ts, apps/api/src/pages/api/wp/sites/[id]/disconnect.ts. Il comportamento in produzione per “Reconnect a disconnected WordPress site” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "wordpress ricollegare sito",
    "problemi copie di sicurezza WordPress",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d997d122569300700e23c20c9e33b5327f9fd51e85ccdc33fff178326f15d51e"
}
---
Devi ricollegare il sito se la chiave salvata è stata revocata o non può più essere decifrata dopo una modifica delle chiavi di sicurezza WordPress. Le copie di sicurezza dosya esistenti restano al sicuro, ma i caricamenti si fermano fino a una nuova approvazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano il riconoscimento di una chiave illeggibile o revocata, la nuova approvazione, l’annotazione della nuova cartella e la verifica di una copia di sicurezza manuale su dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano il riconoscimento di una chiave illeggibile o revocata, la nuova approvazione, l’annotazione della nuova cartella e la verifica di una copia di sicurezza manuale su dosya. <a class="workflow-map-full" href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri **dosya Backup → dosya** e identifica lo stato. **Connection to dosya lost** indica che le chiavi di sicurezza locali sono cambiate; **This site was disconnected from dosya.dev** indica che la chiave remota è stata revocata.
2. Annota la vecchia cartella, l’ultimo caricamento, la conservazione e la protezione, se ancora visibili. Non eliminare le vecchie copie di sicurezza durante il recupero dell’accesso.
3. Scegli **Connect again**, accedi all’account dosya desiderato e scegli **Salva le copie di sicurezza nello spazio di lavoro** per lo spazio di lavoro corretto.
4. Scegli **Consenti** una volta e torna subito. Il codice di autorizzazione è monouso e scade dopo 5 minuti; la richiesta WordPress in sospeso scade dopo 15 minuti.
5. Verifica la nuova scheda **Connected to dosya**. La procedura crea una nuova credenziale del sito e può creare una cartella con un suffisso univoco, quindi non presumere che ricolleghi la catena remota precedente.
6. Avvia una copia di sicurezza manuale e attendi **dosya · not verified** o **dosya · verified**. Usa **Open in dosya ↗** per verificare la nuova cartella prima di modificare la vecchia copia conservata.

Se il browser restituisce **This connect link expired or was already used. Start again.**, avvia una nuova approvazione da wp-admin. Non riutilizzare l’URL o un codice di una sessione browser diversa.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Riferimento per ricollegare un sito WordPress disconnesso: panoramica del plugin WordPress di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per ricollegare un sito WordPress disconnesso: panoramica del plugin WordPress di dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

I caricamenti riprendono con una nuova credenziale limitata alla cartella del sito. Le copie di sicurezza già salvate restano in dosya e non vengono eliminate dalla disconnessione o dalla riconnessione; il nuovo collegamento parte dalla propria copia completa corrente.

## Guide correlate

- [Collegare WordPress](/integrations/wordpress-connect)
- [Gestire le copie di sicurezza](/integrations/wordpress-backups)
