---
{
  "articleId": "hc-upload-states",
  "locale": "it",
  "revision": 1,
  "title": "Capire l’avanzamento e gli stati dei caricamenti",
  "summary": "Leggi gli stati In coda, Caricamento, Completato, Errore, Interrotto e Annullato, poi scegli l’azione adatta al trasferimento.",
  "category": "uploading",
  "articleSlug": "progress-and-states",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice locale esaminato il 2026-10-14 rispetto a apps/web/src/lib/upload-types.ts, apps/web/src/stores/uploads.ts, apps/web/src/lib/upload-scheduler.ts, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-persistence.ts, apps/web/src/lib/upload-concurrency.ts, apps/web/src/components/uploads/upload-dock.tsx e apps/web/src/pages/uploads.tsx. Verificati i sei stati web, le etichette e azioni delle righe, l’avanzamento calcolato sui byte attivi, il valore predefinito di tre file e il limite utente di cinque, la riduzione al limite dello spazio di lavoro, l’attesa di tre secondi per la concorrenza, Rimuovi finiti e il ripristino dopo l’aggiornamento. Entrambe le immagini esistenti sono state esaminate; nessuna risorsa è stata modificata.",
  "related": [
    "hc-upload-files",
    "hc-large-upload",
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "avanzamento caricamento",
    "stato caricamento",
    "caricamento in coda",
    "caricamento in corso",
    "completato",
    "errore",
    "interrotto",
    "annullato",
    "riprendi",
    "riprova"
  ],
  "sourceRevision": 2,
  "sourceHash": "1c4239a40a93b30e538e4305a4c5319d65bcd7aaacf9310d77f6cd5d0e2dd2c1"
}
---
Usa lo stato attuale del caricamento per decidere cosa fare. **In coda** attende un posto per il trasferimento, **Caricamento** trasferisce i dati, **Completato** è terminato, **Errore** richiede di correggere la causa, **Interrotto** di scegliere di nuovo il file originale e **Annullato** è stato fermato volontariamente.

L’attuale coda web di dosya usa **Interrotto**, non “In pausa”, per un trasferimento che ha perso l’accesso al file nel browser dopo un aggiornamento o un’interruzione simile. Segui l’etichetta e l’azione mostrate nell’app; desktop e dispositivi mobili possono presentare controlli diversi.

## Prima di iniziare

- Apri **Caricamenti** nello spazio di lavoro attivo ed espandi il piccolo elenco dei caricamenti in basso a destra se è chiuso.
- Individua il nome esatto del file e la destinazione. Nomi simili possono indicare tentativi distinti.
- Tieni il file originale disponibile e invariato finché non verifichi **Completato** in File.
- Non rimuovere una riga non riuscita, interrotta o annullata finché non hai annotato il messaggio e controllato la destinazione.

## Passaggi: leggi lo stato attuale

1. Trova il file in **Coda dei caricamenti** o nell’elenco dei caricamenti in basso a destra.
2. Individua **In coda**, **Caricamento**, **Completato**, **Errore**, **Interrotto** o **Annullato** nella tabella seguente.
3. Leggi insieme nome del file, byte trasferiti, percentuale e messaggio. Un’intestazione del pannello come **Caricamento 1/6 · 43 %** calcola la percentuale sui byte degli elementi attivi, quindi non è una semplice media di tutte le righe.
4. Usa solo l’azione relativa a quella riga: attendi, Annulla, Riprova, Riprendi, Apri file o Apri la cartella.
5. Dopo ogni azione di recupero, attendi **Completato** e controlla il file salvato.

| Stato web | Significato | Azione appropriata |
| --- | --- | --- |
| **In coda** | L’elemento attende la pianificazione, un posto per il trasferimento o la fine di un’attesa temporanea per la concorrenza. | Tieni aperta la scheda e lascia terminare le righe attive. |
| **Caricamento** | dosya sta trasferendo il file. Percentuale, byte e velocità possono cambiare durante l’operazione. | Tieni attivi scheda e dispositivo. Annulla solo se vuoi fermare questo tentativo. |
| **Completato** | Il servizio ha completato il caricamento. | Usa **Apri file** o **Apri la cartella**, poi verifica la copia nella destinazione. |
| **Errore** | Il tentativo non è riuscito per la causa indicata. | Leggi e correggi la causa, poi usa **Riprova** se il file originale è ancora disponibile. |
| **Interrotto** | La riga conservata non ha più accesso diretto al file nel browser, spesso dopo un aggiornamento. | Scegli **Riprendi** e seleziona di nuovo il file originale invariato. |
| **Annullato** | Un utente ha fermato il tentativo e il browser ha eliminato il riferimento al file originale. | Controlla in File se esiste una copia completata. Crea una nuova riga se il file serve ancora. |

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Pagina Upload files di dosya con esempi fittizi degli stati Uploading, Queued, Done, Error, Interrupted e Canceled." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>L’interfaccia web attuale distingue sei stati. Leggi il nome e il messaggio della singola riga prima di usare Retry, Resume o Cancel. Gli esempi nell’immagine sono dati locali di prova. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Passaggi: monitora un gruppo di caricamenti

