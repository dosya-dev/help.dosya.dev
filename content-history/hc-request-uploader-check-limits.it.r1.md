---
{
  "articleId": "hc-request-uploader-check-limits",
  "locale": "it",
  "revision": 1,
  "title": "Controlla i limiti della richiesta di file prima di caricare",
  "summary": "Controlla le estensioni accettate, la dimensione per file e i posti disponibili prima del trasferimento, poi verifica i rifiuti dovuti alla quota o a caricamenti concorrenti.",
  "category": "sharing",
  "articleSlug": "request-uploader-check-limits",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente rispetto al comportamento del codice corrente il 2026-10-14; la distribuzione in produzione non è stata verificata. Fonti: src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/lib/upload-request/guard.ts. Correzione circoscritta sul caricamento automatico verificata sul codice il 2026-10-22 rispetto a src/pages/upload-request/[token].astro (percorsi addFiles, start, render, annullamento e ricevuta), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts e test mirati delle richieste pubbliche. Il caricamento degli elementi accettati inizia automaticamente, le righe attive mostrano percentuale e byte, l’annullamento rimuove le righe attive e Cancel all elimina quelle in attesa. Schermate storiche di preparazione e disponibilità e mappe del flusso esaminate visivamente; riferimenti obsoleti rimossi e immagini conservate riferite solo allo stato esaminato corrispondente. La data lastReviewed dell’intero articolo è invariata. Nessuna richiesta o caricamento eseguito in produzione.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "controllare limiti di caricamento richiesta",
    "flusso di caricamento richiesta di file",
    "assistenza dosya",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "bbe21bde82501115a33dda18fde9a7726886a2e7cdd29508dd41c858f435777a"
}
---
La pagina della richiesta elenca solo i limiti configurati dal proprietario. Controlla **Accepts**, **Per file** e **Slots** prima di scegliere i file; anche una selezione conforme può essere rifiutata se manca spazio nello spazio di lavoro.

## Passaggi

1. Apri l’URL completo della richiesta. Se la pagina mostra **This request has expired**, **This request was closed** o **No request at this link**, chiedi al mittente un link aggiornato prima di scegliere qualsiasi elemento.
2. Leggi il blocco delle condizioni. **Accepts** elenca le estensioni consentite, **Per file** indica la dimensione massima di ogni file e **Slots** mostra il numero di posti rimasti rispetto al massimo della richiesta.
3. Confronta le estensioni senza distinguere maiuscole e minuscole, includendo il punto iniziale. Un file senza estensione viene rifiutato se ci sono restrizioni sul tipo e un file di zero byte viene sempre rifiutato.
4. Confronta la dimensione effettiva di ogni file con **Per file**; non sommare le dimensioni di più file piccoli per confrontarle con quel valore. I file oltre 50 MiB usano un trasferimento multipart riprendibile in parti da 10 MiB, ma rispettano lo stesso limite per file.
5. Scegli un numero di file che non superi i posti rimasti. Gli elementi accettati vengono subito conteggiati nel limite provvisorio locale e il loro caricamento parte automaticamente. Un altro utente potrebbe comunque occupare l’ultimo posto sul server prima che il tuo trasferimento lo riservi.
6. Aggiungi solo i file che intendi inviare, poi osserva ogni riga dell’elenco. Non c’è un pulsante Upload separato. Le righe rifiutate spiegano perché i file non possono essere inviati. La quota del server, una destinazione appena bloccata o **This request has reached its file limit.** possono comunque impedire il caricamento di un file altrimenti valido.

## Risultato previsto

Solo i file conformi alle regole mostrate su estensione, dimensione e posti entrano nella coda dei caricamenti; i rifiuti successivi del server restano visibili sulle righe non riuscite.

**La pagina non può mostrare lo spazio rimasto al proprietario nello spazio di lavoro: non hai quindi un valore della quota da controllare in anticipo.**
**Una richiesta può chiudersi tra il controllo locale e la ricezione del trasferimento; il server verifica di nuovo ogni condizione.**

## Guide correlate

- [Carica in una richiesta](/sharing/request-upload)
- [Risolvi i problemi di una richiesta](/sharing/troubleshoot-file-request)
