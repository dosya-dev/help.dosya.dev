---
{
  "articleId": "hc-large-upload",
  "locale": "it",
  "revision": 3,
  "title": "Caricare file di grandi dimensioni entro lo spazio disponibile",
  "summary": "Controlla lo spazio e i limiti dello spazio di lavoro, porta a termine un grande trasferimento e verifica il file caricato prima di eliminare l’originale.",
  "category": "uploading",
  "articleSlug": "large-files",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verifica del codice il 2026-10-14 rispetto a apps/web/src/pages/uploads.tsx, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-limits.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/extension-policy.ts e ai relativi test mirati. Gli screenshot controllati usano dati locali fittizi; nessun file trasferito in produzione. Controllo mirato il 2026-10-23: apps/api/src/lib/upload/body-pipeline.ts definisce MULTIPART_THRESHOLD come 50 × 1024 × 1024 e PART_SIZE come 10 × 1024 × 1024 byte. Corrette le unità esplicative a 50 MiB e 10 MiB; la concorrenza delle parti per file nel browser resta quattro. Nessun trasferimento in produzione. Verifica del codice il 2026-11-22: apps/api/src/lib/upload/part-size.ts usa parti da 10 MiB fino a 10.000 parti, poi ne aumenta la dimensione a MiB interi fino a un massimo di 32 MiB, quindi un file può arrivare al massimo a 10.000 × 32 MiB = 312,5 GiB; apps/api/src/pages/api/upload/init.ts rifiuta un file più grande con HTTP 413. Il tetto di 10.000 parti è il limite multipart documentato del backend di archiviazione.",
  "related": [
    "hc-upload-files",
    "hc-upload-states",
    "hc-failed-upload",
    "hc-free-plan"
  ],
  "keywords": [
    "caricamento file grandi",
    "dimensione massima file",
    "spazio di archiviazione residuo",
    "limite caricamento spazio di lavoro",
    "caricamento multipart",
    "caricamento riprendibile",
    "quota di spazio"
  ],
  "sourceRevision": 5,
  "sourceHash": "06716753243d837e30f5982f697f95ee087eb34ffdfa873a9dedbe54800d34d9"
}
---
dosya non fissa un limite di dimensione per file in base al piano: con gli account gratuiti e con quelli a pagamento puoi caricare file delle stesse dimensioni. Nell’app web un singolo file può arrivare a **312,5 GiB** (circa 335 GB). WebDAV è diverso: un singolo caricamento WebDAV si ferma a circa 100 MB, come spiega la [guida ai trasferimenti WebDAV](/integrations/webdav-transfer-files). Entro questo tetto, il limite effettivo è il più basso tra quelli applicabili: spazio residuo dell’account del proprietario, assegnazione residua dello spazio di lavoro, **Dimensione massima dei file da caricare**, **Spazio per membro** o il limite specifico della credenziale. Le regole su tipo e ruolo possono rifiutare un file anche se la dimensione rientra.

Nell’app web, un file più grande di **50 MiB** usa una sessione multipart riprendibile. Viene diviso in parti da **10 MiB** e il browser può inviarne fino a **quattro dello stesso file contemporaneamente**. I file più piccoli usano una sola richiesta e, se ricarichi la pagina, ripartono da zero. Conserva l’originale invariato e disponibile fino alla verifica.

## Prima di iniziare

