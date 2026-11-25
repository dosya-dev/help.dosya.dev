---
{
  "articleId": "hc-request-resend-invitation",
  "locale": "it",
  "revision": 1,
  "title": "Recupera un invito non ricevuto a una richiesta di file",
  "summary": "Invia di nuovo un invito in sospeso a una richiesta di file, verifica l’ora Sent e distingui un promemoria consegnato da un problema di casella o di indirizzo.",
  "category": "sharing",
  "articleSlug": "request-resend-invitation",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente rispetto al comportamento del codice corrente il 2026-10-14; la distribuzione in produzione non è stata verificata. Fonti: apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/recipients.ts. Orario del promemoria e gestione delle eccezioni verificati nel codice il 2026-10-22 rispetto a apps/api/src/lib/email/send.ts, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/resend.repo.unit.test.ts, apps/api/src/lib/email/send.unit.test.ts e apps/api/src/lib/email/send.retry.unit.test.ts. Gli invii soppressi o gli errori gestiti possono concludersi prima della registrazione di sent_at; tale record non dimostra l’accettazione da parte del fornitore né la consegna alla casella.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "reinviare invito richiesta file",
    "controlli proprietario richiesta di file",
    "assistenza dosya",
    "condivisione file"
  ],
  "sourceRevision": 7,
  "sourceHash": "beb70c9be9206cca1491426ff62482b792efd5d24e31eec64f6f808d07812286"
}
---
Usa **Invia di nuovo** solo per un destinatario la cui riga è ancora **In attesa**. Un promemoria inviato correttamente mantiene la stessa richiesta e lo stesso URL del destinatario; non crea una richiesta duplicata.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: apri Recipients, trova un indirizzo Pending, reinvia l’invito esistente e controlla l’ora Sent e la consegna alla casella." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Reinvia solo un invito Pending e verifica sia il record Sent aggiornato di dosya sia il messaggio più recente del destinatario. <a class="workflow-map-full" href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Richieste di file** nell’app web, individua la richiesta attiva e scegli **Destinatari**. Valgono gli stessi permessi di gestione delle condivisioni e le stesse regole sulle cartelle previste per rimuovere un destinatario.
2. Trova la riga dell’email interessata. **Invia di nuovo** compare solo mentre lo stato è **In attesa**; una riga **Caricato** non offre più quell’azione.
3. Verifica l’indirizzo prima di reinviare. Se è errato, rimuovi la riga e usa **Add email address…** insieme a **Aggiungi e invia**; gli indirizzi duplicati restituiscono **This email is already a recipient**.
4. Scegli **Invia di nuovo** per un indirizzo o **Invia di nuovo a tutti** per tentare in sequenza ogni indirizzo in sospeso. Il promemoria contiene lo stesso URL della richiesta specifico per il destinatario e la scadenza attuale.
5. Riapri **Destinatari** e verifica che la riga mostri **Inviato** con un orario relativo recente. Il server registra l’orario dopo la conclusione della funzione email, anche per indirizzi soppressi ed errori gestiti del fornitore o della rete. Il record non prova l’accettazione del fornitore né la consegna alla casella.
6. Chiedi al destinatario di controllare lo spam e aprire il messaggio più recente. Se **Invia di nuovo a tutti** segnala che l’operazione è riuscita, verifica comunque le singole righe e caselle: il comando collettivo attuale continua dopo gli invii non riusciti e la notifica riporta il numero di tentativi.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Panoramica delle richieste di file da cui aprire la finestra Recipients per una richiesta attiva." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa la panoramica per aprire **Recipients**; le righe in sospeso offrono **Resend** e **Resend all** tenta tutti gli inviti in sospeso. <a href="/screenshots/file-request-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il destinatario in sospeso riceve un altro promemoria per la richiesta esistente e, se l’invio va a buon fine, l’orario Sent della riga si aggiorna senza creare un’altra richiesta.

L’API può restituire **Failed to send email** per un singolo reinvio.
Una richiesta revocata restituisce **Request not found or revoked** e non può ricevere promemoria.

## Guide correlate

- [Crea una richiesta di file](/sharing/file-request)
- [Gestisci una richiesta](/sharing/manage-file-request)
