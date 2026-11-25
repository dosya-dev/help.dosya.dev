---
{
  "articleId": "hc-contact-support-safely",
  "locale": "it",
  "revision": 1,
  "title": "Cosa includere in una richiesta di assistenza dosya",
  "summary": "Prepara una richiesta di assistenza dosya con ora esatta, passaggi e prove oscurate, mantenendo private password, codici di recupero e chiavi API.",
  "category": "troubleshooting",
  "articleSlug": "contact-support-safely",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificati localmente il 2026-10-14 l’interfaccia Get help e New support ticket in apps/web/src/pages/support.tsx, la convalida degli allegati in apps/web/src/components/support/attach-images.tsx e quella della lunghezza delle richieste in apps/api/src/lib/validation-policy.generated.ts. Il limite per allegato è 5 MiB (5,242,880 byte), corrispondente a MAX_BYTES e alla costante condivisa MB.",
  "related": [
    "hc-contact-support",
    "hc-support-privacy",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "cosa includere richiesta assistenza dosya",
    "informazioni sicure richiesta assistenza",
    "oscurare screenshot assistenza",
    "non condividere chiavi API con assistenza"
  ],
  "sourceRevision": 2,
  "sourceHash": "e1db40f21ffcd059bfdf272f41aeac16a50d7adfc9013e1b9d1d23e7c1140f9f"
}
---
Prima di inviare una richiesta da **Profilo → Chiedi aiuto**, annota azione, ora e fuso orario esatti, risultato previsto, risultato effettivo, versione del client ed eventuale errore visibile. Rimuovi da messaggio e allegati password, codici di accesso e recupero, chiavi API, cookie e token dei link privati.

Usa la pagina **Chiedi assistenza** dopo aver effettuato l’accesso per ricevere assistenza specifica per il tuo account. Per la procedura completa, leggi [come contattare l’assistenza dosya](/troubleshooting/contact-support).

<figure class="help-screenshot">
  <a href="/screenshots/support-ticket-form-2026-10-12.webp"><img src="/screenshots/support-ticket-form-2026-10-12.webp" alt="Modulo New support ticket di dosya con oggetto conciso, categoria di problema tecnico e dettagli riproducibili." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Usa il modulo New support ticket per una conversazione privata sull’account. Controlla oggetto, descrizione e ogni immagine prima di scegliere Create ticket. <a href="/screenshots/support-ticket-form-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Procedura: prepara dettagli utili per l’assistenza

1. Da **Profilo**, apri **Chiedi aiuto** e scegli **Crea una richiesta**.
2. In **Oggetto**, indica in una riga l’operazione che ha dato errore e il risultato.
3. In **Description**, elenca in ordine le azioni esatte che hanno causato il problema.
4. Aggiungi le righe **Expected** e **Actual** per chiarire la differenza.
5. In **Description**, aggiungi data, ora locale e fuso orario e, se il problema è intermittente, quando l’azione ha funzionato l’ultima volta.
6. Aggiungi la versione dell’app dosya o del browser e il sistema operativo.
7. In **Description**, incolla il testo esatto dell’errore dopo aver rimosso token, URL privati e dati personali.

Usa un esempio innocuo se puoi riprodurre il problema in sicurezza. Per problemi di caricamento o download, indica tipo e dimensione approssimativa del file, destinazione e stato di avanzamento visibile. Per problemi di protocollo o API, indica metodo della richiesta, stato HTTP, data e ora e identificativo della richiesta oscurato.

## Informazioni da rimuovere

Non inviare password, codici di verifica, codici a due fattori, codici di recupero, cookie di sessione, chiavi API, segreti S3, credenziali WebDAV, URL di condivisione privati o numeri completi di carte di pagamento. L’assistenza dosya non ha bisogno di segreti di autenticazione per esaminare una richiesta.

Se un segreto è già visibile in una bozza o in uno screenshot, rimuovi l’allegato e oscura il testo. Se l’hai già inviato o esposto, revocalo o sostituiscilo prima di comunicare all’assistenza che è stato sostituito. Segui [la procedura per attività sospette](/account/suspicious-activity) se non riconosci un accesso all’account.

## Preparare uno screenshot oscurato

- Acquisisci solo il comando, lo stato o l’errore necessario a spiegare il problema.
- Copri nomi di file privati, indirizzi email, percorsi utente locali, dati di pagamento e token dei link.
- Controlla l’immagine oscurata a dimensione intera prima di allegarla.
- Lascia leggibili la dicitura e l’errore, così l’assistenza può individuare il passaggio con problemi.

Il modulo accetta fino a tre immagini PNG, JPEG, WebP o GIF per messaggio. Ogni immagine può arrivare a 5 MiB (5.242.880 byte; il modulo indica il limite come “under 5 MB”). Per maggiori dettagli sulle prove diagnostiche sicure, leggi [come condividere le informazioni diagnostiche in sicurezza](/troubleshooting/support-privacy).

## Risultato previsto

La richiesta descrive un problema riproducibile e include informazioni non segrete sufficienti per esaminarlo. Dopo aver creato la richiesta con **Crea una richiesta**, la conversazione si apre in **Aperto** e puoi aggiungere le prove successive nello stesso thread.

## Guide correlate

- [Contattare l’assistenza con informazioni utili](/troubleshooting/contact-support)
- [Condividere informazioni diagnostiche in sicurezza](/troubleshooting/support-privacy)
- [Reagire ad attività sospette sull’account](/account/suspicious-activity)
