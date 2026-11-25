---
{
  "articleId": "hc-slow-transfer",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere un caricamento o download lento",
  "summary": "Confronta un piccolo trasferimento, controlla stato e coda, riduci le attività concorrenti e distingui i ritardi di rete dagli errori di regole o spazio.",
  "category": "troubleshooting",
  "articleSlug": "slow-transfer",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificati il 2026-10-12 stati di trasferimento web inglesi, controlli di caricamento, pagina pubblica di stato, documentazione sulle regioni e codice web e API corrente. Gli screenshot isolati esistenti mostrano le etichette reali della coda e i campi di avanzamento. Codice e documentazione pubblica hanno confermato posizione di archiviazione fissa dello spazio di lavoro, instradamento al nodo periferico più vicino, caricamenti multipart, controlli di concorrenza e download remoti lato server. Non sono stati usati benchmark di banda in produzione o velocità garantite; limitazioni di rete, percorsi VPN e incidenti del servizio variano per utente e momento.",
  "related": [
    "hc-upload-states",
    "hc-large-upload",
    "hc-download-files",
    "hc-failed-upload",
    "hc-storage-usage"
  ],
  "keywords": [
    "caricamento lento",
    "download lento",
    "velocità trasferimento",
    "problema rete",
    "incidente servizio",
    "regione spazio di lavoro",
    "caricamento in coda",
    "larghezza di banda"
  ],
  "sourceRevision": 1,
  "sourceHash": "eaf7d3a697be39434bfe1c7cf772456c385324adda0e7e0b602508b1c510d7b5"
}
---
Inizia identificando lo stato, poi confronta un piccolo trasferimento sullo stesso dispositivo e connessione. Un caricamento **In coda** è in attesa, un **Errore** è un rifiuto o errore e un caricamento attivo con byte che cambiano lentamente indica un problema di velocità.

