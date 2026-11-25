---
{
  "articleId": "hc-version-history",
  "locale": "it",
  "revision": 1,
  "title": "Usa la cronologia versioni e ripristina una versione precedente",
  "summary": "Trova le versioni salvate nel visualizzatore di file, visualizza una versione precedente e rendila attuale senza perdere la versione più recente.",
  "category": "files",
  "articleSlug": "version-history",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Controlli delle versioni e metadati del ripristino verificati nell'app web reale con un'API locale isolata il 2026-10-10: il ripristino di v1, mentre v2 era la versione più recente, ha creato v3. Le versioni di esempio avevano dati identici, quindi il recupero di contenuti diversi non è stato testato. Gli screenshot mostrano i controlli Versioni e la cronologia risultante. Funzionamento del ripristino, conservazione e permessi verificati nel codice attuale; procedura in produzione non testata.",
  "related": [
    "hc-restore-deleted",
    "hc-upload-files"
  ],
  "keywords": [
    "versioni",
    "cronologia versioni",
    "ripristino",
    "ritorno alla versione precedente",
    "versione precedente",
    "caricare una nuova versione"
  ],
  "sourceRevision": 1,
  "sourceHash": "8e48ae679d5ab9cc3a1cab722e8e20e841b19ba6708e575bec5d00c3e97344c5"
}
---
In **File**, fai clic destro sul file e scegli **Cronologia versioni**. Nel visualizzatore apri i dettagli se necessario, scegli **Versioni**, poi **Ripristina** accanto alla versione precedente da rendere attuale.

## Prima di iniziare

