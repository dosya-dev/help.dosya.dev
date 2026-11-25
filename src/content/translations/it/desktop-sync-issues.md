---
{
  "articleId": "hc-desktop-sync-issues",
  "locale": "it",
  "revision": 3,
  "title": "Diagnostica la sincronizzazione desktop con Problemi e Attività",
  "summary": "Individua errori di cartella, avvisi e file non sincronizzati, usa Attività per seguire l’avanzamento, correggi la causa, riprova e verifica la destinazione.",
  "category": "desktop",
  "articleSlug": "sync-issues",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Interfaccia Sync, gestori IPC, registro errori, Retry del poller reale e riconciliazione in coda verificati nel codice il 2026-10-11. Schermate native macOS con API/D1/R2 isolati mostrano i comandi Issues, Activity e Overview per i file non sincronizzati. Un EACCES reale su un file di esempio illeggibile di 41 byte ha generato una voce nell’elenco; ripristinando il permesso e scegliendo Retry, il file è stato caricato, l’errore cancellato e i byte scaricati dalla destinazione corrispondevano. Anche Keep both manuale e automatico si sono conclusi correttamente. Retry durante un trasferimento attivo è coperto da test automatici SQLite/poller. Recupero della rete, Retry per errori di cartella, Clear, Windows/Linux, recupero permessi nella versione Mac App Store in sandbox e comportamento in produzione sono verificati solo nel codice o non verificati. Le correzioni desktop corrispondenti devono essere rilasciate prima di pubblicare queste istruzioni. Aspetto e testo ripetuto verificati rispetto alle istruzioni esistenti e al soggetto dello screenshot; migrazione: apps/help/scripts/rewrite-task-copy.mjs. Nessuna modifica al comportamento del prodotto o alle immagini.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-modes",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "sincronizzazione desktop",
    "problemi di sincronizzazione",
    "attività",
    "file non sincronizzati",
    "riprova",
    "senza connessione",
    "permesso cartella"
  ],
  "sourceRevision": 2,
  "sourceHash": "146c1b5026280002ed7f222bf10a214d7fa82d5e0a2b1a5decbb85ccd172da00"
}
---
Apri **Sincronizzazione**, controlla la cartella interessata in **Panoramica**, poi usa **Problemi** per errori e avvisi della cartella e **Attività** per le operazioni recenti. Per i singoli file non sincronizzati, scegli l’indicatore **N file non sincronizzati** in Panoramica. Correggi la causa prima di scegliere **Riprova**, poi verifica che i file desiderati siano arrivati a destinazione.

## Prima di iniziare

- Scegli lo spazio di lavoro che contiene l’abbinamento interessato. Annota cartella cloud, percorso locale e **Modo** in Panoramica.
- Lascia l’app desktop aperta e il computer attivo mentre controlli un trasferimento. Ricollega eventuali unità esterne usate dall’abbinamento.
- Conserva una copia separata dei lavori importanti prima di eseguire un’operazione di recupero che potrebbe sostituire o rimuovere un file.
- Controlla la [direzione della modalità di sincronizzazione](/desktop/sync-modes). Le modifiche locali non vengono caricate con Scarica dal cloud o Salva localmente; quelle cloud non vengono scaricate con Carica sul cloud o Proteggi e carica.
- Annota il testo dell’errore prima di cancellare un elenco o riavviare. Nomi e percorsi possono contenere dati personali; non includere credenziali o materiale privato nelle segnalazioni.

## Passaggi: individua cosa richiede attenzione

1. **Trova l’abbinamento in Panoramica.** Scegli **Sincronizzazione** nella barra laterale. Individua cartella cloud e percorso locale, poi controlla **Modo** e **Stato**. **In pausa** richiede che tu riprenda la sincronizzazione, **Offline** indica un problema di connessione e **In attesa** può indicare un limite temporaneo di richieste. **Sincronizzato** descrive il ciclo corrente della cartella; controlla anche l’indicatore dei file non sincronizzati.
2. **Apri Problemi.** Scegli la scheda **Problemi**. Un errore di cartella mostra messaggio, percorso, **Riprova** e **Segnala**. Una richiesta di permesso macOS offre **Riseleziona cartella**: scegli di nuovo la cartella locale desiderata nella finestra del sistema operativo. Gli avvisi spiegano condizioni come ritardi nel monitoraggio, file ignorati o copie di conflitto. Leggi l’avviso prima di decidere: non significa necessariamente che l’intera cartella abbia smesso di sincronizzarsi.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-issues-verified-2026-10-11.webp" alt="Scheda Problemi di Sincronizzazione desktop con avviso informativo su una copia di conflitto e azione Mostra entrambe." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Problemi</strong> mostra anche avvisi informativi. Questo esempio segnala una copia di conflitto conservata; i comandi per i singoli file non sincronizzati sono in Panoramica. <a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

