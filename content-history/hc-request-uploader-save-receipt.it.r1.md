---
{
  "articleId": "hc-request-uploader-save-receipt",
  "locale": "it",
  "revision": 1,
  "title": "Salva la ricevuta di invio per una richiesta di file",
  "summary": "Salva l’attestazione di ricezione nella pagina, con i nomi dei file, byte totali, ora locale e riferimento della richiesta prima di cambiare browser o perdere la cronologia del visitatore.",
  "category": "sharing",
  "articleSlug": "request-uploader-save-receipt",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente rispetto al comportamento del codice corrente il 2026-10-14; la distribuzione in produzione non è stata verificata. Fonti: src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/lib/upload-request/visitor.ts. Correzione circoscritta sul caricamento automatico verificata sul codice il 2026-10-22 rispetto a src/pages/upload-request/[token].astro (percorsi addFiles, start, render, annullamento e ricevuta), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts e test mirati delle richieste pubbliche. I file aggiunti e accettati iniziano a caricarsi automaticamente, le righe attive mostrano percentuale e byte, l’annullamento rimuove le righe attive e Cancel all elimina quelle in attesa. Schermate storiche di preparazione e disponibilità e mappe del flusso esaminate visivamente; riferimenti obsoleti rimossi e immagini conservate riferite solo allo stato esaminato corrispondente. La data lastReviewed dell’intero articolo è invariata. Nessuna richiesta o caricamento eseguito in produzione.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "salvare ricevuta caricamento richiesta",
    "flusso caricamento richiesta di file",
    "assistenza dosya",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "878430259e7c4f6c807cfe5136995d8c4a6beb2899803bb0013aa07bb0f1ac37"
}
---
dosya mostra una ricevuta nella pagina dopo che almeno un file è stato caricato; non scarica un file di ricevuta. Se ti serve una prova indipendente, salva la ricevuta visibile prima di uscire.

## Passaggi

1. Tieni aperta la scheda della richiesta finché una riga mostra la percentuale di avanzamento e i byte trasferiti. I file aggiunti e accettati iniziano a caricarsi automaticamente; non c’è un pulsante Upload finale. Attendi che ogni file previsto abbia una spunta di avvenuto caricamento e risulti ricevuto, poi controlla l’attestazione. Uscire durante il trasferimento può far perdere ciò che non è ancora arrivato e il browser può avvisarti prima di lasciare la pagina.
2. Verifica che ogni file previsto compaia sotto **Earlier today** o un altro separatore con data e **Ricevuti**. Le righe non riuscite, sospese o rifiutate non provano la consegna.
3. Leggi l’attestazione sotto l’elenco. Indica chi ha i file, il numero totale di file ricevuti e i byte complessivi, la data e l’ora locali di ricezione e i primi 12 caratteri del token della richiesta come **reference**.
4. Confronta il numero di file e i byte della ricevuta con le righe dei file ricevuti. Un invio misto può mostrare sia il numero di file ricevuti sia quello dei file non riusciti; salva la prova solo dopo aver gestito ogni riga non riuscita.
5. Usa uno screenshot o il comando del browser per stampare su file e conservare l’attestazione visibile e l’elenco dei nomi. Non includere password della richiesta, codice email o URL privato completo in un ticket.
6. Se torni più tardi, usa lo stesso browser o l’URL del destinatario ricevuto via email. L’identità del destinatario funziona su più dispositivi; la cronologia anonima dipende da un cookie del visitatore, specifico per ogni richiesta, che dura fino a 30 giorni.

<figure class="help-screenshot"><a href="/screenshots/request-upload-receipt-2026-10-12.webp"><img src="/screenshots/request-upload-receipt-2026-10-12.webp" alt="Ricevuta della richiesta pubblica con attestazione verde di avvenuta consegna, byte ricevuti, ora locale e riferimento breve della richiesta." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La schermata della ricevuta esaminata mostra la relativa attestazione di avvenuta consegna. Non mostra gli attuali comandi di avvio automatico né prova che tutte le altre righe siano riuscite. Conserva anche l’elenco dei nomi ricevuti se ti serve una prova completa. <a href="/screenshots/request-upload-receipt-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La prova salvata contiene i nomi dei file accettati, i byte complessivi, l’ora della ricevuta e il riferimento breve della richiesta, senza attestare la consegna degli elementi rifiutati o non riusciti.

**La ricevuta comprende lo stato della pagina e l’elenco dei caricamenti precedenti sul server: non è un certificato inviato via email o scaricabile.**
**Rimuovere un caricamento precedente elimina definitivamente quel file e libera un posto nella richiesta.**

## Guide correlate

- [Carica in una richiesta](/sharing/request-upload)
- [Risolvi i problemi di una richiesta](/sharing/troubleshoot-file-request)
