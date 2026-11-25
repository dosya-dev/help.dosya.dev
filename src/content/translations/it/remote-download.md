---
{
  "articleId": "hc-remote-download",
  "locale": "it",
  "revision": 1,
  "title": "Scaricare un URL diretto nello spazio di lavoro",
  "summary": "Fornisci a dosya l’URL HTTPS diretto di un file, scegli la cartella di destinazione, controlla il trasferimento sul server e risolvi gli errori comuni di origine o quota.",
  "category": "integrations",
  "articleSlug": "remote-download",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Modulo di download remoto, selettore della destinazione, stati del trasferimento, avanzamento, annullamento ed etichette degli errori di origine verificati rispetto all’app web e all’API locali correnti il 2026-10-12. Lo screenshot usa URL fittizi isolati.",
  "related": [
    "hc-upload-files",
    "hc-download-files",
    "hc-storage-usage",
    "hc-import-google-drive"
  ],
  "keywords": [
    "download remoto",
    "URL diretto",
    "recuperare file",
    "download sul server",
    "scaricare nello spazio di lavoro",
    "link HTTPS al file"
  ],
  "sourceRevision": 1,
  "sourceHash": "231d085c446dbf49eb053fb54c8e6323e4898da80bf4b1a6d3af136144d67491"
}
---
Il download remoto consente a dosya di recuperare un file da un URL HTTPS diretto in una normale cartella dello spazio di lavoro. Il trasferimento dall’origine avviene sui server dosya, quindi il file non passa attraverso la tua connessione locale.

## Prima di iniziare

- Usa un link HTTPS diretto che restituisca il file stesso. Una pagina di condivisione Google Drive, Dropbox o di un altro servizio non è un link diretto al file.
- Scegli lo spazio di lavoro di destinazione e verifica di avere il permesso di caricamento.
- Controlla lo spazio disponibile e le regole dello spazio di lavoro su dimensioni o tipi di file.
- Usa solo un’origine che sei autorizzato a copiare.
- Questi passaggi creano un normale file dello spazio di lavoro e non lo inseriscono nel Vault.

## Passaggi: avviare e seguire un download remoto

1. Apri **Integrazioni → Download remoto**.
2. Verifica lo spazio di lavoro attivo sopra la barra laterale.
3. Incolla l’URL HTTPS diretto completo del file.
4. Scegli il pulsante della cartella, scegli la destinazione e verificane il nome. **Home** è la radice dello spazio di lavoro.
5. Scegli **Scarica il file**.
6. Segui l’operazione attraverso **In coda**, **Scaricamento** e **Finalizing** fino a **Fatto**. Dopo l’avvio puoi uscire da questa pagina e tornarci per controllare.
7. Apri **File**, vai alla destinazione e verifica nome e dimensione del file scaricato.

<figure class="help-screenshot"><a href="/screenshots/remote-download-jobs-2026-10-12.webp"><img src="/screenshots/remote-download-jobs-2026-10-12.webp" alt="Pagina dosya di download remoto con campo del link diretto, cartella di destinazione, comando per recuperare il file e operazioni in corso, completate e non riuscite." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Il download remoto mostra avanzamento e stato finale. Gli URL e i file qui mostrati sono esempi fittizi isolati; una pagina di condivisione non funziona perché non è un link diretto al file. <a href="/screenshots/remote-download-jobs-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

L’operazione raggiunge **Fatto** e il file completato appare nella normale cartella scelta dello spazio di lavoro. Il dispositivo locale non ha dovuto trasferire i byte dall’origine.

## Limiti e requisiti dell’origine

- Sono accettati solo link HTTPS diretti ai file. Le pagine che richiedono un clic, un cookie, un accesso interattivo o una procedura di condivisione del fornitore potrebbero non funzionare.
- L’origine deve fornire informazioni sufficienti per un download sicuro. Un’origine con dimensione sconosciuta può essere rifiutata.
- Restano valide le regole dello spazio di lavoro su spazio, dimensione e tipo di file, permessi e destinazioni bloccate.
- Se l’origine cambia durante il trasferimento, dosya può interromperlo invece di salvare un risultato incoerente.
- Rimuovere un’operazione completata dall’elenco è distinto dall’eliminare il file salvato in **File**.

## Risoluzione dei problemi

**Il link non punta direttamente a un file.** Apri l’integrazione di importazione supportata dal fornitore oppure ottieni un URL autorizzato che restituisca direttamente il contenuto del file. Copiare una pagina di condivisione non basta.

**Indirizzo non consentito.** Usa un normale file HTTPS pubblico come origine. Le destinazioni di rete private, locali o altrimenti limitate vengono rifiutate.

**Dimensione del file sconosciuta o file troppo grande.** Usa un’origine che riporti la dimensione e verifica che il file rientri nei limiti attuali dell’account e dello spazio di lavoro.

**Spazio insufficiente.** Controlla l’uso dello spazio di lavoro, gli elementi eliminati e i limiti applicabili. Libera spazio o scegli uno spazio di lavoro sufficiente prima di riprovare.

**Il file è cambiato sul server di origine.** Attendi che l’origine si stabilizzi, ottieni un nuovo link diretto e avvia una nuova operazione.

**Connessione all’origine non riuscita o errore HTTP dall’origine.** Verifica che l’origine sia online e che l’URL resti valido senza la sessione del browser autenticata.

**La destinazione è una copia di sicurezza bloccata.** Scegli una normale cartella scrivibile consentita dal tuo ruolo.

## Guide correlate

- [Caricare file e cartelle dal dispositivo](/uploading/files-and-folders)
- [Scaricare file da dosya](/uploading/download-files)
- [Capire l’uso dello spazio e le verifiche della quota](/uploading/storage-usage)
- [Importare da Google Drive](/integrations/google-drive)
