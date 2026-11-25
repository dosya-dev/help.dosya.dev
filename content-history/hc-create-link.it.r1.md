---
{
  "articleId": "hc-create-link",
  "locale": "it",
  "revision": 1,
  "title": "Crea un link sicuro per condividere file",
  "summary": "Crea e prova un URL di condivisione nel cloud con accesso, password, scadenza e controlli di download adatti ai destinatari e alle regole dello spazio di lavoro.",
  "category": "sharing",
  "articleSlug": "create-link",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente esaminato localmente il 2026-10-14 rispetto a apps/web/src/components/share-modal.tsx, apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/files/[id]/share.ts, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/expiry.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/share/downloads.ts, apps/api/src/lib/share/download-session.ts, apps/api/src/lib/share/egress.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/lib/share/view-only-image.ts, apps/api/src/lib/share/view-only-image.unit.test.ts, alle route di condivisione pubblica e ai test mirati. Verificate le etichette correnti, vincoli di ruolo e spazio di lavoro, destinatari pubblici o limitati, limiti di password, scadenza e download e conteggio delle sessioni di byte di anteprima, distribuzione delle immagini View only per formato, limiti del piano Free, blocchi configurati e sblocchi personali, esiti delle notifiche, percorsi distinti di completamento del link e invio email, revoca immediata, campi titolo e messaggio della richiesta By link e valori salvati nella pagina di condivisione. Correzione verificata il 2026-10-23 rispetto a apps/web/src/components/share-modal.tsx:348-350,409-410; apps/api/src/pages/api/files/[id]/share.ts; apps/api/src/lib/share/create.ts:91-93,214-216,373,435; e apps/api/src/lib/share/create.unit.test.ts:505-507. L’attuale richiesta By link salva nella condivisione titolo e messaggio senza gli spazi iniziali e finali. Le acquisizioni esistenti della creazione e del risultato sono state esaminate e restano accurate.",
  "related": [
    "hc-password-link",
    "hc-named-recipients",
    "hc-share-disable-downloads",
    "hc-link-expiry",
    "hc-revoke-link",
    "hc-folder-link"
  ],
  "keywords": [
    "creare link sicuro condivisione file",
    "URL condivisione file cloud",
    "link file protetto da password",
    "condividere file con scadenza",
    "condivisione privata destinatari",
    "link file sola visualizzazione"
  ],
  "sourceRevision": 7,
  "sourceHash": "482bc24b474aea4d1041876d83b83fd27de5b164ba971cf7a4921bc05bd350ef"
}
---
In **File**, scegli **Condividi** per un file caricato, scegli **Tramite link** per un URL pubblico o **Via email** per destinatari specifici, configura i controlli di accesso e prova il risultato in privato prima di inviarlo.

## Prima di iniziare

- Verifica lo spazio di lavoro attivo, il nome del file e il completamento del caricamento. L’URL di condivisione punta all’elemento selezionato nello spazio di lavoro; non carica un file sostitutivo.
- Il tuo ruolo richiede il permesso **Crea link di condivisione**. Un membro limitato a una cartella può condividere solo elementi nel sottoalbero assegnato.
- Un elemento nascosto risulta non disponibile al membro da cui è nascosto. Un elemento o una cartella madre con **Full lock** configurato non può ricevere un link pubblico, anche se la sessione corrente del membro dispone di uno sblocco personale.
- Decidi se l’URL può essere inoltrato. **Tramite link** è pubblico per chiunque lo possieda, nel rispetto di password, scadenza e altri controlli. **Via email** può limitare l’accesso agli indirizzi verificati.
- Non inserire URL sensibili e password in richieste pubbliche o screenshot.

## Passaggi

### Scegli chi può aprire il link

