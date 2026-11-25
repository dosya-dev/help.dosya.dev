---
{
  "articleId": "hc-request-failed-submission",
  "locale": "it",
  "revision": 1,
  "title": "Seguire un invio non riuscito a una richiesta di file",
  "summary": "Analizza i messaggi esatti dei caricamenti rifiutati o interrotti in una richiesta di file e riprova senza reinviare file già ricevuti.",
  "category": "sharing",
  "articleSlug": "request-failed-submission",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a src/pages/upload-request/[token].astro; apps/api/src/lib/upload-request/guard.ts; apps/api/src/pages/api/upload-request/[token]/upload.ts; apps/api/src/pages/api/upload-request/[token]/multipart/init.ts; e apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts. Il comportamento in produzione non è stato testato.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "invio richiesta non riuscito",
    "operazioni richiesta di file",
    "guida dosya",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "24316748a29cd239adca4053347ea1e77e74661280d62578484364ee09f0ccc0"
}
---
Un elemento non riuscito non è arrivato nell’elenco attivo dei caricamenti del proprietario della richiesta. Analizza il messaggio accanto al file, conserva gli elementi completati e riprova solo quelli non riusciti o annullati. I destinatari non devono avere un account dosya per usare una richiesta pubblica attiva.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" alt="Mappa chiara e scura: leggere un errore di caricamento, risolverne la causa, riprovare un elemento e verificare la ricevuta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Parti dalla risposta esatta per file, così puoi risolvere regole, accesso, spazio o connessione senza duplicare gli invii riusciti. <a class="workflow-map-full" href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Tieni aperta la pagina di caricamento e trova il file non riuscito. Annota nome, dimensione in byte e testo completo dell’errore.
2. Lascia invariati gli elementi completati. La pagina conserva i successi precedenti e riprovare tutta la selezione può creare un secondo file nello spazio di lavoro con nome modificato per il conflitto.
3. Correggi la causa descritta sotto. Se deve cambiare una regola, chiedi al proprietario di aggiornare la richiesta attiva prima di riprovare.
4. Scegli **Riprova** sulla riga non riuscita. I tentativi multipart di file grandi riprendono la stessa sessione attiva e inviano solo le parti mancanti.
5. Se un elemento bloccato non serve più, scegli **Scarta**. dosya interrompe la sessione multipart incompleta e libera il posto riservato al file; non rimuove un altro file già completato.
6. Attendi la ricevuta finale. Indica che il richiedente ha i file, mostra byte totali e ora e include un riferimento. Invialo al proprietario se serve verificare la corrispondenza.

## Leggi il rifiuto esatto

Il browser controlla diverse regole prima di trasferire byte:

- **This file has no extension, so its type cannot be checked** indica che la richiesta accetta solo le estensioni elencate e l’elemento scelto non ne ha una.
- **.ext is not accepted here - send ...** indica un’estensione non inclusa in **Estensioni consentite**.
- **This file is empty** rifiuta un elemento di zero byte.
- **This file is over the X limit for this request** confronta la dimensione locale con **Peso massimo del file (MB)**.
- **There is no slot left on this request** indica che è stato raggiunto il numero massimo di file configurato.

Il server ricontrolla i dati ricevuti. Può restituire **File type .ext is not allowed. Accepted: ...**, **File is too large. Maximum size is X.Y MB** o **This request has reached its file limit.** Fa fede il numero effettivo di byte ricevuti. Un tentativo diretto in una sola parte oltre 50 MiB è rifiutato con **File exceeds the 50 MB limit for a single upload; use the multipart flow**.

I file oltre 50 MiB usano un caricamento multipart con parti da 10 MiB. dosya trasferisce fino a tre file in parallelo e un file multipart può inviare fino a tre parti simultaneamente. Il completamento attende ogni parte prevista; **Only X of Y parts uploaded. Upload remaining parts before completing.** indica che la sessione può ancora riprendere.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Pannello destinatari del proprietario per verificare se l’indirizzo personalizzato interessato è ancora in attesa dopo un invio non riuscito." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Il proprietario può confrontare la ricevuta del mittente con questo pannello; un trasferimento non riuscito non cambia un destinatario in attesa in **Uploaded**. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Errori di accesso, spazio e connessione

