---
{
  "articleId": "hc-cancel-upload",
  "locale": "it",
  "revision": 1,
  "title": "Annullare un caricamento in sicurezza",
  "summary": "Interrompi il caricamento desiderato, in coda o in corso, controlla gli altri trasferimenti e verifica se in File esiste già un file completo.",
  "category": "uploading",
  "articleSlug": "cancel-upload",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente esaminato il 2026-10-14 rispetto a apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/stores/uploads.ts, apps/web/src/lib/upload-persistence.ts, apps/api/src/pages/api/upload/[sessionId].ts, apps/api/src/lib/upload/stale-multiparts.ts e test mirati su annullamento, persistenza e multipart scaduti. Gli screenshot usano trasferimenti fittizi. I tempi di pulizia in produzione non sono stati misurati. Correzione circoscritta della finestra di inattività verificata il 2026-10-23 rispetto a apps/api/src/lib/upload/stale-multiparts.ts e apps/api/src/lib/repo/repo-d1/sessions.ts: l’idoneità alla pulizia multipart usa l’attività updated_at della sessione, incluse scritture delle parti, rifiuti e richieste di completamento, dopo 24 ore di inattività. La soglia di 10 minuti per sessioni mai iniziate e il ciclo di vita del contenitore di 7 giorni come misura di riserva restano invariati. Data e acquisizioni della revisione completa mantengono l’ambito originale. Nessuna pulizia o caricamento in produzione.",
  "related": [
    "hc-upload-states",
    "hc-upload-files",
    "hc-large-upload",
    "hc-failed-upload"
  ],
  "keywords": [
    "annullare caricamento",
    "interrompere caricamento",
    "annullato",
    "coda dei caricamenti",
    "caricamento parziale",
    "file completato",
    "cancellare cronologia caricamenti"
  ],
  "sourceRevision": 3,
  "sourceHash": "f59e78f4cc36a2ec01bcfecb089d5790d575fde60ea3fb22d84d9e34f09918b7"
}
---
Annulla una singola riga **In coda** o **Caricamento** dall’elenco dei caricamenti in basso a destra. La X mostra il suggerimento **Annulla**; facendo clic destro sulla riga trovi **Annulla caricamento**. Entrambi agiscono subito senza conferma: verifica prima il nome del file.

Annullare un tentativo non rimuove un file che ha già raggiunto **Completato** e non annulla le altre righe. Controlla **File** dopo l’annullamento per sapere cosa è effettivamente archiviato.

## Prima di iniziare

- Verifica lo spazio di lavoro attivo e la destinazione desiderata.
- Leggi il nome esatto, la dimensione e lo stato. Nomi simili possono indicare una copia precedente completata e un nuovo tentativo.
- Conserva il file originale se potresti caricarlo più tardi. L’annullamento elimina il riferimento del browser all’originale e la riga non può più usare **Riprendi**.
- Lascia proseguire i file ancora necessari. L’annullamento riguarda la riga scelta, quindi scegli con attenzione.

## Passaggi: annullare il caricamento desiderato

1. Espandi l’elenco dei caricamenti in basso a destra nell’app web.
2. Trova la riga esatta. Un elemento attivo mostra l’avanzamento e ha una X; anche uno in coda può essere annullato prima di iniziare.
3. Scegli la X della riga con l’etichetta **Annulla**, oppure fai clic destro sulla riga e scegli **Annulla caricamento**.
4. L’azione si applica subito. L’attuale interfaccia web non chiede conferma.
5. Verifica che la riga scelta diventi **Annullato**. Controlla che le altre righe attive, in coda e completate mantengano il proprio stato.

<figure class="help-screenshot">
  <a href="/screenshots/upload-cancel-control-2026-10-12.webp"><img src="/screenshots/upload-cancel-control-2026-10-12.webp" alt="Elenco caricamenti dosya con un archivio attivo selezionato e il menu contestuale con Cancel upload." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Verifica il nome del file prima di scegliere <strong>Cancel upload</strong>. Nell’attuale app web l’azione non ha una finestra di conferma. L’archivio e l’immagine completata sono dati fittizi locali. <a href="/screenshots/upload-cancel-control-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Passaggi: controllare il risultato

1. Verifica che la riga desiderata mostri **Annullato**. Se mostra ancora Caricamento, accertati di aver usato il comando di quella riga.
2. Controlla gli altri trasferimenti. Una riga completata dovrebbe restare **Completato**; un altro file attivo o in coda dovrebbe proseguire con il proprio stato.
3. Apri **File** e controlla la destinazione desiderata. L’annullamento ferma le richieste del browser, ma un file terminato subito prima può essere già registrato come completo.
4. Se esiste già un file con lo stesso nome, confronta dimensione, ora di modifica, informazioni sulla versione o contenuto. Potrebbe essere una copia precedente completata invece del tentativo appena annullato.
5. Se ti serve ancora il file annullato e non esiste una copia completa verificata, avvia un nuovo caricamento dall’originale invariato.

<figure class="help-screenshot">
  <a href="/screenshots/upload-canceled-result-2026-10-12.webp"><img src="/screenshots/upload-canceled-result-2026-10-12.webp" alt="Elenco caricamenti dosya dopo l’annullamento: archivio Canceled e immagine separata ancora Done." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>L’archivio scelto è <strong>Canceled</strong>; l’immagine separata resta <strong>Done</strong>. L’annullamento riguarda ogni singolo trasferimento. Controlla File per accertare quali oggetti completati esistono. <a href="/screenshots/upload-canceled-result-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Passaggi: pulire la coda solo dopo aver controllato File