- Accedi all’[app dosya](https://app.dosya.dev), scegli lo spazio di lavoro di destinazione e verifica che il tuo ruolo permetta di caricarvi file.
- Controlla l’indicatore in fondo alla barra laterale. Si riferisce allo spazio attivo: se cambi spazio, cambia anche la capacità mostrata.
- Chiedi al proprietario o a un amministratore se **Impostazioni → Limiti massimi** impone dimensione massima dei file, limite di spazio per membro, limite totale o restrizioni sui tipi.
- Lascia un margine rispetto alla dimensione del file sorgente. L’indicazione del limite resta in cache fino a **60 secondi** e un’altra scheda o un altro membro può occupare spazio prima che il server lo misuri.
- Tieni aperta la scheda e attivo il dispositivo, e non spostare il file sorgente finché la riga non mostra **Completato**.

## Passaggi: controlla capacità e limiti

1. **Scegli lo spazio corretto.** Controlla il nome in cima alla barra laterale.
2. **Controlla lo spazio disponibile.** Leggi l’indicatore in fondo alla barra e confronta la quantità disponibile con la dimensione del file sorgente mostrata dal sistema operativo.
3. **Controlla le regole dello spazio.** Se il tuo ruolo può modificarle, apri **Impostazioni → Limiti massimi**. Esamina **Dimensione massima dei file da caricare**, **Spazio per membro**, **Limite totale di archiviazione dello spazio di lavoro**, **Caricamenti simultanei massimi**, **Tipi di file consentiti** e **Tipi di file bloccati**. Altrimenti chiedi a un amministratore di comunicarti i valori.
4. **Usa il limite applicabile più restrittivo.** Lo spazio residuo del piano non prevale su un limite inferiore per file o membro. Un file può rientrare nel piano ed essere comunque rifiutato dalle regole dello spazio.
5. **Scegli un file di prova sicuro.** Usa un file non riservato, abbastanza grande da mettere alla prova il caricamento ma abbastanza piccolo da lasciare un buon margine di spazio.

<figure class="help-screenshot">
  <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp"><img src="/screenshots/large-upload-hard-limits-2026-10-12.webp" alt="Sezione Hard limits di uno spazio dosya con dimensione massima dei file, spazio per membro e totale, caricamenti simultanei e regole sui tipi." width="704" height="529" loading="lazy" decoding="async" /></a>
  <figcaption>Uno spazio di lavoro può imporre limiti inferiori alla capacità disponibile del piano. Controlla tutti i campi applicabili prima di considerare l’indicatore l’unico vincolo. I valori mostrati sono dati locali fittizi. <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Passaggi: carica il file e controllalo

1. Apri **Caricamenti** e scegli **Opzioni di caricamento → Cartella**. Conferma la destinazione prima di aggiungere il file.
2. Scegli **Seleziona file**, indica il file originale e conferma. La pagina richiede entrambi i permessi di ruolo **Accedi a Caricamenti** e **Carica file**; se un avviso sostituisce l’area di rilascio, chi gestisce i ruoli deve concedere il permesso mancante.
3. Trova il file in **Coda dei caricamenti** o nell’elenco in basso a destra. Un trasferimento attivo mostra percentuale e byte trasferiti. Un elemento **In coda** attende un posto: non è un errore se un altro file parte prima.
4. Tieni aperta la scheda e non lasciare che il dispositivo vada in standby. Puoi passare a un’altra pagina dell’app web dosya mentre l’elenco globale prosegue, ma se chiudi la scheda o la ricarichi il browser può perdere l’accesso al file sorgente.
5. Se la connessione è instabile, riduci **Opzioni di caricamento → Caricamenti simultanei**. Nel browser puoi scegliere tra **1–5**; dosya usa il valore minore tra la tua scelta e **Caricamenti simultanei massimi** dello spazio di lavoro. Se una seconda scheda occupa tutti i posti sul server, dosya attende tre secondi e riprova il file interessato fino a cinque volte prima di segnalare un errore.
6. Attendi **Completato**. Un avanzamento vicino al 100% non significa che il caricamento sia terminato: il servizio deve ancora finalizzare e registrare il file.

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Pagina Upload files di dosya con un grande archivio in caricamento e altre righe di esempio negli stati Queued, Done, Error, Interrupted e Canceled." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>L’archivio attivo mostra percentuale e byte. Queued attende un posto; Interrupted permette di riprendere scegliendo di nuovo il file sorgente originale. Nomi e stati sono esempi locali controllati. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Passaggi: verifica il file completato

1. Verifica che la riga giusta mostri **Completato**.
2. Scegli **Apri file** o **Apri la cartella** dalla riga completata.
3. In **File**, controlla spazio di lavoro, cartella, nome e dimensione mostrata. Per dati importanti, scarica o apri il file completato e confronta un checksum o usa il controllo dell’applicazione, se disponibile.
4. Conserva l’originale finché la verifica non riesce. Rimuovere dalla coda una riga completata cancella solo la voce della cronologia: non convalida né elimina il file archiviato.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="Upload queue di dosya con un caricamento completato e le azioni Done, View file e Go to location." width="1160" height="460" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Done</strong> conferma che dosya ha completato il trasferimento. Usa <strong>View file</strong> o <strong>Go to location</strong> per esaminare il risultato archiviato prima di rimuovere l’originale. <a href="/screenshots/upload-completed-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Risultato previsto

Il caricamento raggiunge **Completato** e la destinazione contiene il file previsto con nome e dimensione corretti. Puoi aprirlo o scaricarlo, e ogni verifica indipendente che hai usato conferma che corrisponde all’originale.

Se il file non raggiunge Completato, conserva l’originale e analizza lo stato mostrato. Non considerare concluso il caricamento in base al tempo trascorso, a una barra che sembra piena o a una riga scomparsa.

## Limiti e possibilità di recupero

- Con qualsiasi piano, un singolo file non può superare **312,5 GiB**. Un file più grande viene rifiutato prima che inizi il trasferimento, con l’errore `File is too large. The maximum size for a single file is 312.5 GiB.`
- Entro questo tetto, il limite effettivo è il più basso tra i seguenti: spazio disponibile, dimensione massima dei file dello spazio di lavoro, spazio per membro, spazio totale dello spazio di lavoro, regole sui tipi di file e permesso di caricamento.
- Una sessione multipart conserva le parti confermate dal server. La ripresa chiede al server quali numeri di parte sono arrivati e invia quelli mancanti; un caricamento con una sola richiesta non può riutilizzare byte parziali.
- Dopo un ricaricamento il browser perde il riferimento al file originale. Una riga **Interrotto** può chiederti di scegliere di nuovo l’originale. dosya ne controlla nome e dimensione, ma questo non garantisce l’integrità del contenuto.
- In questo browser restano solo le **50** righe di trasferimento più recenti. Per un caricamento completato, il riferimento duraturo è la destinazione in **File**, non la cronologia della coda.
- I dati del browser possono essere cancellati, le sessioni possono scadere e le regole dello spazio di lavoro possono cambiare. Il supporto alla ripresa dei trasferimenti non garantisce un recupero illimitato nel tempo.
- Le quote di spazio e di trasferimento del piano gratuito sono separate. Consulta le [quote del piano gratuito](/account/free-plan-allowances) e controlla le condizioni pubbliche in vigore prima di pianificare automazioni continuative.

## Risoluzione dei problemi

**Il file è più piccolo dello spazio disponibile ma viene rifiutato.** Controlla se la riga mostra uno di questi messaggi esatti: `File exceeds the N GB size limit for this workspace`, `You've reached your N GB per-member storage limit` o `File type .ext is not allowed in this workspace`. La quantità nella barra laterale non prevale su nessuno di essi.

**Il file resta In coda a lungo.** Controlla le altre righe attive e **Caricamenti simultanei**. Se la riga termina con `You have N uploads in progress. Wait for them to finish before starting more.`, attendi che finisca un altro caricamento invece di aggiungere di nuovo lo stesso file.

**Il trasferimento mostra Errore.** Leggi il messaggio esatto prima di riprovare. Ripristina la connessione o risolvi il problema indicato (spazio, permessi, destinazione o tipo di file). Premere ripetutamente Riprova non aggira una restrizione dello spazio.

**Il trasferimento mostra Interrotto dopo un ricaricamento.** Espandi l’elenco in basso a destra, scegli **Riprendi** e indica il file originale invariato. Consulta [Risolvere un caricamento non riuscito](/troubleshooting/failed-upload) per il recupero completo.

**Il trasferimento arriva al 100% ma non mostra Completato.** Tieni aperta la scheda mentre dosya completa la richiesta. Se passa a Errore o Interrotto, segui le indicazioni per quello stato. Controlla File prima di avviare un’altra copia.

**Lo spazio di lavoro è quasi pieno.** Elimina i dati superflui solo dopo aver controllato versioni, cestino ed esigenze di conservazione, oppure aggiungi spazio. Prima di eliminare, verifica qual è lo spazio attivo.

## Domande frequenti

### Qual è la dimensione massima di un file?

Un singolo file può arrivare a **312,5 GiB** (circa 335 GB), e il limite è lo stesso nei piani gratuiti e in quelli a pagamento. Entro questo limite, in pratica puoi caricare un file grande quanto lo spazio disponibile, a meno che lo spazio di lavoro non imponga un limite più basso o si applichi un’altra regola.

### Il proprietario può impostare un limite più basso?

Sì. Il proprietario o un amministratore può impostare **Dimensione massima dei file da caricare** nei Limiti massimi, con le regole su membri, spazio totale, concorrenza e tipi di file.

### Posso usare l’app durante un caricamento di grandi dimensioni?

Sì. Puoi passare ad altre pagine dell’app web mentre l’elenco globale prosegue. Lascia aperta la scheda: se la chiudi o la ricarichi, il browser può perdere l’accesso al file sorgente.

Per confrontare il checksum di un file prima e dopo il caricamento, usa il calcolatore di checksum gratuito di dosya, descritto in [Usa gli strumenti gratuiti di dosya nel browser](/files/free-browser-tools).

## Guide correlate

- [Caricare file e cartelle](/uploading/files-and-folders)
- [Capire avanzamento e stati dei trasferimenti](/uploading/progress-and-states)
- [Risolvere un caricamento non riuscito](/troubleshooting/failed-upload)
- [Quote del piano gratuito](/account/free-plan-allowances)
- [Perché i caricamenti grandi non riescono](https://dosya.dev/blog/why-large-uploads-fail)