**This request has expired** o **This file request has expired** indica che la scadenza è passata; solo il proprietario può estendere la richiesta o crearne un’altra. **This request was closed** e **This file request has been revoked** indicano che il proprietario ha revocato l’accesso. In entrambi i casi i file già ricevuti restano nello spazio di lavoro.

**No request at this link** o **Request not found** indica un token non valido o eliminato. Chiedi al mittente un nuovo link invece di modificare l’URL. **Could not reach dosya.dev** è un problema di rete durante il caricamento della pagina.

Se l’accesso tramite password scade durante un trasferimento, la pagina mette in pausa il lavoro restante e mostra **Your access timed out**. Inserisci la password attuale per continuare; i file già ricevuti non vanno persi. Dopo troppi tentativi errati, **Too many attempts. Unlocking is paused for 15 minutes - ask the sender for the password rather than guessing.** Attendi l’intervallo completo o ottieni la password corretta.

**This upload request can no longer accept files.** indica che la destinazione è stata completamente bloccata dopo la creazione del link. Gli errori di quota richiedono che il proprietario liberi spazio o modifichi la capacità dello spazio di lavoro. Nessuna delle due condizioni si risolve cambiando browser o riprovando ripetutamente.

**The connection dropped. Nothing was saved.** riguarda quel tentativo non riuscito. Riprova quando la connessione è stabile. Una sessione multipart che mostra **Upload session is no longer active - start the upload again** non può riprendere; scegli di nuovo il file per creare una nuova sessione. **Failed to finalize upload in storage** e **Failed to record file** richiedono un nuovo tentativo dopo il ripristino del servizio.

## Note su piattaforme e regole

Chi carica usa la pagina pubblica nel browser su desktop o telefono. I dispositivi con puntatore offrono **Browse files** e **Choose a folder**; quelli touch mostrano **Photo library**, **Take a photo** e **Browse files**. Il proprietario gestisce limiti e destinazione della richiesta nell’app web dosya; desktop e mobile non consentono di cambiare destinazione.

L’accesso al caricamento della richiesta non richiede un ruolo separato per il destinatario né un piano a pagamento. Il proprietario dello spazio di lavoro resta soggetto a quota, scadenza, password, estensioni, dimensione in byte, numero di file e blocchi della destinazione. Un tentativo rifiutato o interrotto libera intenzionalmente il posto riservato; un caricamento completato ne consuma uno.

## Risultato previsto

Si riprova solo l’elemento non riuscito, l’avanzamento arriva al completamento e la ricevuta finale indica byte accettati e ora. Il proprietario vede una sola volta il nuovo file attivo, mentre i caricamenti precedenti rimangono invariati.

## Risoluzione dei problemi

**Il tentativo ripete un errore di estensione o dimensione.** Il file viola ancora le regole attuali. Scegli un file consentito o chiedi al proprietario di cambiare **Estensioni consentite** o **Peso massimo del file (MB)**; rinominare l’estensione non modifica il contenuto effettivo.

**La pagina indica che tutti i posti sono occupati.** Il proprietario deve aumentare **Max file**, rimuovere un caricamento precedente adatto tramite una procedura autorizzata o creare un’altra richiesta. Riprovare non può superare il limite atomico dei posti.

**Il proprietario non trova il file dopo la ricevuta.** Fornisci riferimento, nome del file, numero di byte e ora. Il proprietario dovrebbe controllare destinazione attuale della richiesta, ambito di visibilità e cestino invece di chiederti subito un nuovo invio.

**Un elemento annullato appare di nuovo pronto.** L’annullamento prepara il file per un altro tentativo. Usa **Scarta** per abbandonare la sessione incompleta o rimuovilo dall’elenco se l’interfaccia offre quel controllo.

## Guide correlate

- [Creare una richiesta di file](/sharing/file-request)
- [Gestire una richiesta di file](/sharing/manage-file-request)