3. **Controlla i singoli file non sincronizzati in Panoramica.** Torna a **Panoramica** e scegli **N file non sincronizzati** sotto lo stato della cartella, se visibile. L’elenco espanso mostra percorso, motivo e **si riprova** o **non si riprova** per ogni file. **non si riprova** indica che i tentativi automatici sono cessati; non impedisce di riprovare manualmente dopo aver corretto la causa.
<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp" alt="Panoramica desktop con elenco espanso dei file non sincronizzati, errore di accesso a retry-notes.txt e pulsanti Riprova e Pulisci." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>L’indicatore <strong>1 file non sincronizzato</strong> espande l’elenco dei file non sincronizzati. In questo esempio occorre correggere il permesso di accesso locale prima di scegliere <strong>Riprova</strong>; <strong>Pulisci</strong> elimina solo l’errore registrato. <a href="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

4. **Controlla avanzamento e contesto in Attività.** Scegli **Attività**. Leggi i messaggi sulle operazioni della cartella interessata. Durante un ciclo, l’intestazione si aggiorna mostrando la fase corrente e il tempo trascorso. La preparazione può richiedere tempo prima che appaia una percentuale di trasferimento. Attività può includere abbinamenti di altri spazi di lavoro: usa il nome della cartella per individuare le voci pertinenti.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Scheda Attività di Sincronizzazione desktop con messaggi sulle operazioni recenti, orari e nomi delle cartelle." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Attività</strong> aiuta a capire cosa è successo e cosa sta accadendo. Associa ogni messaggio alla sua cartella: le voci recenti possono riguardare più spazi di lavoro. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Passaggi: correggi la causa e riprova

1. **Correggi la causa indicata.** Ripristina connessione o unità, chiudi l’applicazione che tiene occupato un file oppure correggi i permessi di accesso locali. Per un errore di spazio cloud o permessi dello spazio di lavoro, intervieni sul limite pertinente o chiedi all’amministratore l’accesso necessario. Per un download controlla anche lo spazio disponibile sul computer.
2. **Riprendi un abbinamento messo in pausa intenzionalmente.** In Panoramica usa il comando **Riprendi** sulla riga. Il pulsante **Riprendi tutto** di uno spazio di lavoro riprende i suoi abbinamenti in pausa. Se il banner indica **Sincronizzazione in pausa per tutte le cartelle.**, l’azione **Riprendi tutto** toglie la pausa globale. Una cartella in attesa del permesso macOS richiede comunque **Riseleziona cartella**.
3. **Usa il comando Riprova appropriato.** Per un errore di cartella, scegli **Riprova** sulla relativa scheda Problemi. Per i file non sincronizzati, espandi **N file non sincronizzati** in Panoramica e scegli **Riprova** nell’elenco. Il comando riprova a sincronizzare tutti i file non sincronizzati dell’abbinamento, anche quelli contrassegnati **non si riprova**. Restano nell’elenco finché i trasferimenti riusciti non ne cancellano gli errori.
4. **Attendi la fine del ciclo.** Usa il comando **Sincronizza ora** della riga se serve un nuovo ciclo dopo aver corretto la causa. Il comando richiede l’avvio di un’operazione, ma non concede permessi né risolve conflitti. Evita di premerlo ripetutamente mentre un ciclo è già in corso. Controlla il risultato in Attività.
5. **Verifica la destinazione.** Segui la direzione dell’abbinamento fino alla cartella cloud o locale corretta. Controlla i nomi dei file desiderati e apri le copie nella destinazione per verificare che siano le versioni attese. Per i file importanti, confrontale con le copie separate conservate.

## Risultato previsto

I file interessati arrivano alla destinazione prevista e le loro voci scompaiono dall’elenco dei file non sincronizzati. Dopo il ciclo la cartella torna allo stato normale, senza errori o conflitti pertinenti irrisolti. Un eventuale avviso informativo può ancora spiegare una limitazione dell’abbinamento.

Controlla la destinazione oltre all’interfaccia. **Sync complete**, **Sincronizzato**, un’etichetta **Ultima sync** recente o una notifica di successo non dimostrano da soli che tutti i file siano stati trasferiti. Un file escluso non rientra nei trasferimenti dell’abbinamento.

## Azioni da usare con cautela

**Pulisci** nell’elenco dei file non sincronizzati elimina gli errori registrati. Non corregge la causa né dimostra che il trasferimento sia riuscito. La sincronizzazione dei file può essere ritentata in un ciclo successivo. Se vuoi confermare il recupero, preferisci Riprova dopo aver corretto la causa.

Il menu a tre punti della riga contiene **Apri cartella** e **Rimuovi**. Rimuovi interrompe l’abbinamento e ne cancella il collegamento salvato e lo stato di sincronizzazione; i file locali e cloud esistenti restano. Rimuovere e aggiungere di nuovo un abbinamento avvia un nuovo confronto. Fallo solo se vuoi ricreare la relazione, dopo aver annotato destinazione, modalità ed esclusioni e conservato copie dei file importanti.