- Accedi [all'app dosya](https://app.dosya.dev) e scegli lo spazio di lavoro del file.
- Il file deve essere disponibile in File. Se è eliminato, prima [ripristina il file o la cartella superiore](/files/restore-deleted).
- La visualizzazione della cronologia dipende dal tuo accesso al file. Ripristinare una versione precedente richiede anche il permesso di caricare o modificare file.
- Le versioni di un file bloccato non possono essere ripristinate. Chiedi al proprietario dello spazio di lavoro informazioni sul blocco e sul tuo accesso prima di modificarlo.
- Sono disponibili solo le versioni conservate. Se manca la copia necessaria, controlla i dettagli sulla conservazione riportati sotto.

## Apri la cronologia versioni e ripristina una versione

1. Apri **File** e trova il file di cui vuoi recuperare una copia precedente.
2. Fai clic destro sul file e scegli **Cronologia versioni**. Si apre il visualizzatore completo.
3. Trova i dettagli accanto all'anteprima. Se sono chiusi, usa il comando **Dettagli (i)** nella barra, la cui etichetta accessibile è **Mostra o nascondi i dettagli**. Su schermi piccoli i dettagli si aprono come pannello anziché di lato.
4. Scegli **Versioni** accanto a **Dettagli**. La scheda include il numero delle versioni disponibili.
5. Confronta numeri, date, orari e dimensioni. La versione attuale ha l'etichetta **Ultima**. Se disponibile, appare anche l'autore del caricamento.
6. Scegli la riga di una versione precedente per visualizzarla se il tipo di file supporta l'anteprima. Scegliere una riga cambia l'anteprima, ma non rende attuale quella versione.
7. Quando sei pronto, scegli **Ripristina** sulla riga della versione precedente. Il pulsante esegue subito il ripristino; questa procedura non ha una conferma aggiuntiva.
8. Attendi **Ripristinato**, poi controlla l'elenco aggiornato. Il contenuto ripristinato appare come nuova versione **Ultima** con un nuovo numero.
9. Chiudi e riapri il file oppure scarica la copia attuale per confermare che la versione ripristinata sia quella che vuoi usare.

<figure class="help-screenshot">
  <a href="/screenshots/file-versions-2026-10-10.webp">
    <img src="/screenshots/file-versions-2026-10-10.webp" alt="Visualizzatore di file con v3 Latest sopra v2 e v1; il richiamo 1 indica la scheda Versions e il 2 indica Restore su v1." width="400" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Scegli Versions nei dettagli. <strong>2.</strong> Scegli Restore accanto alla versione precedente. <a href="/screenshots/file-versions-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Aggiungi una nuova versione

Per aggiornare un file esistente mantenendo la cronologia disponibile, fai clic destro in File e scegli **Carica nuova versione**. Scegli il file sostitutivo nel selettore del dispositivo, poi segui l'avanzamento nel pannello dei caricamenti. Attendi il completamento prima di riaprire la cronologia.

Questa azione modifica il file esistente. Controlla il nome del file scelto prima di sostituirlo. Consulta [caricare file e cartelle](/uploading/files-and-folders) per informazioni sulla destinazione e sulla risoluzione dei problemi di caricamento.

## Risultato previsto

Il ripristino crea una nuova versione attuale con i dati salvati della versione precedente scelta. Nell'esempio seguente, il ripristino di v1 mentre v2 era la versione attuale ha creato una nuova voce v3. Le versioni esistenti, inclusa v2, restano nella cronologia entro i limiti di conservazione e di numero delle versioni.

Il file mantiene la sua posizione nello spazio di lavoro; il ripristino di una versione non crea un file separato con un altro nome in un'altra cartella.

<figure class="help-screenshot">
  <a href="/screenshots/version-restored-2026-10-10.webp">
    <img src="/screenshots/version-restored-2026-10-10.webp" alt="Cronologia dopo il ripristino di v1, con v3 Latest sopra le versioni conservate v2 e v1; il richiamo 1 evidenzia la nuova versione più recente." width="400" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Ripristinare v1 crea una nuova versione più recente, v3; le righe precedenti restano nella cronologia. <a href="/screenshots/version-restored-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Limitazioni

- Nel piano gratuito le versioni precedenti sono conservate per 7 giorni; i piani a pagamento non hanno limiti di età. Entrambi sono soggetti anche al limite di numero di versioni dello spazio di lavoro, che per impostazione predefinita è di 10 versioni più recenti e può essere modificato da un amministratore. La versione più recente viene conservata. Consulta la [politica di uso corretto e conservazione](https://dosya.dev/fair-use/).
- Le versioni salvate contano nella quota di archiviazione. Il caricamento di una sostituzione può non riuscire se lo spazio di lavoro non ha spazio sufficiente o le sue regole di caricamento impediscono l'operazione.
- L'anteprima dipende dal tipo di file. La cronologia versioni non garantisce che ogni file precedente sia visualizzabile nel browser.
- Il ripristino non può recuperare una versione i cui dati salvati non sono più disponibili.

## Risoluzione dei problemi

**Vedo solo Details.** Apri i dettagli e scegli la scheda **Versioni**. La voce **Cronologia versioni** nel menu contestuale apre il visualizzatore, ma non seleziona automaticamente la scheda Versioni.

**C'è una sola versione o manca una versione precedente.** Verifica di aver aperto il file desiderato e controlla che il caricamento del file sostitutivo sia completato. Un file caricato separatamente non fa necessariamente parte della cronologia di questo file. Le versioni precedenti potrebbero essere state rimosse in base ai limiti di conservazione o al numero di versioni dello spazio di lavoro.

**Impossibile ripristinare la versione.** Controlla che il file sia ancora disponibile, che il tuo ruolo consenta di modificarlo e che non sia bloccato. Ricarica il visualizzatore prima di riprovare. Se non riesci a ripristinare una versione dopo vari tentativi, contatta [l'assistenza privata](https://app.dosya.dev/support) indicando numero di versione, ora approssimativa e messaggio di errore; non pubblicare file privati.

## Domande frequenti

### Scegliere una versione precedente cambia il file per tutti?

Selezionare la sua riga cambia la tua anteprima. **Ripristina** cambia il file attuale dello spazio di lavoro creando una nuova versione più recente.

### Posso tornare alla versione attuale prima del ripristino?

Sì, finché quella versione resta nella cronologia. Trova la sua riga e scegli di nuovo **Ripristina**. Ogni ripristino crea un'altra versione; continuano ad applicarsi i limiti di conservazione e dello spazio di lavoro.

### Posso invece ripristinare un file eliminato?

Per prima cosa, usa [Eliminato](/files/restore-deleted) per ripristinare l'elemento. La cronologia versioni ripristina una versione precedente salvata di un file disponibile.

## Guide correlate

- [Ripristinare file e cartelle eliminati](/files/restore-deleted)
- [Caricare file e cartelle](/uploading/files-and-folders)
- [Guardare il tutorial esistente sulla cronologia versioni](https://dosya.dev/tutorials/use-version-history/)
