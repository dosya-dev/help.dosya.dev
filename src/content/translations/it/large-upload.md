---
{
  "articleId": "hc-large-upload",
  "locale": "it",
  "revision": 2,
  "title": "Caricare file grandi con lo spazio disponibile",
  "summary": "Controlla spazio e limiti dello spazio di lavoro, mantieni attivo un grande trasferimento e verifica il file completato prima di rimuovere l’originale.",
  "category": "uploading",
  "articleSlug": "large-files",
  "status": "published",
  "lastReviewed": "2026-11-22",
  "verification": "Verifica del codice il 2026-10-14 rispetto a apps/web/src/pages/uploads.tsx, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-limits.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/extension-policy.ts e ai relativi test mirati. Gli screenshot controllati usano dati locali fittizi; nessun file trasferito in produzione. Controllo mirato il 2026-10-23: apps/api/src/lib/upload/body-pipeline.ts definisce MULTIPART_THRESHOLD come 50 × 1024 × 1024 e PART_SIZE come 10 × 1024 × 1024 byte. Corrette le unità esplicative a 50 MiB e 10 MiB; la concorrenza delle parti per file nel browser resta quattro. Nessun trasferimento in produzione. Verifica del codice il 2026-11-22: apps/api/src/lib/upload/part-size.ts usa parti da 10 MiB fino a 10.000 parti, poi ne aumenta la dimensione a MiB interi fino a un massimo di 32 MiB, quindi un file può arrivare al massimo a 10.000 × 32 MiB = 312,5 GiB; apps/api/src/pages/api/upload/init.ts rifiuta un file più grande con HTTP 413. Il tetto di 10.000 parti è il limite multipart documentato del backend di archiviazione.",
  "related": [
    "hc-upload-files",
    "hc-upload-states",
    "hc-failed-upload",
    "hc-free-plan"
  ],
  "keywords": [
    "caricamento file grande",
    "dimensione massima file",
    "spazio di archiviazione residuo",
    "limite caricamento spazio di lavoro",
    "caricamento multipart",
    "caricamento riprendibile",
    "quota di spazio"
  ],
  "sourceRevision": 4,
  "sourceHash": "61cbb72813d71747bd7da2bf7aaa260df5bab58f47d6415d83d16d8087fb2129"
}
---
dosya non fissa un limite di dimensione per file in base al piano: con gli account gratuiti e con quelli a pagamento puoi caricare file delle stesse dimensioni. Un singolo file può arrivare a **312,5 GiB** (circa 335 GB). Entro questo tetto, il limite effettivo è il più basso tra quelli applicabili: spazio residuo dell’account proprietario, assegnazione residua dello spazio di lavoro, **Dimensione massima dei file da caricare**, **Spazio per membro** o limite specifico della credenziale. Le regole su tipo e ruolo possono rifiutare un file anche se la dimensione rientra.

Nell’app web, un file più grande di **50 MiB** usa una sessione multipart riprendibile. Viene diviso in parti da **10 MiB** e il browser può inviarne fino a **quattro dello stesso file contemporaneamente**. I file più piccoli usano una richiesta e ripartono da zero dopo un ricaricamento. Conserva l’originale invariato e disponibile fino alla verifica.

## Prima di iniziare

