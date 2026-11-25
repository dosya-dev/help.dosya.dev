---
{
  "articleId": "hc-share-recipient-report-problem",
  "locale": "it",
  "revision": 1,
  "title": "Segnalare un problema di accesso a un link di condivisione",
  "summary": "Annota lo stato esatto della pagina e il contesto non riservato, contatta il mittente o dosya e usa il modulo di segnalazione precompilato senza rivelare password o codici.",
  "category": "sharing",
  "articleSlug": "share-recipient-report-problem",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto al comportamento attuale del codice sorgente il 2026-10-14; la distribuzione in produzione non è stata verificata. Fonti: src/components/share/ShareShell.astro, src/pages/report-abuse.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts. Correzione circoscritta del sorgente verificata il 2026-10-23 rispetto a src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts e apps/api/src/lib/share/apply-update.ts. Allineati la consegna ZIP dei bundle e il ripristino dagli errori di rete; una risposta mancante non dimostra che una richiesta non sia mai stata elaborata e la modifica della password non azzera il limitatore indipendente per token/IP. La data e le acquisizioni della revisione completa originale conservano il loro ambito. Non è stata eseguita alcuna azione del destinatario in produzione.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "segnalare problema link di condivisione destinatario",
    "accesso destinatario link di condivisione",
    "aiuto dosya",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "289b7c3886bfa66b3dd9044a90bb3441f811a4ae682795e8df846f9766010427"
}
---
Annota il titolo visibile, l’ora, il browser e l’URL di condivisione senza includere dati riservati. La pagina pubblica offre **Contatto** e un modulo **Segnala un abuso** precompilato con il link corrente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi per annotare una segnalazione sicura, riprovare dopo un errore temporaneo, scegliere Contact e usare Report abuse per contenuti dannosi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conserva il contesto esatto che non contiene dati riservati e invialo attraverso il canale corretto senza esporre la password, il codice email o l'URL pubblico che dà accesso al contenuto. <a class="workflow-map-full" href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Copia il titolo e la descrizione esatti dell'errore, l'ora con il fuso orario, il dispositivo, la versione del browser e indica se l'errore si è verificato prima o dopo la verifica tramite email o password.
2. Annota l'URL di condivisione completo in privato per il mittente o l'assistenza dosya. Non pubblicarlo: chiunque possieda un URL pubblico che dà accesso al contenuto potrebbe riuscire ad aprirlo.
3. Dopo aver controllato la connessione, riprova una volta se compare **Could not reach the server. Try again.**, **Could not load that folder.** o **Si è verificato un errore**. Una risposta mancante non dimostra che il server non abbia mai elaborato la richiesta; evita di inviare ripetutamente password o codici. Se compare uno stato definitivo come **Link scaduto**, **Link revocato**, **File eliminato** o **Region restricted**, annotalo senza riprovare.
4. Contatta prima il mittente se il link è scaduto o revocato, l'indirizzo invitato è errato, ci sono problemi con la password, è attiva la sola visualizzazione, il limite di download è esaurito o il contenuto originale condiviso è stato eliminato. Solo il proprietario può modificare queste condizioni.
5. Scegli **Contatto** nel piè della pagina di condivisione per un problema del servizio dosya. Includi il contesto non riservato del passaggio 1, ma non includere mai la password o il codice email a sei cifre.
6. Scegli **Segnala un abuso** per contenuti dannosi o non autorizzati. Il modulo si apre con l'URL di condivisione corrente precompilato; controllalo, aggiungi la descrizione richiesta e invialo tramite quella pagina.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Schermata di accesso del destinatario dove annotare l'errore esatto di password o verifica prima di contattare il mittente." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Acquisisci il titolo e il messaggio visualizzati nella schermata di accesso, non la password o il codice a sei cifre inseriti. <a href="/screenshots/password-recipient-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il mittente o dosya riceve lo stato esatto, privo di dati riservati, necessario per indagare, mentre password e codici monouso restano fuori dalla segnalazione.

La funzione **Copia il link** della pagina pubblica può copiare l’URL per una segnalazione privata, ma inoltrarlo può estendere l’accesso a un link pubblico.
**Uno screenshot può mostrare nomi di file, elementi identificativi del mittente o l’email del destinatario: oscurali se non sono necessari.**

## Guide correlate

- [Aprire un link non disponibile](/sharing/unavailable-link)
- [Usare la verifica del destinatario](/sharing/share-recipient-verification)