Controlla lo [stato del servizio dosya](https://status.dosya.dev/) quando più azioni o dispositivi falliscono insieme. Se lo stato è regolare e una sola connessione è coinvolta, prova rete locale, browser e traffico concorrente prima di cambiare procedura.

## Prima di iniziare

- Conserva l’originale da caricare e ogni download locale incompleto.
- Annota nome del file, dimensione approssimativa, ora di inizio e fuso orario, spazio di lavoro, client e stato o errore visibile.
- Evita di avviare ripetutamente lo stesso grande trasferimento. I tentativi duplicati competono per la banda e rendono più difficile leggere le evidenze.
- Controlla [l’uso dello spazio](/uploading/storage-usage), i permessi del ruolo e le regole dei file se il trasferimento è rifiutato. Un errore di quota o permesso non è lentezza di trasmissione.
- Usa un piccolo file innocuo per il confronto. Non caricare dati riservati solo per un test di velocità.

## Passaggi: individuare cosa è lento

1. Apri **Caricamenti** per un caricamento o l’indicatore dei download del browser per un download.
2. Leggi il singolo stato. **In coda** attende un posto; **Caricamento** mostra l’avanzamento; **Errore** indica una causa; **Interrotto** richiede recupero; **Annullato** è stato fermato.
3. Osserva i byte trasferiti per un breve intervallo. Un cambiamento indica un trasferimento attivo, forse lento. La sola percentuale può fermarsi mentre termina una parte o il servizio finalizza il file.
4. Confronta un file piccolo nello stesso spazio di lavoro e direzione. Se funziona, la connessione può essere utilizzabile ma l’originale può evidenziare problemi di durata, dimensione o gestione di molti file.
5. Confronta separatamente caricamento e download. Le connessioni domestiche hanno spesso meno capacità in uscita, quindi un download veloce non prova che un grande caricamento debba essere altrettanto rapido.

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Pagina Upload files di dosya con avanzamento dei byte e stati di esempio Queued, Done, Error, Interrupted e Canceled." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Leggi lo stato prima di considerare lenta una riga. <strong>Queued</strong> attende un posto, mentre il trasferimento dell’archivio attivo mostra percentuale e byte trasferiti. Sono esempi locali controllati. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Passaggi: distinguere cause di rete, client e servizio

1. Apri [status.dosya.dev](https://status.dosya.dev/) in un’altra scheda. Un incidente corrispondente tra utenti o componenti indica il servizio; una pagina regolare non prova che ogni percorso locale funzioni.
2. Metti in pausa sincronizzazioni cloud, streaming, copie di sicurezza e altri grandi trasferimenti non pertinenti. Per caricamenti web, riduci **Opzioni di caricamento → Caricamenti simultanei** affinché meno file condividano la connessione.
3. Mantieni il dispositivo attivo e la scheda aperta. Se possibile, riconnettiti a una rete cablata stabile. Cambi di Wi-Fi, sospensione, riconnessioni VPN e passaggi tra rete mobile e Wi-Fi possono interrompere richieste lunghe.
4. Prova senza VPN o proxy solo se la tua organizzazione lo consente. Un percorso aziendale può essere la causa, ma aggirare un controllo obbligatorio non è un test appropriato.
5. Prova un altro browser aggiornato o la procedura desktop o CLI con lo stesso file innocuo. Un risultato che segue un client indica quel client; uno che segue la connessione indica la rete.
6. Se l’origine ha già un URL pubblico di download diretto, valuta l’integrazione **Download remoto** di dosya. Scarica da server a server e può continuare senza far passare il file dal tuo dispositivo.

## Passaggi: gestire molti file piccoli

1. Controlla se l’attività lenta contiene migliaia di file piccoli. Ogni elemento richiede elenco, controlli e trasferimento anche se il totale dei byte è modesto.
2. Se la procedura lo consente, archivia la cartella in locale e carica un solo archivio. Conserva la cartella originale finché non verifichi archivio e destinazione.
3. Per sincronizzazioni ripetute o automazioni, usa app desktop, CLI, rclone, WebDAV o S3 secondo l’attività. Regola la concorrenza con prudenza e rispetta le quote delle credenziali.
4. Verifica il contenuto finale. Un trasferimento più veloce non serve se l’archiviazione ha modificato metadati necessari o reso impraticabile la collaborazione.

## Risultato previsto

Puoi classificare il problema come attesa di un posto, trasferimento attivo limitato dalla banda, interrotto, rifiutato da regole o quota, specifico di un client o rete oppure coerente con un incidente del servizio. Il piccolo trasferimento controllato e lo stato del servizio danno all’assistenza elementi concreti da esaminare.

Nessun singolo test stabilisce una velocità garantita. La trasmissione cambia con dispositivo di origine, capacità locale in uscita o entrata, percorso, traffico concorrente, numero di file, protocollo e risposta della destinazione.

## Limiti e comportamento delle regioni

- La posizione di archiviazione di uno spazio di lavoro è scelta alla creazione ed è fissa. I file esistenti non si spostano scegliendo o creando un altro spazio di lavoro.
- Caricamenti e download passano dal nodo periferico Cloudflare più vicino prima di raggiungere la posizione di archiviazione dello spazio di lavoro. Residenza dei dati e percorso di rete sono distinti.
- Creare uno spazio di lavoro in un’altra regione non sposta né accelera un trasferimento esistente. Crea una destinazione separata per nuovi file.
- Il caricamento multipart rende meno costoso il recupero dopo una disconnessione; non può superare la banda disponibile di una connessione lenta in uscita.
- Credenziali gratuite API, WebDAV e S3 e link di condivisione pubblici hanno quote di uso equo documentate. Una risposta per limite di frequenza o quota richiede il ripristino o un intervento sulle regole, non una modifica della velocità. Il normale uso web autenticato va diagnosticato dal proprio messaggio.
- dosya non promette un tempo di completamento per un file o una connessione specifici.

## Risoluzione dei problemi

**Un caricamento resta in coda.** Controlla le righe attive e **Caricamenti simultanei**. Lo spazio di lavoro può imporre un limite più basso di caricamenti simultanei. Un elemento in attesa non consuma ancora banda di caricamento.

**Un trasferimento attivo avanza appena.** Ferma il traffico concorrente, mantieni attivo il dispositivo, prova una rete cablata stabile e confronta un piccolo file. Annota i byte trasferiti in un intervallo misurato invece di descriverlo solo come “lento”.

**Tutte le pagine e i trasferimenti falliscono.** Controlla lo stato del servizio e un’altra rete se disponibile. Annota componenti interessati e ora. Non continuare a riprovare un’azione distruttiva o a pagamento durante un incidente.

**Solo i caricamenti sono lenti.** Misura la capacità in uscita della connessione e controlla altri caricamenti. Le connessioni domestiche offrono spesso molta meno banda in uscita che in entrata.

**È coinvolto solo un file grande.** Controlla spazio residuo, dimensione massima e regole sui tipi di file dello spazio di lavoro e messaggio della riga. Vedi [Caricare file grandi](/uploading/large-files) e [recuperare un caricamento fallito](/troubleshooting/failed-upload).

**Una nuova regione sembra più veloce in un test.** Considerala uno spazio di lavoro e un test diversi, non una migrazione o una garanzia. Lo spazio e i file originali restano nella posizione fissa e le normali variazioni del percorso possono influire su una misurazione.

## Domande frequenti

### Cambiare regione dello spazio di lavoro accelera un caricamento esistente?

No. La posizione dello spazio di lavoro è fissa e il trasferimento esistente non si sposta. Un nuovo spazio di lavoro è una destinazione diversa. dosya instrada già i trasferimenti attraverso il nodo periferico più vicino, indipendentemente dalla residenza dei dati.

### Come distinguo un problema di rete da un incidente del servizio?

Confronta stato del servizio, un’altra connessione o dispositivo e un piccolo trasferimento. Un incidente corrispondente tra più utenti indica il servizio; un problema che segue una rete o un client indica una causa locale. Conserva ora e stato esatto per l’assistenza.

### Devo aumentare i caricamenti simultanei?

Solo se la connessione ha capacità disponibile e lo spazio di lavoro lo consente. Una concorrenza più bassa è spesso più stabile per un file grande; una più alta può aiutare con molti file piccoli ma può anche rallentarli singolarmente.

## Guide correlate

- [Capire avanzamento e stati dei trasferimenti](/uploading/progress-and-states)
- [Caricare file grandi con spazio disponibile](/uploading/large-files)
- [Scaricare uno o più file](/uploading/download-files)
- [Risolvere un caricamento fallito](/troubleshooting/failed-upload)
- [Capire l’uso dello spazio e i controlli della quota non superati](/uploading/storage-usage)
