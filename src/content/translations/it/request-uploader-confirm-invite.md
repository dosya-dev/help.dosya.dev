---
{
  "articleId": "hc-request-uploader-confirm-invite",
  "locale": "it",
  "revision": 1,
  "title": "Verificare un invito a una richiesta di file prima di caricare",
  "summary": "Conferma mittente, spazio di lavoro, indirizzo destinatario, regole della richiesta e ricevuta finale prima di inviare file tramite un invito.",
  "category": "sharing",
  "articleSlug": "request-uploader-confirm-invite",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a src/pages/upload-request/[token].astro, apps/api/src/lib/email/file-request-templates.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/unlock.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/lib/upload-request/visitor.ts, apps/api/src/lib/upload-request/uploader-folder.ts e test mirati delle richieste pubbliche. Confermati i dettagli mostrati dalle pagine bloccata e aperta, attribuzione tramite token senza verifica della casella, regole e riferimento visibili, distinzione tra selezione e ricevuta, riconoscimento degli invii precedenti e ritiro definitivo da parte di chi ha caricato. La precedente acquisizione di preparazione manuale è obsoleta e rimossa nella correzione seguente. Correzione circoscritta del caricamento automatico verificata nelle fonti il 2026-10-22 rispetto a src/pages/upload-request/[token].astro (addFiles, start, render, percorsi di annullamento e ricevuta), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts e test mirati. Le aggiunte accettate partono automaticamente, le righe attive mostrano percentuale e byte, l’annullamento rimuove le righe attive e Cancel all elimina quelle in attesa. Acquisizioni e mappe storiche controllate visivamente; riferimenti obsoleti rimossi e immagini conservate descrivono solo lo stato verificato. Data della revisione completa invariata. Nessuna richiesta o caricamento in produzione.",
  "related": [
    "hc-request-upload",
    "hc-request-password",
    "hc-request-troubleshoot",
    "hc-request-recipients",
    "hc-named-recipients"
  ],
  "keywords": [
    "verificare invito richiesta di file",
    "caricamento file cliente sicuro",
    "confermare mittente richiesta caricamento",
    "link caricamento destinatario",
    "raccolta file sicura",
    "verificare regole richiesta di file",
    "ricevuta caricamento"
  ],
  "sourceRevision": 4,
  "sourceHash": "4539f6d4288a41fb81d301e6651ba62b75847f9a9c2180b7070a6007d7d243db"
}
---
Un invito a una richiesta di file permette di inviare file nello spazio di lavoro dosya di un’altra persona senza entrarne a far parte. Conferma mittente e contesto prima di scegliere i file. L’URL specifico del destinatario è utilizzabile da chi lo possiede: può attribuire gli invii all’indirizzo invitato, ma non prova chi abbia aperto l’email.

## Passaggi: controlla il messaggio di invito

Usa una conversazione precedente o un altro canale noto per confermare che la persona o organizzazione attendesse questi file. Nell’invito confronta:

- il nome del mittente;
- titolo e messaggio della richiesta;
- la scadenza indicata, se presente;
- il dominio di destinazione nel link di caricamento.

La pagina di caricamento dovrebbe trovarsi su dosya.dev. Una pagina copiata, un URL abbreviato o un dominio simile non diventano affidabili perché usano il marchio dosya. Non inserire password dell’account dosya, chiavi API, chiavi di recupero o dati di pagamento in una pagina di richiesta file.

Se la richiesta è inattesa, contatta il mittente tramite un indirizzo o numero noto invece di rispondere solo al nuovo messaggio.

## Verifica la pagina pubblica prima di scegliere file

1. Apri l’URL completo dell’invito in un browser aggiornato.
2. Leggi il nome dello spazio di lavoro in alto e la riga **Requested by** quando il nome del richiedente è disponibile.
3. **Verifica lo scopo.** Confronta titolo e messaggio visibili con il lavoro che hai accettato di fornire.
4. Controlla **Sending as**. Se l’invito è specifico per destinatario, dovrebbe mostrare il tuo indirizzo email e nascondere il campo email libero.
5. Controlla **Accepts**, **Per file** e **Slots** quando queste regole sono presenti.
6. Annota **La tua cartella** e **Your code** se il richiedente ha attivato cartelle separate per mittente.
7. Tieni a disposizione **Reference** mostrato se devi descrivere la richiesta al mittente.
8. **Leggi la destinazione.** I file vanno nello spazio di archiviazione dosya dello spazio di lavoro indicato e solo i suoi membri possono aprirli tramite lo spazio di lavoro.

Il valore destinatario nell’URL si risolve direttamente nell’indirizzo registrato. Questa procedura non invia un codice di verifica di sei cifre via email. Un invito inoltrato può quindi mostrare l’indirizzo di un’altra persona e attribuirgli il successivo caricamento completato. Chiedi un invito personale se **Sending as** è errato.

## Sblocca una richiesta protetta in sicurezza

Una richiesta protetta da password mostra inizialmente un contesto limitato: titolo, richiedente se disponibile e spazio di lavoro di destinazione. Nasconde messaggio, regole dei file e selettore.

Ottieni la password della richiesta dal mittente tramite il canale concordato. Non è la password del tuo account dosya. Inseriscila in **Password**, completa la verifica umana se mostrata e scegli **Sblocca**.

Sono consentiti cinque tentativi per token della richiesta e IP del client in 15 minuti. Lo sblocco riuscito crea un accesso nel browser di 30 minuti. Se durante il trasferimento compare **Your access timed out**, inserisci il segreto attuale e scegli **Unlock and continue**.

Dopo lo sblocco ripeti i controlli su mittente, destinatario e regole dei file perché questi dettagli erano nascosti prima.