Se Panoramica chiede cosa fare con file scomparsi localmente, ricollega o individua prima l’unità o cartella prevista. **Mantieni le copie nel cloud** rifiuta l’eliminazione dal cloud in attesa di conferma. **Elimina anche dal cloud** la autorizza e sposta i file interessati nel cestino cloud. Non usare l’azione di eliminazione per ignorare una richiesta che non comprendi.

## Limitazioni

Problemi non è un elenco completo dei singoli file non sincronizzati. Il suo indicatore non conta tutti gli avvisi o le richieste di permesso. Controlla l’indicatore dei file non sincronizzati in Panoramica anche se Problemi indica **Nessun errore**.

Attività mostra messaggi recenti di sincronizzazione, non una cronologia permanente completa. L’istantanea di stato attuale contiene le ultime 50 voci di tutti gli abbinamenti. Un elenco dei file non sincronizzati mostra fino a 200 errori recenti per abbinamento; il totale può essere maggiore. Riprova comprende i file non sincronizzati dell’abbinamento, anche quelli fuori dall’elenco visibile.

Modalità, esclusioni e permessi scelti continuano a regolare i trasferimenti dopo un nuovo tentativo. Questa guida tratta la sincronizzazione ordinaria delle cartelle; Vault usa una procedura separata. La richiesta di accesso alle cartelle nella versione del Mac App Store è specifica della versione macOS in sandbox.

## Risoluzione dei problemi

**La cartella è Offline.** Ripristina la connessione e lascia aperta l’app. Il sistema di sincronizzazione verifica il ripristino della connessione e riprende quando questa torna disponibile. Se Attività segnala manutenzione, attendi che il servizio torni disponibile. Ricreare l’abbinamento non ripristina la connessione.

**La riga indica In attesa.** Il limite al numero di richieste può sospenderne temporaneamente l’invio. Attendi la fine del periodo: il motore programma la ripresa autonomamente. Riprovare più volte non elimina il limite.

**Problemi indica Nessun errore, ma manca un file.** Controlla l’indicatore dei file non sincronizzati in Panoramica, lo spazio di lavoro attivo, la modalità e il percorso locale. Verifica eventuali esclusioni, poi controlla la destinazione prevista.

**Riprova viene eseguito, ma l’errore torna.** Rileggi il motivo: la causa potrebbe essere ancora presente. Un tentativo manuale riabilita i tentativi automatici; non modifica limiti di spazio o permessi.

**Attività sembra occupata con un’altra cartella.** Può mostrare più spazi di lavoro. Associa il nome della cartella all’abbinamento che stai diagnosticando e verifica lo spazio di lavoro selezionato in Panoramica.

**L’app non mostra lo stato di sincronizzazione.** Panoramica offre **Riprova** quando non raggiunge il motore di sincronizzazione. Usa l’azione, poi riavvia l’app desktop se lo stato resta indisponibile. Annota prima eventuali errori visibili.

**Non riesco ancora a identificare la causa.** Scegli **Segnala** sull’errore della cartella oppure apri **Aiuto → Segnala un problema…**. Descrivi direzione attesa, cartella interessata, errore e tentativi già fatti. Controlla le opzioni per screenshot e diagnostica prima di scegliere **Invia**. Il registro recente facoltativo include nomi di file ed è disattivato per impostazione predefinita. Lo screenshot viene acquisito all’invio: mostra solo ciò che intendi condividere.

## Domande frequenti

### Perché una cartella con stato Sincronizzato può mostrare file non sincronizzati?

Lo stato della riga e l’elenco degli errori dei singoli file descrivono cose diverse. Un ciclo può terminare mentre alcuni file restano non sincronizzati. Espandi l’indicatore e controllali singolarmente.

### Riprova include i file contrassegnati non si riprova?

Sì. Riprova nell’elenco prepara tutti i file non sincronizzati dell’abbinamento a un nuovo tentativo, anche quelli contrassegnati non si riprova. Correggi prima la causa.

### Pulisci elimina i file non sincronizzati?

No. Cancella l’elenco degli errori. I file restano dove sono e un ciclo successivo può riprovare a sincronizzarli.

### Devo cambiare modalità per far apparire un file mancante?

Controlla prima che la modalità attuale corrisponda alla direzione desiderata. Cambiare la relazione può comportare aggiornamenti ed eliminazioni diversi. Esamina errori ed esclusioni prima di decidere se creare un altro abbinamento.

## Guide correlate

- [Configurare la sincronizzazione desktop](/desktop/sync-folder)
- [Scegliere una modalità di sincronizzazione desktop](/desktop/sync-modes)
- [Risolvere i conflitti desktop e conservare entrambe le copie](/desktop/sync-conflicts)
