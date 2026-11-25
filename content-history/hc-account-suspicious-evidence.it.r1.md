---
{
  "articleId": "hc-account-suspicious-evidence",
  "locale": "it",
  "revision": 1,
  "title": "Documentare attività sospette dell'account per l'assistenza",
  "summary": "Raccogli per l'assistenza l'ora della sessione, il dispositivo, il browser, l'IP e la posizione disponibili, senza condividere password, codici, cookie e chiavi.",
  "category": "account",
  "articleSlug": "account-suspicious-evidence",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/profile/sessions.tsx, apps/web/src/pages/profile/shared.tsx e apps/api/src/pages/api/me/sessions/index.ts il 2026-10-14. La ricezione delle richieste di assistenza in produzione non è stata verificata.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "documentare attività sospette account",
    "verifica sessioni e sicurezza account",
    "assistenza dosya",
    "archiviazione cloud sicura"
  ],
  "sourceRevision": 5,
  "sourceHash": "56bc9319fb3feb93ad4ebcc3481509648529fd61e577b5d6a97981a38adbdafd"
}
---
Usa **Profilo → Sessioni** per identificare un accesso sconosciuto prima di contattare l'assistenza. L'elenco copre l'intero account e richiede una sessione browser autenticata.


<figure class="help-screenshot"><a href="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp"><img src="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp" alt="Procedura Active sessions: verifica di un dispositivo sconosciuto, indicatore Current e comando Revoke all other sessions." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Raccogli prima i dettagli della sessione sospetta, poi usa Revoke all other sessions e attendi Sessions revoked. <a href="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Trova la riga sospetta in **Sessioni attive**. Annota il dispositivo, il browser, l'IP o la posizione disponibili e il tempo trascorso dall'attività, se mostrato. Annota anche se un'altra riga ha l'indicatore **Attuale**.
2. Annota il fuso orario del dispositivo e l'URL dosya esatto o l'identificativo dello spazio di lavoro o del file coinvolto. Descrivi l'azione osservata e quando è avvenuta per la prima e l'ultima volta.
3. Salva il testo esatto delle notifiche o degli errori pertinenti. Includi uno screenshot con i dati oscurati se aiuta a identificare la riga o la risorsa interessata.
4. Scegli **Revoca tutte le altre sessioni** se non riconosci una o più sessioni diverse da quella corrente. Se l'operazione riesce, compare **Sessioni revocate** e quelle sessioni vengono disconnesse; la sessione corrente rimane attiva.
5. Invia le informazioni all'assistenza tramite il canale privato. Escludi password, codici di verifica email, codici a due fattori, chiavi di recupero, chiavi API, cookie di sessione, password di condivisione e dati completi della carta di pagamento.

Se l'operazione riesce, le altre sessioni browser vengono eliminate, gli altri token mobile vengono contrassegnati come revocati e l'invalidazione delle relative cache viene programmata. Questa operazione non può ripristinare il lavoro non salvato su un dispositivo interessato. Se la riga sospetta è la sessione corrente, metti in sicurezza l'account da un altro dispositivo fidato e cambia la password: il comando mantiene attiva la sessione da cui viene inviato.


<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Pagina Sessions con dispositivo, browser, IP o posizione, ora dell'ultima attività e stato Current." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le righe delle sessioni forniscono le informazioni sull'account da annotare, senza includere password, codici, cookie e chiavi di sicurezza nella segnalazione. <a href="/screenshots/sessions-review-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L'assistenza riceve una cronologia riproducibile legata a una sessione e a una risorsa specifiche, senza ricevere credenziali riutilizzabili. Dopo la revoca rimangono attive la sessione browser corrente, le credenziali Files o File Provider collegate a chi ha effettuato la richiesta per lo stesso dispositivo e le sessioni autenticate successivamente.

Se Sessions mostra **Nessuna sessione** o non si carica, ricarica la pagina senza disconnetterti e annota l'ora del problema. Se la revoca non riesce, compare **Revoca non riuscita.** con il messaggio del server; non presumere che gli altri dispositivi siano disconnessi finché non appare **Sessioni revocate**.

## Guide correlate

- [Esaminare le sessioni attive](/account/sessions)
- [Rispondere ad attività sospette](/account/suspicious-activity)