## Controlla i file prima di aggiungerli e segui This transfer

I file accettati iniziano a caricarsi appena li aggiungi. Non c’è un pulsante Upload finale. Prima di confermare una selezione, trascinare file o incollarli nella pagina:

1. Controlla nome e contenuto di ogni file sul dispositivo. Escludi file non pertinenti o riservati prima di aggiungerli.
2. **Controlla le dimensioni.** Confronta ogni file di origine con il limite per file e resta entro i posti disponibili.
3. **Controlla i percorsi delle cartelle.** Esamina la struttura di origine affinché contenga solo gli elementi desiderati.
4. Compila **Your name (optional)** solo se il nome aiuta il destinatario; è testo libero e non verificato.
5. Scegli **Browse files**, **Choose a folder** o l’azione foto/fotocamera disponibile su un dispositivo touch. Confermare la selezione aggiunge i file e avvia automaticamente le righe accettate.
6. Controlla **This transfer** per avanzamento, motivi di rifiuto e segni di successo. Una riga in attesa può essere rimossa; una riga attiva può essere annullata. Né l’annullamento né l’assenza di ricevuta dimostrano che non esista una copia sul server.

Il solo nome nell’elenco non prova la consegna. Il trasferimento potrebbe essere già attivo; usa le righe riuscite, la ricevuta e gli invii precedenti visibili al ritorno per verificare l’esito.

Per una raccolta sconosciuta, un piccolo esempio non riservato può confermare che la richiesta accetti il formato previsto. Non usare documenti di identità, password o segreti di produzione come prova.

## Conferma cosa ha ricevuto dosya

Durante il trasferimento ogni riga mostra byte e percentuale. Al completamento il file passa al registro datato e appare un timbro che indica che il richiedente ha il file o i file. Il timbro include byte totali ricevuti, data e ora locali e riferimento della richiesta.

La ricevuta indica che dosya ha registrato il file per la richiesta. Non significa che il richiedente abbia aperto, approvato o conservato il contenuto.

Tornando con lo stesso URL destinatario, dosya può mostrare su un altro dispositivo i file precedenti associati a quell’indirizzo invitato. Un visitatore anonimo del link base viene invece riconosciuto tramite un cookie del browser; cambiare browser può far perdere quella cronologia anonima.

Non reinviare un file solo perché non è arrivata un’email di conferma. Controlla prima la ricevuta nella pagina o chiedi al proprietario di esaminare il dettaglio della richiesta.

## Ritira un invio errato

Finché la richiesta resta attiva, il controllo di rimozione accanto a un elemento precedente **Ricevuti** permette alla persona che l’ha caricato di ritirarlo. dosya lo autorizza tramite il token destinatario e/o il cookie del visitatore usati per il caricamento.

La rimozione è definitiva. Elimina file, versioni e link di condivisione associati, libera spazio misurato nello spazio di lavoro e restituisce il posto nella richiesta. Non sposta l’elemento in **Eliminato**, quindi il proprietario non può ripristinarlo dal cestino.

Il controllo non può ritirare un file caricato da un’altra persona. Smette anche di funzionare alla scadenza o revoca della richiesta. Contatta subito il proprietario se una richiesta chiusa contiene un invio errato.

Una successiva eliminazione del proprietario da **File** funziona diversamente: è recuperabile finché conservata, continua a occupare spazio di lavoro e non restituisce un posto nella richiesta di file.

## Fermati e verifica indipendentemente se

- La richiesta è arrivata senza contesto precedente.
- Spazio di lavoro, richiedente, titolo o scopo differiscono da quanto concordato.
- **Sending as** indica un altro indirizzo.
- L’URL è incompleto, abbreviato o fuori dal dominio dosya previsto.
- Le regole visibili richiedono tipi di file più ampi o più dati di quanto concordato.
- La pagina chiede credenziali dell’account invece della sola password della richiesta.
- La richiesta mostra **No request at this link**, **This request has expired** o **This request was closed**.

Per una richiesta scaduta il proprietario può impostare una scadenza futura. Una richiesta revocata non può essere riattivata; deve emettere un altro token.

## Risoluzione dei problemi

**L’URL dell’invito si apre ma il mio indirizzo manca.** Potresti avere il link base o un valore destinatario non valido. Chiedi al proprietario di reinviare il tuo invito specifico se l’attribuzione conta.

**La pagina mostra l’email di un’altra persona.** Esci senza caricare. Un link destinatario inoltrato registrerebbe i tuoi file sotto quell’indirizzo.

**Un file selezionato viene rifiutato.** Segui il messaggio specifico su estensione, dimensione, file vuoto o posti. Non mascherare il contenuto rinominando il suffisso.

**La connessione si è fermata dopo l’inizio.** Mantieni aperta la pagina. Per file grandi **Riprova** può riutilizzare la stessa sessione su quella pagina; aggiornarla perde gli oggetti File selezionati nel browser. Controlla la ricevuta datata prima di ricominciare.

**Non puoi confermare il mittente.** Lascia la pagina e contatta l’organizzazione tramite un canale ufficiale già noto e affidabile.

## Risultato previsto

Il contesto della richiesta corrisponde all’accordo, **Sending as** mostra il tuo indirizzo se personalizzato, ogni elemento scelto rispetta le condizioni visibili e il registro finale datato indica esattamente cosa ha ricevuto dosya.

## Guide correlate

- [Caricare file tramite una richiesta](/sharing/request-upload)
- [Sbloccare una richiesta protetta da password](/sharing/request-password)
- [Risolvere un caricamento rifiutato o incompleto](/sharing/troubleshoot-file-request)
- [Invitare e seguire i mittenti](/sharing/request-recipients)
- [Verificare un invito nominativo alla condivisione](/sharing/named-recipients)