- Accedi all’[app dosya](https://app.dosya.dev), scegli lo spazio di lavoro di destinazione e verifica che il tuo ruolo permetta di caricarvi file.
- Controlla l’indicatore in fondo alla barra laterale. Appartiene allo spazio attivo; cambiarlo cambia la capacità mostrata.
- Chiedi a proprietario o amministratore se **Impostazioni → Limiti massimi** impone dimensione massima dei file, limite di spazio per membro, limite totale o restrizioni sui tipi.
- Lascia margine oltre la dimensione mostrata del file sorgente. Il suggerimento sul limite è memorizzato fino a **60 secondi** e un’altra scheda o membro può consumare spazio prima della misurazione del server.
- Mantieni attivi scheda e dispositivo e lascia il file sorgente al suo posto finché il risultato mostra **Completato**.

## Passaggi: controlla capacità e limiti

1. **Scegli lo spazio corretto.** Leggine il nome in cima alla barra laterale.
2. **Controlla lo spazio disponibile.** Leggi l’indicatore in fondo alla barra e confronta la quantità disponibile con la dimensione del file sorgente mostrata dal sistema operativo.
3. **Controlla le regole dello spazio.** Se il tuo ruolo consente la modifica pertinente, apri **Impostazioni → Limiti massimi**. Esamina **Dimensione massima dei file da caricare**, **Spazio per membro**, **Limite totale di archiviazione dello spazio di lavoro**, **Caricamenti simultanei massimi**, **Tipi di file consentiti** e **Tipi di file bloccati**. Altrimenti chiedi a un amministratore di leggere i valori.
4. **Usa il limite applicabile più restrittivo.** Lo spazio residuo del piano non prevale su un limite inferiore per file o membro. Un file può rientrare nel piano ed essere comunque rifiutato dalle regole dello spazio.
5. **Scegli un esempio sicuro.** Usa un file non riservato abbastanza grande da provare il flusso ma abbastanza piccolo da lasciare un margine di spazio adeguato.

<figure class="help-screenshot">
  <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp"><img src="/screenshots/large-upload-hard-limits-2026-10-12.webp" alt="Hard limits dello spazio dosya con dimensione massima dei file, spazio per membro e totale, caricamenti simultanei e regole sui tipi." width="704" height="529" loading="lazy" decoding="async" /></a>
  <figcaption>Uno spazio di lavoro può imporre limiti inferiori alla capacità disponibile del piano. Controlla tutti i campi applicabili prima di considerare l’indicatore l’unico vincolo. I valori mostrati sono dati locali fittizi. <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Passaggi: carica e controlla il file grande

1. Apri **Caricamenti** e scegli **Opzioni di caricamento → Cartella**. Conferma la destinazione prima di aggiungere il file.
2. Scegli **Seleziona file**, indica il file originale e conferma. La pagina richiede entrambi i permessi di ruolo **Accedi a Caricamenti** e **Carica file**; se un avviso sostituisce l’area di rilascio, chi gestisce i ruoli deve concedere la capacità mancante.
3. Trova il file in **Coda dei caricamenti** o nell’elenco in basso a destra. Un trasferimento attivo mostra percentuale e byte trasferiti. Un elemento **In coda** attende un posto: non è fallito solo perché un altro file procede prima.
4. Lascia aperta la scheda e attivo il dispositivo. Puoi navigare in un’altra pagina dell’app web dosya mentre l’elenco globale continua, ma uscire dalla scheda o ricaricarla può interrompere l’accesso del browser al file sorgente.
5. Se la connessione è instabile, riduci **Opzioni di caricamento → Caricamenti simultanei**. Il browser offre **1–5** e usa il valore minore tra la tua scelta e **Caricamenti simultanei massimi** dello spazio di lavoro. Se una seconda scheda occupa tutti i posti sul server, dosya attende tre secondi e riprova la riga interessata fino a cinque volte prima di segnalare errore.
6. Attendi **Completato**. Un avanzamento vicino al 100% non è completamento: il servizio deve ancora terminare e registrare il file.

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Pagina Upload files di dosya con grande archivio in caricamento e altri esempi Queued, Done, Error, Interrupted e Canceled." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>L’archivio attivo mostra percentuale e byte. Queued attende un posto; Interrupted offre recupero con il file sorgente originale. Nomi e stati sono esempi locali controllati. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Passaggi: verifica il file completato

1. Conferma che la riga esatta mostri **Completato**.
2. Scegli **Apri file** o **Apri la cartella** dalla riga completata.
3. In **File**, controlla spazio di lavoro, cartella, nome e dimensione mostrata. Per dati importanti, scarica o apri il file completato e usa un tuo checksum o controllo nell’applicazione, se disponibile.
4. Conserva l’originale finché la verifica non riesce. Rimuovere una riga finita dalla coda elimina solo la cronologia visualizzata, senza validare né eliminare il file archiviato.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="Upload queue dosya con esempio completato e azioni Done, View file e Go to location." width="1160" height="460" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Done</strong> conferma che dosya ha completato il trasferimento. Usa <strong>View file</strong> o <strong>Go to location</strong> per esaminare il risultato archiviato prima di rimuovere l’originale. <a href="/screenshots/upload-completed-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Risultato previsto

Il caricamento raggiunge **Completato** e la destinazione contiene il file previsto con nome e dimensione corretti. Puoi aprirlo o scaricarlo e qualsiasi verifica indipendente usata corrisponde all’originale.

Se il file non raggiunge Fatto, conserva l’originale e diagnostica lo stato mostrato. Non dedurre il completamento dal tempo trascorso, da una barra apparentemente piena o da una riga scomparsa.

## Limiti e aspettative di recupero

- Con qualsiasi piano, un singolo file non può superare **312,5 GiB**. Un file più grande viene rifiutato prima che inizi il trasferimento, con l’errore `File is too large. The maximum size for a single file is 312.5 GiB.`
- Entro questo tetto, il limite effettivo è il più basso tra i seguenti: spazio disponibile, dimensione massima dello spazio di lavoro, spazio per membro, spazio totale, regole sui tipi e permesso di caricamento.
- Una sessione multipart conserva le parti confermate dal server. Riprendi chiede al server quali numeri sono arrivati e invia quelli mancanti; un caricamento con una sola richiesta non può riutilizzare byte parziali.
- Dopo un ricaricamento il browser non conserva più l’oggetto del file originale. Una riga **Interrotto** può chiederti di sceglierlo di nuovo. dosya ne controlla nome e dimensione, ma non garantisce così l’integrità del contenuto.
- In questo browser restano solo le **50** righe di trasferimento più recenti. Considera la destinazione in **File**, anziché la cronologia della coda, il riferimento duraturo del completamento.
- I dati del browser possono essere cancellati, le sessioni scadere e le regole cambiare. Il supporto alla ripresa non garantisce recupero indefinito.
- Le quote gratuite di spazio e trasferimento sono separate. Consulta le [quote del piano gratuito](/account/free-plan-allowances) e la policy pubblica attuale prima di pianificare automazioni continuative.

## Risoluzione dei problemi

**Il file è più piccolo dello spazio disponibile ma viene rifiutato.** Confronta la riga con questi messaggi esatti: `File exceeds the N GB size limit for this workspace`, `You've reached your N GB per-member storage limit` o `File type .ext is not allowed in this workspace`. La quantità nella barra laterale non prevale su nessuno di essi.

**Il file resta In coda a lungo.** Controlla le altre righe attive e **Caricamenti simultanei**. Se termina con `You have N uploads in progress. Wait for them to finish before starting more.`, lascia finire un’altra sessione invece di aggiungere ripetutamente la sorgente.

**Il trasferimento mostra Errore.** Leggi il messaggio esatto prima di riprovare. Ripristina la connessione o risolvi il problema indicato di spazio, permessi, destinazione o tipo di file. Premere ripetutamente Riprova non elimina una restrizione dello spazio.

**Il trasferimento mostra Interrotto dopo un ricaricamento.** Espandi l’elenco in basso a destra, scegli **Riprendi** e indica il file originale invariato. Consulta [Risolvere un caricamento non riuscito](/troubleshooting/failed-upload) per il recupero completo.

**Il trasferimento arriva al 100% ma non mostra Fatto.** Mantieni attiva la scheda mentre dosya completa la richiesta. Se passa a Errore o Interrotto, segui quello stato. Controlla File prima di avviare un’altra copia.

**Lo spazio di lavoro è quasi pieno.** Rimuovi dati inutili solo dopo aver controllato versioni, cestino e necessità di conservazione, oppure aggiungi capacità. Conferma lo spazio attivo prima di eliminare.

## Domande frequenti

### Qual è la dimensione massima di un file?

Un singolo file può arrivare a **312,5 GiB** (circa 335 GB), sia nei piani gratuiti sia in quelli a pagamento. Entro questo limite, in pratica puoi caricare un file grande quanto lo spazio disponibile, a meno che lo spazio di lavoro non imponga un limite più basso o un’altra regola.
### Il proprietario può impostare un massimo inferiore?

Sì. Un proprietario o amministratore può configurare **Dimensione massima dei file da caricare** in Hard limits, insieme a regole su membri, spazio totale, concorrenza e tipi di file.

### Posso navigare nell’app durante un grande caricamento?

Sì. La navigazione nell’app web può continuare mentre funziona l’elenco globale. Lascia aperta la scheda: uscire o ricaricarla può interrompere l’accesso del browser al file sorgente.

## Guide correlate

- [Caricare file e cartelle](/uploading/files-and-folders)
- [Capire avanzamento e stati dei trasferimenti](/uploading/progress-and-states)
- [Risolvere un caricamento non riuscito](/troubleshooting/failed-upload)
- [Quote del piano gratuito](/account/free-plan-allowances)
- [Perché i caricamenti grandi non riescono](https://dosya.dev/blog/why-large-uploads-fail)
