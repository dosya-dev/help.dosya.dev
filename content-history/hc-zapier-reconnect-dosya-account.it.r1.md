---
{
  "articleId": "hc-zapier-reconnect-dosya-account",
  "locale": "it",
  "revision": 1,
  "title": "Ricollegare dosya in Zapier",
  "summary": "Ricollega Zapier a dosya con una chiave API valida, con ambito completo e senza ancoraggio, poi verifica l’accesso allo spazio di lavoro prima di ripetere le esecuzioni non riuscite.",
  "category": "integrations",
  "articleSlug": "zapier-reconnect-dosya-account",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/zapier/src/authentication.js, apps/zapier/src/middleware.js, apps/zapier/src/dropdowns/workspace.js, apps/zapier/test/authentication.test.js. Il comportamento in produzione per “Reconnect Dosya in Zapier” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "zapier ricollegare account dosya",
    "affidabilità dei flussi Zapier",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "c14317b71252be8844c030ff980b2ae2f9ab8aafb5f6de39d939a960f7912426"
}
---
dosya converte un `401` dell’API nell’errore Zapier che richiede una nuova connessione. Per ripristinarla serve una chiave API sostitutiva; una chiave di lettura, caricamento o ancorata a una cartella si collega in modo incompleto o non funziona quando lo Zap si iscrive o chiama REST.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano gli Zap interessati, la creazione di una chiave completa senza ancoraggio per lo spazio di lavoro, il test della connessione e la verifica di ogni Zap prima della revoca." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano l’elenco degli Zap interessati, la creazione di una chiave completa senza ancoraggio per lo spazio di lavoro, il test della connessione e la verifica di ogni Zap prima della revoca. <a class="workflow-map-full" href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri la connessione Zapier interessata e annota quali Zap la usano. In dosya apri `https://app.dosya.dev/profile/api` nell’account desiderato.
2. Crea una nuova chiave con ambito **Piena**. Non scegliere un ancoraggio alla cartella: le credenziali ancorate funzionano solo con WebDAV o S3 e l’integrazione Zapier usa l’API REST.
3. Se devi limitare l’accesso, vincola la chiave al solo spazio di lavoro necessario agli Zap. Copia il segreto alla creazione e salvalo nel campo **dosya API key** di Zapier; non inserirlo in un input dello Zap.
4. Esegui il test della connessione. Una chiave senza ambito completo mostra **This key has “<scope>” scope… Create a full-scope key and reconnect.** Una chiave ancorata richiede di crearne una completa senza ancoraggio.
5. Verifica di nuovo il menu degli spazi di lavoro di ogni evento di attivazione e una ricerca in sola lettura prima di abilitare le scritture. Una chiave vincolata dovrebbe mostrare lo spazio desiderato e rifiutare gli altri.
6. Dopo che tutti gli Zap dipendenti usano la nuova connessione, revoca la vecchia chiave in dosya. Controlla il primo evento attivo o un’azione controllata e conserva ogni stato diverso dal successo.

L’integrazione identifica la connessione con l’email dell’utente dosya restituita da `/api/me`. Usa l’etichetta per verificare l’account, poi controlla l’ambito effettivo con il menu degli spazi di lavoro o il rifiuto della chiave vincolata.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Riferimento per ricollegare dosya in Zapier: panoramica dell’integrazione Zapier di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per ricollegare dosya in Zapier: panoramica dell’integrazione Zapier di dosya. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Zapier si autentica con l’account dosya desiderato e una chiave con ambito completo e può raggiungere lo spazio di lavoro scelto. Gli Zap esistenti sono stati verificati prima della revoca della vecchia chiave, così la rotazione non interrompe senza avviso un webhook o un passaggio di scrittura.

## Guide correlate

- [Collegare dosya a Zapier](/integrations/zapier)
- [Risolvere i problemi di Zapier](/troubleshooting/zapier)