1. Apri **File**, trova il file il cui caricamento è stato completato e scegli **Condividi** dal menu della riga o della scheda oppure dal menu del tasto destro.
2. Verifica il nome dell’elemento sotto l’intestazione **Condividi**.
3. Scegli la modalità di condivisione adatta ai destinatari:
   - **Tramite link** mostra **Chiunque abbia il link può accedere a questo file.** Crea un URL utilizzabile da chi lo possiede e non invia inviti.
   - **Via email** accetta fino a 50 indirizzi validi distinti. Per un link privato lascia selezionato **Only these people can open it.** Ogni visitatore deve inserire un indirizzo invitato e un codice monouso inviato a quell’indirizzo.
4. Per l’accesso limitato via email considera i tempi: il codice dura 15 minuti, consente cinque tentativi errati e l’autorizzazione ottenuta dal destinatario dura fino a 30 minuti. Inoltrare solo l’URL non aggiunge un altro indirizzo.

<figure class="help-screenshot">
  <a href="/screenshots/share-by-link-2026-10-10.webp">
    <img src="/screenshots/share-by-link-2026-10-10.webp" alt="Finestra di condivisione per project-notes.txt con condivisione tramite link scelta, scadenza a 7 giorni e comando per generare il link." width="454" height="394" loading="lazy" decoding="async" />
  </a>
  <figcaption>Usa <strong>By link</strong> per un URL pubblico utilizzabile da chi lo possiede, verifica <strong>Expires in</strong> e generalo solo dopo aver confermato l’elemento mostrato. <a href="/screenshots/share-by-link-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption>
</figure>

### Configura scadenza e comportamento del download

1. Controlla **Scade tra**. Le opzioni web sono **1 ora**, **24 ore**, **7 giorni**, **30 giorni**, **90 giorni**, **Data personalizzata…** e **Mai**.
2. La data e l’ora personalizzate devono essere almeno un minuto e non più di 3.650 giorni nel futuro. Le regole dello spazio di lavoro possono abbreviare senza avviso una scelta più lunga e impostare il valore iniziale: controlla la scadenza salvata dopo la creazione.
3. Espandi **Opzioni avanzate** e applica solo i controlli necessari:
   - **Password (facoltativa)** richiede almeno otto caratteri dopo la rimozione degli spazi iniziali e finali. È indipendente dalla verifica email del destinatario.
   - **Sola lettura.** blocca il normale download come allegato e fornisce anteprime inline idonee. JPEG, PNG e HEIC vengono ricodificati in WebP con lato maggiore limitato a 1.600 px. WebP, AVIF, GIF, SVG, BMP e ICO non hanno quel decodificatore sul server e possono essere mostrati inline con i byte originali: View only non garantisce quindi che ogni anteprima di immagine nasconda i byte originali. Qualsiasi contenuto visibile può comunque essere acquisito.
   - **Remove photo metadata.** rimuove dalle foto condivise i metadati di posizione, fotocamera e ora dello scatto, lasciando invariato l’originale nello spazio di lavoro.
   - **Limite di download (facoltativo)** accetta un numero intero da 1 a 10.000. La prima sessione di byte idonea per anteprima o download occupa un posto, anche per un’anteprima View only. Le successive richieste Range dello stesso file nella sessione firmata di un’ora riutilizzano quel posto; un nuovo browser o una sessione successiva può consumarne un altro.
4. La finestra attuale mostra anche **Titolo (facoltativo)**. L’attuale richiesta **Tramite link** salva con la condivisione **Titolo (facoltativo)** e messaggio senza gli spazi iniziali e finali e li mostra sulla pagina del destinatario. Imposta un titolo chiaro quando il solo nome del file non identifica l’invio; verifica i valori salvati in **Condiviso** dopo la creazione.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp">
    <img src="/screenshots/share-password-2026-10-10.webp" alt="Controlli avanzati di condivisione: password, sola visualizzazione, rimozione dei metadati e limite di download." width="454" height="748" loading="lazy" decoding="async" />
  </a>
  <figcaption>Apri <strong>Advanced options</strong> per combinare password, anteprima in sola visualizzazione, rimozione dei metadati delle foto e limite numerico di download prima della creazione dell’URL. <a href="/screenshots/share-password-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption>
</figure>

### Crea e verifica l’invio

