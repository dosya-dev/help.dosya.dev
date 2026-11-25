---
{
  "articleId": "hc-request-remove-uploader",
  "locale": "it",
  "revision": 1,
  "title": "Impedisci l’uso di un invito a una richiesta di file",
  "summary": "Interrompi l’invio di nuove email di invito, scopri cosa comporta rimuovere un destinatario e revoca la richiesta se il link di caricamento deve smettere di funzionare.",
  "category": "sharing",
  "articleSlug": "request-remove-uploader",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto al comportamento attuale del codice il 2026-10-14; la distribuzione in produzione non è stata verificata. Fonti: apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/[id]/recipients.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "rimuovere persona da richiesta di file",
    "controlli del proprietario della richiesta di file",
    "assistenza dosya",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "d9722cb9c8e90564f759438dcb8c12557c35560cb105cff79e70025e8b25458a"
}
---
Rimuovere un indirizzo da una richiesta di file lo nasconde da **Destinatari**, ma non invalida un URL già in possesso di quella persona. Revoca l’intera richiesta se vuoi impedire nuovi caricamenti tramite il link.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: trova la riga del destinatario, rimuovi l’invito registrato, verifica che chi possiede l’URL possa ancora usarlo e revoca la richiesta se l’accesso deve cessare." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Rimuovi il destinatario interessato, poi revoca l’intera richiesta se vuoi impedire nuovi caricamenti tramite il vecchio URL. <a class="workflow-map-full" href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Accedi all’app web, apri **Richieste di file** e scegli la richiesta da controllare. Ti serve `view_all_shares`, oppure `view_own_shares` e la proprietà della richiesta; i membri limitati a una cartella possono gestire solo le richieste nel sottoalbero consentito.
2. Scegli **Destinatari**, trova l’indirizzo email esatto e annota se la riga indica **In attesa** o **Caricato**. Rimuoverla non elimina i file già ricevuti.
3. Usa il pulsante rosso del cestino sulla riga. Il destinatario scompare subito; non compare una finestra di conferma e l’API segnala il successo anche se un’altra sessione ha già rimosso la riga.
4. Non considerare questa rimozione una revoca per singolo destinatario. Il token `?r=` inviato via email non identifica più l’indirizzo, ma il token della richiesta sottostante consente ancora a chi possiede l’URL di caricare file in forma anonima.
5. Se il vecchio invito deve smettere di funzionare, torna alla riga della richiesta e scegli **Revoca**. Questo chiude l’intera richiesta per tutti i destinatari e i visitatori futuri; la pagina pubblica indica quindi **This request was closed**.
6. Apri il vecchio invito in una finestra privata. Un destinatario rimosso può ancora raggiungere una richiesta attiva, mentre una richiesta revocata mostra lo stato di chiusura. Crea una nuova richiesta per chi deve mantenere l’accesso.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Panoramica delle richieste di file con le relative righe e il comando Recipients per gestire gli inviti registrati." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Apri **File requests** e usa **Recipients** per gli inviti registrati; usa l’azione **Revoke** della richiesta se vuoi disattivare l’URL di caricamento. <a href="/screenshots/file-request-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Rimuovere il destinatario cancella solo l’invito registrato. La revoca chiude la richiesta per tutti, conserva i file già ricevuti e non può essere annullata.

**L’eliminazione di un destinatario genera `file_request_recipient_removed` solo se la riga esisteva.**
**La richiesta pubblica indica esplicitamente che i file già inviati restano al richiedente dopo la revoca.**

## Guide correlate

- [Crea una richiesta di file](/sharing/file-request)
- [Gestisci una richiesta](/sharing/manage-file-request)
