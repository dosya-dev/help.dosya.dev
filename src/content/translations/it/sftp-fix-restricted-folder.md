---
{
  "articleId": "hc-sftp-fix-restricted-folder",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere l’accesso SFTP a una cartella limitata",
  "summary": "Diagnostica una restrizione del percorso SFTP, distingui i vincoli allo spazio di lavoro dagli ancoraggi di cartella non supportati e ripristina l’accesso senza ampliare ancora la chiave.",
  "category": "integrations",
  "articleSlug": "sftp-fix-restricted-folder",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/sftp.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/access/anchor.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts e apps/ftp-server/src/vfs.ts. Nessuna restrizione di produzione è stata modificata.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "risolvere cartella limitata sftp",
    "dettagli affidabilità connessione SFTP",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "3a4e8f6d573511e404c30e29b636ad0fc5c0fb18f7279e69a5ca4a11734d7494"
}
---
SFTP non implementa le credenziali dosya ancorate a una cartella. Una chiave vincolata a una cartella viene volutamente rifiutata all’autenticazione perché questo gateway non può applicare quel limite. SFTP può rispettare un vincolo allo spazio di lavoro, l’appartenenza attuale, la decisione `access_sftp` del ruolo e i normali permessi sui file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" alt="Procedura in quattro passaggi: controllare le restrizioni della chiave, individuare un ancoraggio incompatibile, creare una chiave SFTP vincolata allo spazio di lavoro e verificarne il percorso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procedura in quattro passaggi: controllare le restrizioni della chiave, individuare un ancoraggio incompatibile, creare una chiave SFTP vincolata allo spazio di lavoro e verificarne il percorso. <a class="workflow-map-full" href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Questa distinzione evita una soluzione pericolosa: rimuovere ogni restrizione per riuscire ad accedere esporrebbe più spazi di lavoro del necessario. Sostituisci solo la parte incompatibile della credenziale e mantieni scelta del protocollo SFTP, scadenza, orari attivi, permessi e ambito dello spazio di lavoro più limitati possibile.

## Passaggi

1. Apri **Profilo → Chiavi API**, trova la credenziale usata dal client che non riesce a connettersi ed espandine la configurazione. Annota **Permesso**, **Protocolli**, **Ambito di accesso**, scadenza, orari attivi e prefisso della chiave senza esporre il segreto.
2. Se **Ambito di accesso** indica una cartella, smetti di riprovare quella chiave su SFTP. Il modulo di creazione indica che una chiave limitata a una cartella funziona su WebDAV o sul gateway S3; SFTP la rifiuta invece di ignorare l’ancoraggio.
3. Crea una chiave sostitutiva per lo stesso client. Includi **SFTP**, vincolala allo **Spazio di lavoro** richiesto, lascia **Cartella** non impostata e **Intervalli IP consentiti** vuoti perché il gateway non può inoltrare l’indirizzo originale del client.
4. Scegli **Solo lettura** per elenchi e download o **Accesso completo** per scrivere, poi salva il segreto mostrato una sola volta. Verifica che il ruolo dell’utente in quello spazio di lavoro consenta SFTP e l’azione prevista sul file.
5. Sostituisci la password nel client mantenendo `sftp.dosya.dev`, porta `2222` ed email esatta dell’account. Connettiti a `/`, dove il server elenca le radici degli spazi di lavoro consentiti anziché una cartella di ancoraggio.
6. Entra nello spazio di lavoro vincolato ed elenca la cartella desiderata. Prova una lettura nota o una scrittura non vuota e sacrificabile; se riesce, revoca la vecchia chiave incompatibile perché non possa essere riutilizzata tramite WebDAV o S3.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Panoramica SFTP di dosya con le fasi Get API Key e connessione sulla porta 2222 dopo la sostituzione di una credenziale incompatibile." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Panoramica SFTP di dosya con le fasi Get API Key e connessione sulla porta 2222 dopo la sostituzione di una credenziale incompatibile. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Permission denied** su un percorso dello spazio di lavoro indica che il ruolo o la chiave non possono usare quello spazio. **No such file or directory** indica che l’albero visibile non contiene il segmento indicato; i nomi e gli slug degli spazi di lavoro nei percorsi distinguono maiuscole e minuscole. Una cartella spostata o rinominata altrove può rendere invalido un vecchio segnalibro del client anche se la chiave è corretta.

Una sostituzione riuscita limita l’accesso allo spazio di lavoro scelto, non a una singola sottocartella. Se serve un limite rigido per cartella, usa WebDAV con l’ancoraggio invece di considerarlo disponibile in SFTP.

## Risultato previsto

La chiave sostitutiva si autentica tramite SFTP, `/` espone solo gli spazi di lavoro consentiti e il percorso previsto funziona al loro interno. Nella credenziale SFTP non restano ancoraggi di cartella o elenchi di IP consentiti non supportati.

## Guide correlate

- [Connettere un client SFTP](/integrations/sftp-connect)
- [Risolvere problemi SFTP](/troubleshooting/sftp)
