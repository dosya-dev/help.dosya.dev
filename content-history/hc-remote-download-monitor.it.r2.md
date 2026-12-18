---
{
  "articleId": "hc-remote-download-monitor",
  "locale": "it",
  "revision": 2,
  "title": "Monitorare l’avanzamento di un download remoto",
  "summary": "Leggi stati, byte trasferiti, errori e aggiornamenti del download remoto; annulla un’attività o rimuovi una riga conclusa senza eliminarne il file.",
  "category": "integrations",
  "articleSlug": "remote-download-monitor",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/remote-download.tsx, apps/web/src/stores/remote-downloads.ts, apps/web/src/components/layout/remote-download-indicator.tsx, apps/api/src/pages/api/remote-downloads/[id].ts e apps/api/src/lib/remote-download/durable-object.ts. Nessuna attività di produzione è stata avviata o annullata. Revisione del 2026-12-18 per i limiti del download remoto basati sul piano, in apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "avanzamento download remoto",
    "stato download sul server",
    "annullare trasferimento file remoto",
    "errori trasferimento cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "892f603d8948029a9ceee8187e06c9abbd1dd395c2a481eb1a2238e7fc425a36"
}
---
La tabella Download remoti mostra le attività sul server per lo spazio di lavoro attivo. Le righe attive passano da `queued`, `downloading` e `finalizing`; quelle finali mostrano **Completato**, **Operazione non riuscita.** o **Annullato**. Un file riuscito viene creato solo dopo la finalizzazione.

<figure class="help-screenshot"><a href="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp"><img src="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp" alt="Sequenza di monitoraggio di un file remoto dalla coda al download e alla finalizzazione, fino a Done, Failed o Cancelled." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa insieme stato e byte trasferiti: anche al cento per cento la finalizzazione può essere ancora in corso prima della registrazione del file. <a href="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Leggi ogni stato

- `queued` indica che la riga esiste ed è in attesa di esecuzione sul server.
- `downloading` mostra `bytes done / bytes total` e una percentuale arrotondata per difetto. L’avanzamento può fermarsi mentre dosya riprova dopo un errore temporaneo di rete o origine.
- `finalizing` indica che tutti i byte di origine possono essere già presenti mentre si completano quota, blocchi della destinazione, registrazione e riga finale del file. Non considerare il 100% come **Completato**.
- **Completato** mostra la dimensione finale e salva un ID file. Solo questo stato dimostra che il file è stato registrato in File di dosya.
- **Operazione non riuscita.** conserva un messaggio di errore e non registra un oggetto incompleto come file.
- **Annullato** indica che il trasferimento restante si è fermato e nessun file incompleto è stato registrato o mostrato in File di dosya. La rimozione degli oggetti temporanei è tentata senza garanzia: la riga non dimostra che tutte le chiamate di pulizia siano riuscite.

La pagina Download remoti aperta aggiorna i dati ogni **3 secondi** finché una riga è attiva. L’indicatore della barra laterale si aggiorna separatamente ogni **5 secondi**, aggrega le attività con dimensione nota, elenca fino a quattro nomi e aggiunge `+N more` per gli altri trasferimenti attivi. Nessun intervallo stima velocità dell’origine o tempo di completamento.

## Passaggi

1. Apri **Integrazioni → Download remoto** nello spazio di lavoro in cui è stata inviata l’attività.
2. Confronta la colonna **File** con il nome ripulito del file di origine. Passando sul nome abbreviato appare l’URL inviato.
3. Segui **Stato**, **Avanzamento** e **Avviato**. Confronta i byte trasferiti con il totale invece di basarti solo sull’indicatore circolare.
4. Quando lo stato diventa **Completato**, apri la cartella scelta in File e verifica nome finale e dimensione in byte. Un conflitto può aver aggiunto un suffisso come ` (2)` prima dell’estensione.
5. Se la riga diventa **Operazione non riuscita.**, annota il motivo mostrato prima di riprovare con origine o destinazione corrette.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Tabella Remote Downloads con colonne File, Status, Progress, Started e controlli per annullare o rimuovere ogni attività sul server." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La tabella aggiorna i trasferimenti attivi e, allo stato finale, cambia la X da annullamento a rimozione dall’elenco. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Annulla o rimuovi una riga

Per un’attività attiva la X è etichettata **Annulla il download**. Può usarla solo chi ha avviato l’attività; un altro membro riceve **Only the person who started this download can remove it**. L’annullamento può coincidere con il completamento. Se prevale la registrazione finale, la risposta lascia l’attività completata e il file rimane.

Per **Completato**, **Operazione non riuscita.** o **Annullato**, la stessa X è etichettata **Rimuovi dall’elenco**. Nasconde solo la riga. Non elimina un file completato, non cancella il registro conservato e non restituisce l’avvio che ha occupato nel conteggio dei download remoti sulle 24 ore. Elimina separatamente un file completato indesiderato in File con i normali controlli.

L’elenco restituisce le **50** attività più recenti non nascoste dello spazio di lavoro. Rimuovere una riga dalla vista è irreversibile nell’interfaccia attuale perché non esiste un controllo per ripristinarla.

## Messaggi di errore e recupero

- **Indirizzo non consentito** o **Non è un link diretto a un file** richiede un’altra origine HTTPS pubblica.
- **Dimensione del file sconosciuta** indica che l’origine non ha fornito una lunghezza positiva utilizzabile.
- **File troppo grande** riflette il limite della strategia di trasferimento scelta.
- **Spazio di archiviazione insufficiente** può verificarsi all’avvio o di nuovo durante la finalizzazione, perché la capacità viene ricontrollata.
- **File modificato sul server di origine** indica che il validatore o la dimensione verificati non corrispondono più; ottieni un URL stabile e crea una nuova attività.
- **Impossibile collegarsi all’origine** segue l’esaurimento dei tentativi di rete. **Source returned HTTP N** conserva il codice HTTP finale dell’origine.
- **La destinazione è una copia di sicurezza bloccata** richiede un’altra destinazione attiva; riprovare non aggira il blocco.

Una riga non riuscita o annullata non ha un file parziale registrato o visibile da riprendere. dosya tenta di interrompere le operazioni multipart e rimuovere un oggetto completato senza riferimenti, ma queste chiamate di pulizia ignorano intenzionalmente eventuali errori. Dopo aver risolto la causa indicata, avvia una nuova attività. Una riga completata è poi indipendente dall’origine e rimuoverla dall’elenco non influisce sullo spazio nel cloud.

## Risultato previsto

L’attività raggiunge **Completato** e produce un file completo nella cartella registrata, oppure termina con un errore o annullamento specifico senza un file incompleto. Rimuovere una riga influisce solo sulla visualizzazione della cronologia; eliminare il file è un’azione separata.

## Guide correlate

- [Scaricare un URL remoto](/integrations/remote-download)
- [Capire i limiti di spazio](/uploading/storage-usage)