1. Annota eventuali errori o informazioni di stato ancora necessari.
2. Verifica i file completati tramite **Apri file**, **Apri la cartella** o File.
3. Usa **Rimuovi finiti** nella pagina Caricamenti o **Pulisci** nel pannello solo per riordinare le righe concluse. Questi comandi rimuovono le voci completate, con errore e annullate, lasciando visibili quelle in coda, in caricamento e interrotte.
4. Elimina un file completato indesiderato da **File** con la normale azione sui file. Pulire la riga di caricamento non elimina l’oggetto archiviato.

## Risultato previsto

Il tentativo attivo o in coda scelto diventa **Annullato**, mentre gli altri trasferimenti mantengono i propri stati. File contiene solo le copie completate separatamente. Se il file annullato serve ancora, avvia un nuovo tentativo dall’originale dopo aver verificato se esiste già una copia completata.

## Limiti e comportamento della pulizia

- **Annulla** interrompe ogni richiesta attiva di trasferimento dei byte per il file scelto, incluse le parti multipart simultanee. Le altre righe hanno insiemi di richieste separati e continuano.
- Un file che mostra già **Completato** è completo e non può essere annullato con il comando del trasferimento. Eliminalo da File se vuoi rimuoverlo.
- Non usare la presenza o assenza di una riga come inventario dello spazio: verifica File, versioni e cestino dove pertinente.
- Le parti multipart incomplete non sono un file cloud completo e vengono pulite separatamente. Una sessione la cui prima parte non è mai arrivata è considerata obsoleta dopo **10 minuti**. Una sessione multipart avviata diventa idonea alla pulizia dell’app dopo **24 ore** di inattività dall’ultima attività; parti, rifiuti e richieste di completamento possono aggiornare tale ora. Il ciclo di vita del contenitore di **7 giorni** resta la misura di riserva. Questi tempi non promettono un calo immediato nella panoramica.
- Pulire la cronologia cambia solo la visualizzazione locale. Non annulla un trasferimento attivo, non elimina un file completo e non dimostra che i dati parziali siano stati recuperati.
- L’annullamento è irreversibile per quel tentativo in coda. Se il contenuto serve ancora, avvia un nuovo caricamento dopo aver verificato che non esistano già una copia completa o una nuova versione indesiderata.

## Risoluzione dei problemi

**Ho annullato il file sbagliato.** Conserva l’originale e controlla subito File. Se il tentativo scelto non è terminato, aggiungi di nuovo l’originale. Non riavviare altre righe completate.

**Il file appare ancora in File.** Potrebbe essere terminato prima dell’annullamento o essere una copia precedente con lo stesso nome. Confronta dimensione, ora, informazioni sulla versione e contenuto. Per rimuovere un file completo verificato, usa la sua azione in File.

**Lo spazio disponibile non è cambiato subito.** Le parti completate e i contatori di utilizzo possono aggiornarsi attraverso procedure di pulizia separate. Controlla prima File ed Eliminati, aggiorna dopo l’arresto dei trasferimenti e contatta l’assistenza con ora dell’annullamento e dimensione approssimativa se la quota mostrata resta inspiegabile dopo la finestra di inattività indicata.

**Annullato è scomparso dopo aver scelto Pulisci.** Pulisci rimuove dalla visualizzazione la cronologia dei trasferimenti. Controlla File per il risultato effettivo. Se non esiste una copia completa e il file serve, avvia un nuovo caricamento.

**Non c’è un’azione Annulla.** Un elemento **Completato** è completo. Una riga **Errore**, **Interrotto** o **Annullato** non sta trasferendo; usa invece il comando disponibile **Riprova**, **Riprendi** o **Rimuovi**.

**Anche un altro caricamento si è fermato.** Controlla il suo stato e il messaggio. La perdita della connessione o la chiusura della pagina possono interrompere più righe anche se Annulla agisce su un solo trasferimento.

## Domande frequenti

### Posso annullare un caricamento senza fermare gli altri?

Sì. Annulla agisce sulla riga scelta. Verifica che le altre proseguano o restino completate dopo l’azione.

### Un file incompleto viene salvato dopo l’annullamento?

Da **Annullato** non si deve dedurre che esista un file cloud utilizzabile. Controlla File: il completamento può precedere il clic di pochi istanti; le parti multipart incomplete sono gestite dalla pulizia e non sono elencate come elemento completo.

### Posso annullare un file dopo che risulta completato?

No. Completato significa che il caricamento è terminato. Usa File per controllare o eliminare il file salvato.

### Posso riprendere un caricamento annullato?

No. Riprendi si applica a un tentativo interrotto. Avvia un nuovo caricamento dall’originale se il file annullato serve ancora.

## Guide correlate

- [Capire avanzamento e stati dei trasferimenti](/uploading/progress-and-states)
- [Caricare file e cartelle](/uploading/files-and-folders)
- [Caricare file grandi con spazio disponibile](/uploading/large-files)
- [Risolvere un caricamento non riuscito](/troubleshooting/failed-upload)
