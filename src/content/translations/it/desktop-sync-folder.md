---
{
  "articleId": "hc-desktop-sync-folder",
  "locale": "it",
  "revision": 3,
  "title": "Configurare una cartella di sincronizzazione desktop",
  "summary": "Abbina una cartella locale a una nel cloud, controlla modalità ed esclusioni e verifica che un file di esempio sia arrivato nella destinazione prevista.",
  "category": "desktop",
  "articleSlug": "sync-folder",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Procedura guidata desktop macOS locale, abbinamento cartelle e trasferimento Protect & Upload verificati con D1/R2 reali isolati il 2026-10-10. I byte scaricati dell’esempio corrispondevano all’originale locale. Il trasporto di caricamento firmato è stato adattato a R2 locale; la scelta nativa delle cartelle è stata automatizzata. Altre modalità, comportamento delle eliminazioni ed esclusioni sono stati verificati nel codice, non provati dall’inizio alla fine in produzione.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-modes",
    "hc-upload-files"
  ],
  "keywords": [
    "cartella di sincronizzazione",
    "app desktop",
    "copia di sicurezza",
    "cartella locale",
    "file esclusi",
    "pausa",
    "sincronizza ora"
  ],
  "sourceRevision": 1,
  "sourceHash": "cb09987dadbf094a8acdfa7c04f5b49cd9a7a5054de62a22589b94911da64b0b"
}
---
Apri **Sincronizzazione → Aggiungi cartella da sincronizzare**, scegli una destinazione cloud e una cartella locale, poi controlla **Modalità di sincronizzazione** e **Avanzate** prima di scegliere **Sincronizza**. Inizia con un piccolo esempio e verifica la copia nella destinazione prima di aggiungere la cartella principale.

## Prima di iniziare

- [Installa l’app desktop e accedi](/desktop/install-and-sign-in). Scegli lo spazio di lavoro desiderato nella barra laterale.
- Verifica di poter caricare nella destinazione cloud e di avere spazio di archiviazione sufficiente.
- Crea una piccola cartella locale di esempio con un file di testo innocuo. Conserva una copia separata dei file importanti mentre controlli abbinamento e modalità.
- Chiudi le applicazioni che stanno riscrivendo il file di esempio durante il primo trasferimento.
- Consulta le [modalità di sincronizzazione](/desktop/sync-modes). La procedura attuale usa per impostazione predefinita **Proteggi e carica**, che carica le modifiche locali senza eliminare i file nel cloud.

## Passaggi: scegli le cartelle

1. **Apri la sincronizzazione.** Scegli **Sincronizzazione** nella barra laterale, poi **Aggiungi cartella da sincronizzare** in alto a destra. Se la vista Sincronizzazione è vuota, trovi l’azione anche nell’area principale.
2. **Scegli la cartella cloud.** In **Cartelle**, scegli la destinazione sotto **Cartella cloud**. **Radice (intero spazio di lavoro)** abbina la cartella locale alla radice dello spazio di lavoro; scegli una cartella specifica per limitare la prova. Se necessario, creala prima nel cloud da File.
3. **Scegli la cartella locale.** Scegli **Sfoglia**, indica la cartella sul computer e conferma nella finestra di selezione del sistema operativo. Il campo accanto a Sfoglia dovrebbe mostrarne il percorso. **Backup rapido** offre scorciatoie per Scrivania, Documenti, Immagini e Download, che possono includere molti più file di una piccola cartella di prova.
4. **Controlla entrambe le scelte.** Verifica la cartella cloud e il percorso locale prima di scegliere **Continua**. Se il sistema richiede l’accesso alle cartelle, concedilo solo a quella che vuoi sincronizzare.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-folders-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-folders-2026-10-10.webp" alt="Finestra Aggiungi cartella di sincronizzazione con Desktop samples selezionato in Cartella cloud e un percorso locale di esempio accanto a Sfoglia." width="512" height="562" loading="lazy" decoding="async" />
  </a>
  <figcaption>Scegli la <strong>destinazione cloud nell’elenco superiore</strong>, poi usa <strong>Sfoglia accanto a Cartella locale</strong>. Continua diventa disponibile dopo la scelta di una cartella locale. <a href="/screenshots/desktop-sync-folders-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Passaggi: controlla modalità ed esclusioni

1. **Scegli Modalità di sincronizzazione.** Leggi la direzione e il comportamento delle eliminazioni. Per questa prova di caricamento usa **Proteggi e carica**. Scegli un’altra modalità solo se è adatta al tuo scopo, poi scegli **Continua**.
2. **Controlla File e cartelle esclusi.** Il passaggio **Avanzate** mostra i criteri usati per ignorare file e cartelle. Tra quelli predefiniti ci sono elementi di sviluppo e temporanei come node_modules, .git, .env, .DS_Store e *.tmp. Un file che corrisponde a un’esclusione non arriverà alla destinazione tramite questo abbinamento.
3. **Modifica solo il necessario.** Inserisci un altro nome di cartella o un criterio con caratteri jolly e scegli **Aggiungi** per escluderlo. Il comando accanto a un criterio rimuove l’esclusione; **Ripristina predefiniti** ripristina l’elenco predefinito. Rimuovere un’esclusione predefinita può includere file che non intendevi trasferire.
4. **Controlla l’avviso per cartelle grandi, se compare.** Una cartella molto grande richiede **Sincronizza comunque** prima di continuare. Verifica di averla scelta intenzionalmente e prevedi tempo, banda e spazio su disco per l’operazione.
5. **Avvia l’abbinamento.** Scegli **Sincronizza**. Torna a **Panoramica** per seguire lo stato della cartella.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Passaggio Modalità di sincronizzazione con Proteggi e carica selezionato tra le cinque modalità di sincronizzazione desktop." width="512" height="676" loading="lazy" decoding="async" />
  </a>
  <figcaption>La modalità scelta è evidenziata. Leggine la descrizione prima di continuare; <strong>Proteggi e carica</strong> è quella attualmente predefinita. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-advanced-2026-10-10.webp" alt="Passaggio Avanzate della procedura desktop con criteri di esclusione di file e cartelle, campo per un criterio e Sincronizza." width="512" height="630" loading="lazy" decoding="async" />
  </a>
  <figcaption>Controlla le <strong>etichette delle esclusioni</strong> prima di scegliere <strong>Sincronizza</strong> in basso a destra. Usa Aggiungi per una nuova esclusione o i comandi sulle etichette per rimuoverne una. <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Risultato previsto

