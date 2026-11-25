---
{
  "articleId": "hc-request-uploader-stage-files",
  "locale": "it",
  "revision": 1,
  "title": "Aggiungi più file a una richiesta",
  "summary": "Controlla i file prima di aggiungerli dal selettore, da cartelle, appunti, libreria foto o fotocamera, o trascinandoli. Segui la coda automatica di tre caricamenti.",
  "category": "sharing",
  "articleSlug": "request-uploader-stage-files",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente rispetto al comportamento del codice corrente il 2026-10-14; la distribuzione in produzione non è stata verificata. Fonti: src/pages/upload-request/[token].astro, apps/api/src/lib/upload-request/relative-path.ts, apps/api/src/lib/upload-request/uploader-folder.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts. Correzione circoscritta sul caricamento automatico verificata sul codice il 2026-10-22 rispetto a src/pages/upload-request/[token].astro (percorsi addFiles, start, render, annullamento e ricevuta), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts e test mirati delle richieste pubbliche. Le aggiunte accettate iniziano automaticamente, le righe attive mostrano percentuale e byte, l’annullamento rimuove le righe attive e Cancel all elimina quelle in attesa. Schermate storiche di preparazione e disponibilità e mappe del flusso esaminate visivamente; riferimenti obsoleti rimossi e immagini conservate riferite solo allo stato esaminato corrispondente. La data lastReviewed dell’intero articolo è invariata. Nessuna richiesta o caricamento eseguito in produzione.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "aggiungere file a una richiesta",
    "flusso di caricamento per una richiesta di file",
    "assistenza dosya",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "55b50f1fe41f98bcbcee6115223a8a2840517ecfebf5b5dfdba037a196e31d29"
}
---
I file accettati iniziano a caricarsi appena li aggiungi. Non c’è un pulsante Upload separato né una pausa di revisione garantita. Controlla i file di origine, la destinazione e le regole della richiesta prima di confermare una selezione, trascinare una cartella o incollare file.

## Passaggi

1. Apri la richiesta attiva e leggi la destinazione, il mittente, il messaggio e le condizioni. Inserisci **Your name (optional)** e **Your email (optional)** solo se vuoi usarli per l’etichetta della cartella di chi carica.
2. Controlla i file di origine e l’albero delle cartelle sul dispositivo prima di aggiungerli. Su desktop scegli **Browse files** o **Choose a folder**, fai clic nell’area di rilascio, trascina una struttura di cartelle sulla pagina o incolla file copiati. I dispositivi touch mostrano **Photo library**, **Take a photo** e **Browse files** al posto del trascinamento. Ognuna di queste aggiunte può iniziare subito a inviare i file accettati.
3. Osserva l’elenco dopo ogni aggiunta. Le righe attive mostrano percentuale e byte trasferiti. Le cartelle selezionate o trascinate mantengono le directory relative. Una selezione viene saltata se nome, dimensione, ora di modifica e percorso coincidono con una riga già nella coda locale; è un controllo sulle selezioni duplicate, non un confronto dei byte del contenuto.
4. Rimuovi una riga in attesa o rifiutata aggiunta per errore con il comando ×. Una riga attiva offre **Cancel _filename_** e viene rimossa dopo l’annullamento. Poiché l’invio parte automaticamente, annullare non garantisce che nessun byte sia arrivato a dosya o che un completamento sul server sia stato annullato.
5. Leggi ogni riga indicata come **cannot be sent**. Correggi il problema del file di origine indicato prima di aggiungere un sostituto, che parte anch’esso automaticamente. Le righe accettate in coda occupano posti provvisori; quelle rifiutate o non riuscite non riducono il calcolo locale dei posti rimanenti.
6. Tieni aperta la pagina mentre la coda automatica procede. dosya invia al massimo tre file contemporaneamente. I file oltre 50 MiB vengono divisi in parti da 10 MiB, con un massimo di tre parti in transito per quel file. Attendi le spunte di successo e la ricevuta prima di considerare consegnati i file.

## Risultato previsto

Le righe accettate entrano automaticamente nella coda di trasferimento e mantengono la struttura delle cartelle. Le righe rifiutate prima dell’invio non trasmettono contenuti. Rimuovere una riga in attesa ne impedisce l’avvio locale, ma annullare una riga attiva non prova che non esista una copia sul server. Controlla le righe ricevute e la ricevuta prima di inviare di nuovo o ritirare un invio.

**Annulla tutto** annulla le richieste attive del browser e rimuove le righe in attesa. Aggiungi di nuovo un file annullato solo dopo aver verificato che il server non l’abbia già ricevuto. L’interruzione multipart e il rilascio del posto sono tentativi senza garanzia; consulta la guida al caricamento per gli esiti incerti di completamento e annullamento.
**Quando le cartelle per chi carica sono attive, dosya sceglie la cartella in base a nome, email del destinatario invitato ricavata dal token `?r=` utilizzabile da chi lo possiede, email inserita, cartella radice trascinata e infine codice ospite.**

## Guide correlate

- [Carica in una richiesta](/sharing/request-upload)
- [Risolvi i problemi di una richiesta](/sharing/troubleshoot-file-request)