1. In **Tramite link**, genera e copia l’URL; in **Via email**, invia gli inviti:
   - Per **Tramite link**, scegli **Genera link**, attendi **Link di condivisione creato**, usa l’icona di copia e scegli **Fatto**. La copia automatica negli appunti è confermata da **Link copied — Share link copied to clipboard.**
   - Per **Via email**, scegli **Invia**. L’avviso di riuscita indica quanti indirizzi hanno ricevuto l’invito ed elenca gli errori. La finestra poi si azzera e si chiude; non mostra **Link di condivisione creato** né un risultato di copia.
2. Apri **Condiviso → Da me** e controlla la riga salvata. I dettagli indicano chi può aprirlo, la scadenza salvata, lo stato della password e **Downloads: Allowed** oppure **Solo lettura**. Qui puoi anche recuperare l’URL salvato dopo la chiusura della finestra email.
3. Per un link pubblico utilizzabile da chi lo possiede, apri l’indirizzo copiato in una finestra privata. Per l’invio email limitato, recupera l’indirizzo da **Condiviso → Da me** e provalo con una casella invitata che possa ricevere il codice monouso.
4. Conferma l’elemento, la richiesta di password, la verifica del destinatario, la scadenza e il comportamento del download desiderati. Non aprire i byte del file durante la prova di una consegna con un solo posto: anche un’anteprima inline idonea consuma l’unico posto. Usa un limite di almeno due se devono riuscire sia la prova dei byte in finestra privata sia una sessione del destinatario.
5. Distribuisci un indirizzo **Tramite link** solo dopo il controllo, inviando la password separatamente quando possibile. **Via email** ha già inviato gli inviti; correggi e riprova gli indirizzi segnalati come non riusciti invece di attendere un risultato di link generato.

<figure class="help-screenshot">
  <a href="/screenshots/share-created-2026-10-10.webp">
    <img src="/screenshots/share-created-2026-10-10.webp" alt="Risultato della creazione del link con URL generato, icona di copia e comando di chiusura." width="454" height="331" loading="lazy" decoding="async" />
  </a>
  <figcaption>Copia l’indirizzo generato completo prima di scegliere <strong>Done</strong>, poi usa lo stesso indirizzo per la prova privata del destinatario. <a href="/screenshots/share-created-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption>
</figure>

## Risultato previsto

La nuova riga compare in **Condiviso → Da me** con l’elemento selezionato, la scadenza finale, lo stato della password, ambito dei destinatari e modalità di download. Il visitatore nella finestra privata raggiunge il file previsto e incontra ogni verifica configurata prima di ricevere i dati protetti.

## Limiti del piano e dello spazio di lavoro

- Chi crea con il piano Free può avere cinque link di condivisione attivi tra gli spazi di lavoro. Il rifiuto esatto è **The free plan allows 5 active share links at a time. Revoke one, let one expire, or upgrade for unlimited links.**
- I link Free sono limitati a sette giorni anche se si sceglie **Mai** o una durata maggiore. Prevale un limite massimo più restrittivo dello spazio di lavoro.
- Gli URL revocati e scaduti non occupano più un posto tra i link attivi.
- Il traffico di condivisione pubblica di un account Free dispone di una quota di 10 GiB per giorno UTC. Quando è esaurita, i destinatari vedono **This link's owner has reached their free plan's daily share-transfer allowance. Try again later - or the owner can upgrade for unmetered sharing.**
- Uno spazio di lavoro può disattivare i link di condivisione, richiedere una password per tutti, impostare una scadenza predefinita o limitarne la durata massima.
- Un link multifile supporta da 1 a 100 file. Una selezione di 101 viene rifiutata con **Maximum 100 files per share link**.

Questi limiti riguardano ciò che viene effettivamente salvato, non solo ciò che mostra il modulo. Verifica la riga finale in **Condiviso** prima della distribuzione.

## Blocchi, elementi nascosti e modifiche successive

La creazione di link pubblici ignora intenzionalmente lo sblocco temporaneo di un membro. Se il file scelto o una cartella madre ha **Full lock** configurato, rimuovi o modifica quel blocco con l’autorizzazione appropriata oppure condividi una copia separata. Un file nascosto viene segnalato come non trovato a chi ha un ruolo che non consente di vederlo.