L’abbinamento appare in **Panoramica** con cartella cloud, percorso locale, **Modo**, **Stato** e **Ultima sync**. Per il caricamento di prova, attendi che l’attività si fermi e apri la stessa cartella cloud in File o nell’app web. Verifica il nome del file di esempio, scaricalo e confrontalo con l’originale.

Controlla anche **Problemi** e gli eventuali avvisi sui singoli file. Una riga può indicare **Sincronizzato** e segnalare comunque un file non sincronizzato; l’etichetta di stato da sola non prova che tutti i file siano arrivati a destinazione.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-result-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-result-2026-10-10.webp" alt="Panoramica di Sincronizzazione desktop con abbinamento Desktop samples in modalità Proteggi e carica, stato Sincronizzato e ora recente in Ultima sync." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>L’abbinamento salvato mostra <strong>modalità, stato e ora dell’ultima sincronizzazione</strong>. Questo trasferimento di esempio è stato verificato anche scaricando il file di destinazione; esegui lo stesso controllo per il primo abbinamento. <a href="/screenshots/desktop-sync-result-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Metti in pausa, riprendi o interrompi un abbinamento

Per mettere in pausa o riprendere un singolo abbinamento, usa il comando sulla riga della cartella. **Pausa tutto** interrompe i trasferimenti di tutti gli abbinamenti; riprendili quando sei pronto. **Sincronizza ora** richiede una nuova sincronizzazione per la riga.

Apri il menu a tre punti della riga per trovare i comandi **Apri cartella** e **Rimuovi**. Rimuovi interrompe l’abbinamento e ne cancella la configurazione di sincronizzazione, senza eliminare i file locali o cloud esistenti. Verifica che i trasferimenti si siano fermati prima di modificare il collegamento tra le due cartelle.

## Limitazioni

La modalità scelta determina direzione, aggiornamenti ed eliminazioni. Proteggi e carica conserva i file cloud quando quelli locali vengono rimossi, ma le modifiche locali possono comunque aggiornare le versioni nel cloud. Non è un archivio immutabile né sostituisce una copia di sicurezza separata.

I trasferimenti avvengono quando l’app desktop e il computer possono eseguirli. Sospensione, perdita di rete, unità esterne inaccessibili, sincronizzazione in pausa, limiti di spazio e modifiche ai permessi possono ritardarli. Gli elementi esclusi e le cartelle di sistema virtuali non supportate vengono ignorati. Vault usa una procedura separata.

## Risoluzione dei problemi

**Continua è disattivato.** Scegli una cartella locale tramite Sfoglia e conferma nella finestra di selezione. Controlla che il percorso appaia accanto a Sfoglia.

**Manca un file nella cartella cloud.** Verifica spazio di lavoro, destinazione, modalità, criteri di esclusione e Problemi. Controlla che il file locale sia dentro la cartella scelta e non allo stesso livello.

**Il nuovo abbinamento manca o non parte.** Aggiorna la vista Sincronizzazione, controlla lo spazio di lavoro e l’eventuale pausa, poi riavvia l’app se necessario. In questa verifica locale è stato necessario riavviare l’app prima che il motore iniziasse il primo trasferimento. Non aggiungere ripetutamente lo stesso abbinamento mentre ne controlli lo stato salvato.

**I trasferimenti restano fermi.** Controlla connessione, spazio di archiviazione e accesso all’unità locale. Usa Sincronizza ora dopo aver corretto la causa. Comunica modalità, testo dell’errore e nome del file di esempio all’[assistenza](https://dosya.dev/contact/), senza credenziali né contenuti privati dei file.

**Mi serve un’altra modalità o un altro elenco di esclusioni.** L’attuale Panoramica non permette di modificare queste impostazioni salvate. Metti in pausa e rimuovi l’abbinamento, poi ricrealo con le scelte desiderate. Prima controlla i file già presenti su entrambi i lati: il nuovo abbinamento esegue un nuovo confronto.

## Domande frequenti

### Rimuovi elimina i miei file?

Rimuove l’abbinamento di sincronizzazione. I file locali e cloud esistenti restano.

### Perché manca un file escluso?

I percorsi che corrispondono alle esclusioni vengono ignorati intenzionalmente. Controllale in Avanzate quando crei l’abbinamento.

### Posso usare un intero spazio di lavoro come destinazione?

Sì, scegliendo Radice (intero spazio di lavoro). Per una prima prova è più facile verificare una cartella dedicata.

## Guide correlate

- [Installare l’app desktop e accedere](/desktop/install-and-sign-in)
- [Scegliere una modalità di sincronizzazione desktop](/desktop/sync-modes)
- [Caricare file e cartelle](/uploading/files-and-folders)