1. Lascia procedere le righe **Caricamento** finché i byte o la percentuale avanzano.
2. Lascia attendere le righe **In coda** mentre le altre sono attive. **Opzioni di caricamento → Caricamenti simultanei** è impostato su 3 per impostazione predefinita, offre valori da 1 a 5 e si riduce automaticamente se il limite dello spazio di lavoro è inferiore.
3. Puoi aprire un’altra pagina di dosya; l’elenco in basso a destra resta disponibile. Tieni aperta la scheda ed evita di aggiornarla durante i trasferimenti.
4. Se il server indica che nello spazio di lavoro ci sono già caricamenti in corso, la coda web attende 3 secondi e riprova fino a cinque volte prima di mostrare un errore. Lascia la riga in coda durante questa attesa controllata.
5. Se una riga passa a **Errore**, leggi il suo messaggio. Gli altri file possono proseguire e non vanno riavviati automaticamente.
6. Se dopo un aggiornamento una riga è **Interrotto**, scegli **Riprendi** e scegli dal dispositivo il file con lo stesso nome e la stessa dimensione. Il controllo aiuta a trovare l’originale, ma non dimostra che il contenuto sia identico.
7. Attendi che ogni riga necessaria sia **Completato** o abbia un’eccezione chiaramente compresa.

## Passaggi: conferma il completamento

1. Scegli **Apri file** accanto a una riga completata o **Apri la cartella** per la sua cartella.
2. Controlla spazio di lavoro attivo, cartella, nome e dimensione del file in **File**.
3. Apri o scarica il file **Completato** ed esegui i controlli di integrità richiesti dal tuo flusso di lavoro.
4. Usa **Rimuovi finiti** solo dopo la verifica. Riordina la cronologia della coda senza rimuovere i file caricati.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="Riga completata della Upload queue di dosya, indicata come Done, con le azioni View file e Go to location per la verifica." width="1160" height="460" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Done</strong> è il risultato da cercare. Usa le azioni di destinazione per controllare il file salvato prima di rimuovere la riga. <a href="/screenshots/upload-completed-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Risultato previsto

Puoi capire se un file è in attesa, in trasferimento, completato, non riuscito, recuperabile o fermato volontariamente. Usi l’azione associata alla riga interessata e verifichi il file completato nella destinazione senza riavviare tutto il gruppo.

## Limiti della visualizzazione dell’avanzamento

- L’avanzamento riguarda il tentativo corrente. Non sostituisce il controllo del file nella destinazione.
- Percentuale, byte trasferiti e velocità possono aggiornarsi a intervalli diversi. Una breve pausa nel numero non indica necessariamente un errore.
- L’intestazione riassume più file. Può mostrare un caricamento attivo mentre un’altra riga è in coda, completata o non riuscita.
- La cronologia conserva nel browser al massimo le ultime 50 righe. **Rimuovi finiti** rimuove le righe completate, in errore e annullate, lasciando quelle in coda, in caricamento e interrotte.
- Le app web, desktop e mobili possono usare layout o etichette diversi. Queste istruzioni descrivono l’app web attuale.

## Risoluzione dei problemi

**Un file resta In coda dopo il completamento degli altri.** Controlla ogni riga attiva e il limite simultaneo dello spazio di lavoro. Un rifiuto temporaneo per concorrenza può tenere l’elemento fuori dalla coda eseguibile per 3 secondi. Dopo cinque tentativi controllati non riusciti, la riga passa a Errore.

**La percentuale non avanza.** Controlla se byte o velocità cambiano e se la connessione è disponibile. Lascia alla richiesta attiva il tempo di completare la parte corrente. Se la riga passa a Errore, analizza il messaggio invece di aggiungere un duplicato.

**La pagina indica Errore.** Risolvi la causa indicata relativa a rete, spazio, permessi, destinazione o tipo di file, poi scegli Riprova. Consulta [Risolvere un caricamento non riuscito](/troubleshooting/failed-upload).

**La pagina indica Interrotto.** Espandi l’elenco in basso a destra e scegli Riprendi. Scegli di nuovo il file originale invariato. I [dettagli sul recupero della rete](/uploading/upload-resume-after-network) spiegano quando dosya può riutilizzare le parti precedenti e quando ricomincia.

**La pagina indica Annullato ma il file serve ancora.** Controlla prima in File. Se non esiste una copia completata, aggiungi di nuovo il file originale come nuovo caricamento. Un tentativo annullato non offre Riprendi.

**Una riga indica Completato ma non trovo il file.** Usa **Apri file** o **Apri la cartella** da quella riga e verifica lo spazio di lavoro. Il caricamento mantiene la destinazione scelta quando è stato aggiunto; cambiare cartella in seguito riguarda i nuovi elementi.

## Domande frequenti

### Posso usare un’altra pagina dosya durante un caricamento?

Sì. I caricamenti nell’elenco globale possono continuare mentre navighi nell’app web. Tieni aperta la scheda del browser e il dispositivo attivo.

### Perché un caricamento attende dopo che un altro sembra completato?

La richiesta precedente potrebbe ancora liberare il proprio posto, un altro elemento potrebbe essere attivo o lo spazio di lavoro potrebbe imporre un limite simultaneo inferiore. Controlla tutte le righe e attendi brevemente prima di considerare bloccato l’elemento in coda.

### Interrotto e Annullato sono la stessa cosa?

No. Interrotto può offrire **Riprendi** dopo aver scelto di nuovo l’originale. Annullato registra un arresto volontario; avvia un nuovo caricamento se non esiste una copia completata.

## Guide correlate

- [Caricare file e cartelle](/uploading/files-and-folders)
- [Caricare file di grandi dimensioni con lo spazio disponibile](/uploading/large-files)
- [Risolvere un caricamento non riuscito](/troubleshooting/failed-upload)
- [Annullare un caricamento in sicurezza](/uploading/cancel-upload)
