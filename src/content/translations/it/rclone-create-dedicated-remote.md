---
{
  "articleId": "hc-rclone-create-dedicated-remote",
  "locale": "it",
  "revision": 1,
  "title": "Creare una connessione remota rclone dedicata",
  "summary": "Crea una connessione remota WebDAV di rclone dedicata a un'attività con una chiave limitata per protocollo e spazio di lavoro, poi verifica la radice senza esporre il segreto salvato.",
  "category": "integrations",
  "articleSlug": "rclone-create-dedicated-remote",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/help/src/content/articles/rclone-copy.md, apps/web/src/pages/integrations/webdav.tsx, apps/api/src/lib/webdav/auth.ts e apps/api/src/pages/webdav/[...path].ts. Il comportamento in produzione per “Creare una connessione remota rclone dedicata” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone creare connessione remota dedicata",
    "dettagli automazione rclone",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "05ff2fbf8cd8a10eca540926e750811fe9b0fef1cf4e628d2f34313354291944"
}
---
Crea una connessione remota WebDAV separata per ogni attività automatica o ambito di fiducia. Un nome descrittivo e una chiave API limitata per protocollo e spazio di lavoro permettono di verificare la destinazione effettiva senza condividere una credenziale con accesso esteso.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: crea una chiave dedicata, copia l'URL WebDAV, configura il fornitore other con utente e password nascosta ed elenca la radice della connessione remota." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: crea una chiave dedicata, copia l'URL WebDAV, configura il fornitore other con utente e password nascosta ed elenca la radice della connessione remota. <a class="workflow-map-full" href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. In **Profilo → Chiavi API** di dosya, crea una chiave con un nome che identifichi il computer e l'attività. Scegli **Read only** per recuperare file o **Accesso completo** se l'attività carica, sposta o elimina file.
2. In **Restrizioni e scadenza**, consenti **WebDAV**, vincola la chiave allo spazio di lavoro desiderato e aggiungi una scadenza se prevedi di sostituirla periodicamente. Salva la chiave completa quando viene mostrata.
3. Apri **Integrazioni → WebDAV** in quello spazio di lavoro e copia l'intero indirizzo HTTPS di montaggio, inclusi percorso, caratteri codificati e barra finale.
4. Esegui `rclone config`, scegli **New remote** e usa un nome univoco, ad esempio `dosya-archive`. Scegli `webdav`, il fornitore `other`, l'URL copiato, l'email del proprietario della chiave e la chiave API nel campo di immissione nascosta della password.
5. Lascia vuoto **Bearer token**, rifiuta le modifiche avanzate per il primo test, salva la connessione remota e poi esegui `rclone config redacted dosya-archive` prima di condividere qualsiasi diagnostica.
6. Esegui `rclone lsf dosya-archive:`. Una radice ordinaria elenca **Tutto**, **Documenti**, **Video**, **Immagini**, **Condiviso** e **Eliminato**; una chiave ancorata espone direttamente la cartella consentita.

La password oscurata nella configurazione di rclone è protetta in modo reversibile, non crittografata. Limita il file di configurazione all'account dell'attività e non incollare mai una chiave in chiaro nei log o negli argomenti dei comandi.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Riferimento per “Creare una connessione remota rclone dedicata”: pagina panoramica rclone di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Creare una connessione remota rclone dedicata”: pagina panoramica rclone di dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La connessione remota elenca solo l'ambito di accesso previsto in dosya, usa l'email del proprietario della chiave dedicata e non può operare fuori dall'ambito della chiave, dai protocolli scelti, dal vincolo a spazio di lavoro o cartella o dai permessi di appartenenza.

`401 Unauthorized` indica un problema con la coppia email e chiave, la scadenza o la revoca. **This API key is not permitted to use WebDAV** e **This role is not permitted to use WebDAV** indicano controlli distinti. L'assenza di **Tutto** può essere corretta per una connessione remota ancorata.

## Guide correlate

- [Usare rclone con dosya](/integrations/rclone)
- [Eseguire una prova di sincronizzazione con rclone](/integrations/rclone-sync-dry-run)