Se un elemento riceve **Full lock** o viene nascosto al creatore dopo la creazione dell’URL, l’accesso pubblico viene bloccato all’apertura. Rimuovere il blocco o rendere visibile l’elemento può rendere di nuovo raggiungibile un link non modificato né revocato. La revoca è diversa: disattiva definitivamente il token.

Anche un’impostazione **Solo lettura** sull’elemento rende il link effettivamente di sola visualizzazione, anche se il link è stato creato consentendo i download. Gli sblocchi personali non aggirano mai queste decisioni sui link pubblici.

## Revoca e conseguenze irreversibili

Apri **Condiviso → Da me**, trova la riga esatta, scegli **Revoca il link di condivisione** e conferma **Revoca**. Le richieste successive restituiscono subito **This share link has been revoked**. L’URL non può essere riattivato; creane un altro quando l’accesso deve riprendere.

La revoca non elimina il file di origine, non ritira le copie scaricate o le email già consegnate e non modifica gli altri URL attivi dello stesso elemento. Controlla tutte le righe se l’elemento non deve più essere condiviso in nessun luogo.

## Risoluzione dei problemi

**La generazione indica che la condivisione è disattivata o serve una password.** Segui la regola dello spazio di lavoro indicata nel messaggio visualizzato. Solo un amministratore autorizzato dello spazio di lavoro dovrebbe modificare questi controlli.

**La scadenza scelta è più breve in Shared.** I limiti del piano Free e dello spazio di lavoro abbreviano le scelte più lunghe. Fanno fede la data e l’ora salvate.

**Il modulo segnala un file bloccato o mancante.** Verifica di poter vedere l’elemento con il tuo ruolo e che non sia protetto da un Full lock. Reinserire una password di sblocco personale non autorizza un token pubblico persistente.

**Un destinatario privato non può continuare.** Deve usare esattamente l’indirizzo invitato. I codici monouso scadono dopo 15 minuti e vengono sostituiti quando ne viene inviato uno nuovo. Dopo cinque tentativi errati, richiedi un altro codice.

**Il limite di download si è esaurito troppo presto.** L’anteprima o il download in una finestra privata può consumare un posto. Le richieste Range per un file nella stessa sessione firmata di un’ora vengono contate insieme, ma un altro browser, un altro file o una sessione successiva può occupare un altro posto.

**Il destinatario riceve un messaggio sul trasferimento del piano Free.** Attendi il rinnovo della quota giornaliera UTC o chiedi al proprietario dell’account di cambiare piano. Generare un altro link dallo stesso account Free non crea una quota separata.

## Domande frequenti

### Un destinatario pubblico deve avere un account dosya?

No. Un visitatore **Tramite link** apre la pagina pubblica secondo i controlli dell’URL. L’accesso limitato **Via email** richiede di dimostrare il controllo di una casella invitata invece di richiedere l’appartenenza allo spazio di lavoro.

### Posso modificare l’URL dopo averlo inviato?

L’API autenticata supporta aggiornamenti diretti di varie impostazioni, mentre l’attuale procedura web crea e revoca link. Usa i controlli presenti nella tua interfaccia e ripeti la prova dopo ogni modifica.

### La password di condivisione equivale a Full lock?

No. Una password di condivisione protegge quell’URL. **Full lock** è impostato sull’elemento o sull’albero di cartelle dello spazio di lavoro e blocca la creazione o l’accesso pubblico indipendentemente dallo sblocco temporaneo di un membro.

## Guide correlate

- [Proteggere un link di condivisione con password](/sharing/password-link)
- [Limitare un link a destinatari specifici](/sharing/named-recipients)
- [Disattivare i download con la sola visualizzazione](/sharing/share-disable-downloads)
- [Impostare e verificare la scadenza del link](/sharing/link-expiry)
- [Revocare un URL di condivisione](/sharing/revoke-link)
- [Condividere una cartella cloud](/sharing/folder-link)
