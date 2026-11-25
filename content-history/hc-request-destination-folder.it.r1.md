---
{
  "articleId": "hc-request-destination-folder",
  "locale": "it",
  "revision": 1,
  "title": "Scegli una destinazione per i file richiesti",
  "summary": "Scegli dove arrivano i file richiesti, scopri come funzionano radice e cartelle per chi carica e verifica la destinazione in sicurezza prima di invitare persone esterne.",
  "category": "sharing",
  "articleSlug": "request-destination-folder",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/web/src/pages/file-requests.tsx; apps/api/src/pages/api/file-requests/create.ts; apps/api/src/pages/api/upload-request/[token]/upload.ts; apps/api/src/pages/api/upload-request/[token]/multipart/init.ts; e apps/api/src/lib/upload-request/guard.ts. Il comportamento in produzione non è stato verificato.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "cartella di destinazione della richiesta",
    "gestione delle richieste di file",
    "assistenza dosya",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "57e48bb384b61edb7dd249eb84de53c966da53df8972fac4aca0c9eab64714ff"
}
---
**Destinazione dei caricamenti** determina dove dosya archivia ogni invio accettato. Sceglila prima di distribuire il link, perché una modifica successiva riguarda solo i caricamenti futuri.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" alt="Mappa chiara e scura: scegli la destinazione, decidi se usare cartelle per chi carica e verifica un file di prova." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Imposta posizione di archiviazione e struttura delle cartelle prima di inviare gli inviti fuori dallo spazio di lavoro, poi verifica il percorso con un invio controllato. <a class="workflow-map-full" href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di scegliere

Il modulo web include un selettore di cartelle. I moduli di creazione desktop e mobile non lo includono, quindi le richieste create da queste app usano la radice effettiva dello spazio di lavoro. Usa l’app web se ti serve una cartella di ricezione specifica.

Per creare una richiesta serve **Carica i file** nello spazio di lavoro corrente. Per un membro vincolato a una cartella, la radice effettiva è l’ancoraggio assegnato e ogni cartella scelta deve restare in quel sottoalbero. La destinazione deve essere attiva, visibile e scrivibile; una cartella completamente bloccata non può accettare una richiesta. L’endpoint di creazione non applica una restrizione distinta per piani a pagamento.

Nel modulo web è attivo **Crea una cartella separata per ogni persona che carica file** per impostazione predefinita. Con questa opzione, dosya separa i file per persona sotto la destinazione della richiesta. Disattivala solo se tutti i file ricevuti devono condividere una cartella.

## Passaggi

1. Nell’app web apri **Richieste di file** e scegli **Nuova richiesta**.
2. Scegli **Via email** per inviare inviti o **Tramite link** per copiare un URL pubblico.
3. Inserisci **Titolo (facoltativo)** e **Messaggio (facoltativo)**. Un titolo chiaro facilita il riconoscimento della cartella di archiviazione risultante.
4. Apri **Destinazione dei caricamenti** e scegli la cartella attiva desiderata. Lasciando il campo vuoto compare **Radice dello spazio di lavoro**; i membri vincolati restano limitati al proprio ancoraggio.
5. Decidi se mantenere attivo **Crea una cartella separata per ogni persona che carica file**. Quando è attivo, i file di ogni persona che invia sono raggruppati sotto la posizione della richiesta.
6. Configura **Scade**, **Password (facoltativa)** ed eventuali **Opzioni avanzate**, come **Estensioni consentite**, **Peso massimo del file (MB)** o **Max file**.
7. Completa la richiesta. La modalità email richiede almeno un indirizzo valido e accetta al massimo i primi 100 indirizzi di destinatari inviati; la modalità link restituisce l’URL condivisibile della richiesta.
8. Prima di distribuirlo ampiamente, carica un file innocuo dalla pagina pubblica e verificane la cartella esatta nello spazio di archiviazione dello spazio di lavoro.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Pannello destinatari della richiesta di file dopo la scelta della destinazione, con indirizzi invitati e stato di caricamento in sospeso." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Dopo aver verificato il percorso di archiviazione, il pannello destinatari conferma quali inviti email appartengono alla richiesta configurata. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Come dosya crea le cartelle

Se le cartelle per chi carica sono attive e la richiesta ha un titolo, dosya crea prima una cartella con quel titolo sotto la destinazione scelta e la registra come posizione di ricezione della richiesta. Le singole cartelle di chi carica vengono create al suo interno. Senza titolo, queste cartelle si trovano direttamente sotto la destinazione scelta.

La pagina pubblica può usare l’identità verificata del destinatario, un nome o un’email inseriti, il nome di una cartella trascinata o un’etichetta ospite generata per il percorso di chi carica. I nomi delle cartelle sono normalizzati prima dell’archiviazione. Chi carica vede lo spazio di lavoro e i dettagli della richiesta, ma non un navigatore dell’albero interno delle cartelle del proprietario.

Il destinatario non ha bisogno di un account dosya. I file accettati diventano dati dello spazio di lavoro visibili ai membri autorizzati secondo l’ambito delle cartelle e le regole sugli elementi nascosti. L’archiviazione della richiesta consuma la quota dello spazio di lavoro.

## Risultato previsto

Un caricamento di prova viene accettato una volta, compare sotto la destinazione attiva scelta e segue la struttura selezionata con cartella condivisa o cartelle per chi carica. Gli inviti continuano a usare le stesse regole della richiesta confermate durante la configurazione.

## Risoluzione dei problemi

**La creazione indica “You don't have upload permission in this workspace.”** Usa un ruolo con **Carica i file** o chiedi a un amministratore dello spazio di lavoro di creare la richiesta.

**Ricevi “Destination folder not found.”** Riapri il selettore. La cartella potrebbe essere eliminata, nascosta, in un altro tenant o fuori dall’ambito del membro corrente.

**La risposta contiene “folder_locked.”** Un blocco completo impedisce nuovi file o cartelle sotto quella destinazione. Scegli un’altra posizione o chiedi a un membro autorizzato di sbloccarla.

**dosya indica che è impossibile creare la cartella con il titolo.** L’API restituisce **Could not create the “Title” folder for this request** se la configurazione per chi carica non riesce a creare la cartella della richiesta. Controlla nome, accesso in scrittura, stato della cartella e quota dello spazio di lavoro prima di riprovare.

**La richiesta si apre ma i caricamenti non riescono in seguito.** Dopo la creazione, la destinazione può essere bloccata o lo spazio di lavoro può esaurirsi. La pagina pubblica può mostrare **This upload request can no longer accept files.** per un blocco successivo; scegli una destinazione disponibile o libera spazio prima di riprovare.

## Guide correlate

- [Crea una richiesta di file](/sharing/file-request)
- [Gestisci una richiesta di file](/sharing/manage-file-request)
