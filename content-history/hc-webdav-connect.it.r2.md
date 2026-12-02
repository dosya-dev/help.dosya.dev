---
{
  "articleId": "hc-webdav-connect",
  "locale": "it",
  "revision": 2,
  "title": "Collegarsi a dosya con WebDAV",
  "summary": "Configura il WebDAV di dosya in Cyberduck con chiave API e percorso, seguendo schermate verificate; controlla i byte trasferiti e risolvi i limiti di accesso, trasferimento e recupero.",
  "category": "integrations",
  "articleSlug": "webdav",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Esaminato il 2026-10-14 rispetto a implementazione e test locali. Verificati creazione chiave nell’interfaccia e Cyberduck 9.5.4 nativo su macOS il 2026-10-11 con API/D1/R2 isolati tramite HTTPS locale. Una chiave ad accesso completo, limitata a WebDAV e a uno spazio, ha elencato sei raccolte, creato una cartella, caricato un campione di 58 byte in All e scaricato il file. Download API/cloud e nativo corrispondevano ai byte originali. Verificati rifiuti per radice e viste di sola lettura, chiave non valida ed esclusione REST. Quattro suite hanno superato 37 test senza ripetizioni su metodi, ruoli, vincoli a cartella e montaggi con etichetta. Il certificato locale noto è stato accettato a ogni connessione senza fiducia permanente; comportamento del certificato di produzione non verificato. Finder, Windows Explorer, montaggi Linux, altre versioni del client, montaggi nativi vincolati o di sola lettura e produzione non verificati. Acquisizioni con account di prova e controlli reali. Grafica e testo ripetuto confrontati con istruzioni e soggetto degli screenshot; migrazione: apps/help/scripts/rewrite-task-copy.mjs. Nessuna modifica al prodotto o alle immagini. Revisione supplementare dei sorgenti: src/pages/developer/webdav.astro; apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/lib/webdav/auth.ts; apps/api/src/lib/webdav/path-resolver.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/lib/files/purge.ts; apps/cron/src/index.ts. Riferimento ufficiale: https://docs.cyberduck.io/protocols/webdav/. Comandi esterni derivati dai sorgenti e verificati su dati temporanei locali ove indicato; nessuna credenziale di produzione o scrittura remota. Le acquisizioni mantengono l’ambito originale. Prove su ripristino e revoca: apps/api/src/pages/api/files/[id]/index.ts; apps/api/src/lib/repo/repo-d1/files.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/lib/webdav/views.ts.",
  "related": [
    "hc-api-key",
    "hc-upload-files",
    "hc-version-history",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "protocollo WebDAV",
    "client Cyberduck",
    "collegare spazio di lavoro",
    "chiave API",
    "cartella All",
    "unità di rete",
    "indirizzo spazio di lavoro"
  ],
  "sourceRevision": 5,
  "sourceHash": "3304b7fdaac2aa1703ac29addb36c49dc4a255cfe354aaf9f1f9e95d674ff7e5"
}
---
Apri **Integrazioni → WebDAV** nello spazio di lavoro previsto e copia l’indirizzo. Connettiti con **WebDAV su HTTPS**, usando l’email dell’account come nome utente e la chiave API `dos_…` completa come password. Per una connessione ordinaria apri **All** prima di caricare: le altre raccolte nella radice sono viste di sola lettura.

## Prima di iniziare

- Accedi a dosya e scegli lo spazio di lavoro. Il tuo ruolo deve consentire WebDAV e le operazioni sui file previste.
- Usa un client WebDAV con HTTPS e autenticazione con nome utente e password. Qui si usa Cyberduck su macOS; altri client possono chiamare i campi diversamente.
- Decidi se ti servono solo elenchi e download o anche caricamenti e gestione dei file. Usa una chiave dedicata, così potrai sostituirla o revocarla senza toccare le altre.
- Per la prima prova prepara un file innocuo con un nome univoco e conservane la copia locale durante il controllo.
- La connessione dà accesso ai file ordinari dello spazio di lavoro. Il Vault ha un flusso proprio e non è accessibile tramite WebDAV.

## Passaggi: crea una chiave per il client

1. **Apri Profilo → Chiavi API.** Scegli **Crea una chiave API**. In **A cosa serve?** inserisci un nome riconoscibile, per esempio il nome del client e del computer.
2. **Scegli i permessi.** Scegli **Sola lettura** per elenchi e download. La prova di caricamento richiede **Accesso completo**, che permette anche di spostare ed eliminare entro i limiti del tuo account. **Solo caricamento** non può elencare cartelle e non è adatto a questa procedura.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-permission-2026-10-11.webp"><img src="/screenshots/webdav-key-permission-2026-10-11.webp" alt="Modulo New API key con un’etichetta di prova per WebDAV e le opzioni Read only, Upload only e Full access." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Scegli il permesso adatto all’uso. L’esempio usa <strong>Full access</strong> per provare il caricamento; <strong>Read only</strong> basta per elenchi e download. <a href="/screenshots/webdav-key-permission-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

3. **Limita protocolli e spazio di lavoro.** Apri **Restrizioni e scadenza**. In **Quale ambito di accesso ha? → Protocolli**, scegli **Solo quelli che scelgo** e spunta **WebDAV**. Scegli lo spazio previsto in **Spazio di lavoro**. Controlla la scadenza e gli eventuali limiti di indirizzo, orario o utilizzo: valgono anche nel client.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-restrictions-2026-10-11.webp"><img src="/screenshots/webdav-key-restrictions-2026-10-11.webp" alt="Restrizioni della chiave API con Only the ones I pick selezionato, WebDAV spuntato e uno spazio di prova scelto." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Questa chiave consente <strong>WebDAV</strong> in uno spazio di lavoro. Protocollo e spazio di lavoro si limitano con due scelte separate. <a href="/screenshots/webdav-key-restrictions-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

4. **Genera la chiave e conservala al sicuro.** Controlla il riepilogo e scegli **Genera la chiave**. Copia la chiave completa dalla finestra prima di scegliere **Fatto**: viene mostrata una sola volta. L’etichetta e il prefisso nell’elenco non bastano per autenticare il client. Consulta [Gestione delle chiavi API](/developers/api-key) per la procedura completa.

## Passaggi: connettiti allo spazio di lavoro

1. **Copia l’indirizzo dello spazio.** Torna a **Integrazioni → WebDAV** e copia l’URL in **Indirizzo del servizio e credenziali**, compresi percorso e barra finale. L’ID identifica lo spazio; il segmento con il nome dà il nome alla connessione. Lascia gli spazi codificati come `%20`.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-endpoint-2026-10-11.webp"><img src="/screenshots/webdav-endpoint-2026-10-11.webp" alt="Pagina dell’integrazione WebDAV di dosya con l’indirizzo dello spazio di prova e le istruzioni per autenticarsi con email e chiave API." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Copia l’indirizzo dello <strong>spazio attualmente selezionato</strong>. L’email è il nome utente; la chiave API è la password. <a href="/screenshots/webdav-endpoint-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

2. **Apri la finestra di connessione.** In Cyberduck scegli **Open Connection** e **WebDAV (HTTPS)**. Se la tua versione mostra **WebDAV (HTTP/SSL)**, scegli quella: è l’opzione sicura. La [documentazione WebDAV di Cyberduck](https://docs.cyberduck.io/protocols/webdav/) spiega l’autenticazione HTTPS.
3. **Inserisci indirizzo e credenziali.** Se il client accetta un URL completo, incollalo. Se invece ha campi separati, compila quelli seguenti. In Cyberduck il percorso va in **Path**, separato da **Server**.

| Campo | Cosa inserire |
| --- | --- |
| Protocollo | WebDAV su HTTPS |
| Server | `api.dosya.dev` |
| Porta | `443` |
| Path | Tutto ciò che segue l’host nell’URL copiato, incluso `/webdav/mount/…/` |
| Username | Email dell’account proprietario della chiave API |
| Password | Chiave API `dos_…` completa |

Lascia disattivato **Anonymous Login**. Usa la chiave API come password, non la password dell’account o di un link di condivisione. Salva la credenziale solo nell’archivio sicuro del client, e solo se è opportuno su questo computer.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Finestra di connessione WebDAV (HTTPS) di Cyberduck con i campi separati Server, Port, Username, Password (mascherata) e Path." width="1040" height="750" loading="lazy" decoding="async" /></a>
  <figcaption>La finestra nativa separa <strong>Server</strong> da <strong>Path</strong>. L’immagine usa un server locale di prova; per dosya usa <strong>api.dosya.dev</strong>, porta <strong>443</strong> e il percorso copiato. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

4. **Connettiti ed esamina il risultato.** Scegli **Collega** e, se appare una finestra di accesso, inserisci di nuovo la stessa email e la stessa chiave API. In una connessione ordinaria la radice elenca **All**, **Documents**, **Videos**, **Images**, **Shared** e **Deleted**. Apri **All** per esplorare le cartelle reali e scegliere una destinazione.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-collections-2026-10-11.webp" alt="Cyberduck connesso: la radice dello spazio di prova elenca All, Deleted, Documents, Images, Shared e Videos." width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>La radice ordinaria elenca sei raccolte. Apri <strong>All</strong> per le cartelle scrivibili; le altre cinque sono viste di sola lettura. <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Passaggi: verifica un trasferimento di prova

1. **Scegli la destinazione in All.** Usa **All** per la radice ordinaria o apri una cartella al suo interno. Puoi crearne una di prova se chiave e ruolo lo consentono. La radice della connessione e le cinque viste intelligenti non accettano caricamenti.
2. **Carica il campione.** In Cyberduck usa **File → Upload…** e scegli il file locale con nome unico. Attendi che finisca. Alla prima prova non sovrascrivere un file con lo stesso nome.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-files-2026-10-11.webp" alt="Cyberduck aperto su All con il file caricato webdav-upload-check.txt da 58 byte e una cartella separata WebDAV checks." width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>Il file di prova appare nella radice di <strong>All</strong> come <strong>webdav-upload-check.txt</strong>, con accanto la dimensione di 58 byte. <a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

3. **Verifica in dosya.** Apri **File** nello stesso spazio e cartella, aggiorna l’elenco se serve e controlla nome e dimensione. La raccolta WebDAV **All** corrisponde alla gerarchia ordinaria: non è una cartella in più da cercare nell’app web.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-destination-2026-10-11.webp"><img src="/screenshots/webdav-destination-2026-10-11.webp" alt="Pagina File di dosya con lo stesso file di prova webdav-upload-check.txt caricato dal client WebDAV nativo." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Controlla <strong>lo stesso spazio e la stessa destinazione</strong> nella pagina File di dosya. Il campione è stato caricato nella radice ordinaria tramite la raccolta All di WebDAV. <a href="/screenshots/webdav-destination-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

4. **Controlla una copia scaricata.** Con il client, scarica il file di prova in un’altra cartella locale e aprilo. Verifica che sia il file previsto prima di affidarti alla connessione.

## Risultato previsto

Il client mostra le cartelle previste. Con i permessi necessari, il campione appare sia nella gerarchia **All** del client sia nell’elenco **File** di dosya e la copia scaricata corrisponde all’originale.

Disconnettendo il client termini la connessione, ma non elimini file dal cloud né revochi la chiave. Riconnettiti con indirizzo e credenziali salvati quando serve. WebDAV da solo non crea un abbinamento per sincronizzare cartelle desktop né garantisce copie offline. Consulta [Sincronizzazione cartelle desktop](/desktop/sync-folder) se è questo che ti serve.

## Chiavi limitate a una cartella e altri limiti

Se scegli **Scegli cartella…** per una chiave vincolata a uno spazio, quella cartella diventa la radice della connessione. I suoi contenuti appaiono direttamente, senza la raccolta **All** e le viste intelligenti abituali. Usa l’indirizzo copiato dello spazio; non aggiungere il nome della cartella al percorso: la cartella è già la radice. Le chiavi vincolate a cartelle funzionano con WebDAV e gateway S3, ma sono rifiutate da API REST e SFTP. Se sposti la cartella nel cestino, la connessione non funziona finché non la ripristini.

I permessi della chiave non aggiungono permessi al ruolo. Un accesso riuscito non garantisce quindi caricamento, creazione di cartelle, spostamento o eliminazione. Valgono anche scadenza, protocolli scelti, indirizzi consentiti, orari attivi, limiti d’uso e spazio disponibile nello spazio di lavoro.

Questa procedura usa Cyberduck. Un montaggio Finder o Explorer usa controlli e comportamenti diversi; consulta la [guida al montaggio WebDAV](https://dosya.dev/tutorials/mount-your-storage-with-webdav/) e il [riferimento del protocollo](https://dosya.dev/developer/webdav/) per le alternative.


## Limiti di trasferimento e recupero

Un nuovo PUT WebDAV riuscito restituisce **201**; una sostituzione allo stesso percorso restituisce **204** e crea una versione dosya. Entrambi includono un ETag. Caricare un file con lo stesso nome non è quindi un semplice controllo dei duplicati: verifica la destinazione prima di approvare la sovrascrittura. La cronologia conserva 10 versioni, salvo diversa impostazione; se il proprietario ha il piano gratuito, le versioni più vecchie possono essere rimosse dopo sette giorni. Una copia di sicurezza conservata solo nella cronologia non è né indipendente né permanente.

I caricamenti WebDAV richiedono **Content-Length**. Se manca, viene restituito **411** con **Content-Length header is required**; una lunghezza del corpo diversa restituisce 400. La cartella superiore deve esistere, altrimenti PUT restituisce **409 Parent folder does not exist**. Regole su estensioni, dimensione massima e quota si applicano insieme ai limiti espliciti di chiave e ruolo; un rifiuto per dimensione può essere 413 e per spazio insufficiente 507. Questi valori dipendono dalle regole attuali. Inoltre, un singolo caricamento WebDAV non può superare circa 100 MB, qualunque sia il piano: invia i file più grandi tramite l’app web o l’[indirizzo del servizio S3](/integrations/s3-connect).

Per i download, GET supporta un solo intervallo di byte e risponde con **206** e **Content-Range**; un intervallo non valido restituisce **416**. Prima di restituire i byte, GET verifica i permessi di accesso e di download e gli eventuali blocchi. Ogni flusso può consumare uno slot e parte della quota giornaliera di traffico in uscita; HEAD e le risposte 304 senza corpo non contano come download. Se il client apre più flussi paralleli per un file, ridurre solo il numero di file simultanei potrebbe non bastare a ridurre i flussi simultanei. Se un limite esplicito li rifiuta, riduci i trasferimenti o le richieste di intervallo in parallelo.

WebDAV è disponibile nei piani gratuiti e in quelli a pagamento. I limiti del piano su numero di richieste e simultaneità non sono imposti all’accesso WebDAV, ma valgono i limiti espliciti di chiave e ruolo e la quota giornaliera di traffico in uscita. A parte, valgono i limiti di **600 richieste al minuto per utente** e **1.200 per IP**. Un 429 può includere **Retry-After**: rispettalo prima di riprovare, invece di riconnetterti a raffica. L’autenticazione non aggira condizioni su orari o indirizzi.

Le eliminazioni fatte da un client con accesso completo agiscono sul cloud: file e cartelle idonei vanno nel cestino e i link vengono revocati. Il ruolo può consentire solo l’eliminazione dei propri file; una cartella con proprietari diversi può essere rifiutata. I byte nel cestino contano fino all’eliminazione definitiva. Il periodo dipende dal piano effettivo del proprietario: sette giorni con il piano gratuito, 30 con gli altri, con un’elaborazione programmata dopo la scadenza. L’eliminazione definitiva è irreversibile e il ripristino non ricrea un URL revocato. La vista WebDAV **Deleted** è di sola lettura; usa i controlli del cestino dosya per ripristinare o eliminare definitivamente.

## Messaggi esatti di rifiuto della connessione

| Stato e risposta | Cosa controllare |
| --- | --- |
| 401 **Unauthorized**, con `WWW-Authenticate: Basic realm="dosya.dev"` | Autenticazione Basic mancante o errata, email errata, chiave non valida, scaduta o revocata oppure chiave di un sito WordPress. L’email non distingue tra maiuscole e minuscole; la password completa deve iniziare con `dos_`. |
| 500 **Internal Server Error** durante l’autenticazione | È un guasto dell’archivio delle credenziali, non una password errata: attendi prima di sostituire una chiave valida. |
| 403 **This API key is not permitted to use WebDAV** | WebDAV non è tra i protocolli consentiti dalla chiave. |
| 403 **This API key is pinned to a different workspace** | Lo spazio di lavoro montato non è quello a cui è vincolata la chiave. |
| 403 **Not a member of this workspace** | Oltre alla chiave, devi essere membro dello spazio di lavoro. |
| 403 **This API key is anchored outside your permitted folder** | La radice della chiave non rientra nella limitazione di cartella più stretta del membro. |
| 403 **This API key's anchor folder is no longer available** | La cartella scelta è stata rimossa o cestinata; ripristinala, se puoi, oppure crea una nuova chiave con l’ambito corretto. |
| 403 **This role is not permitted to use WebDAV** | Chiedi l’accesso WebDAV al proprietario o a un amministratore. |
| 403 **API key scope 'read' cannot upload files** | Mantieni la chiave in sola lettura oppure crea un client separato con una chiave che consenta il caricamento. |
| 423 **Locked** | Il file, una cartella che lo contiene o la destinazione è bloccata: risolvi il blocco in dosya anziché riprovare a sovrascrivere. |

Il servizio controlla percorso e configurazione e applica i limiti per IP, poi verifica autenticazione, protocollo della chiave, condizioni e uso della chiave, limiti dell’utente, spazio, appartenenza, cartella di riferimento e ruolo prima dei permessi specifici del metodo. Correggere un errore può quindi rivelare un’altra restrizione valida. Le risorse nascoste e il loro contenuto risultano inesistenti per chi non può vederle; indovinare un percorso non amplia il montaggio.

## Risoluzione dei problemi

**Il client chiede ripetutamente la password o indica Unauthorized.** Usa l’email del proprietario della chiave e la chiave completa. Verifica che non sia scaduta o revocata. Etichetta o prefisso non bastano. Sostituisci una chiave persa da Profilo → Chiavi API, aggiorna il client e revoca la vecchia credenziale se opportuno.

**Il client indica Forbidden.** Controlla **Permesso**, **Protocolli** e **Ambito di accesso** della chiave e verifica che il ruolo consenta WebDAV. Una chiave vincolata non può connettersi a un altro spazio. Anche indirizzi e orari possono rifiutare credenziali valide. Per cambiare ruolo chiedi al proprietario o a un amministratore.

**L’elenco funziona, ma i caricamenti non riescono.** Usa **All** o una cartella al suo interno per una connessione ordinaria. **Documents**, **Videos**, **Images**, **Shared** e **Deleted** sono viste di sola lettura. Controlla se la chiave è di sola lettura, se il ruolo consente caricamenti e se la destinazione è bloccata o ha raggiunto un limite. Una cartella superiore mancante va creata prima.

**Appaiono solo i contenuti di una cartella, senza All.** Controlla se la chiave o l’appartenenza è limitata a una cartella. La cartella è la radice della connessione: è normale che non compaia come voce nell’elenco.

**Server o spazio non trovato.** Copia l’indirizzo attuale dalla pagina di integrazione dello spazio previsto. Mantieni ID e percorso completo invece di usare solo l’host o indovinare un nome. Se il servizio segnala manutenzione o troppe richieste, attendi il tempo indicato.

**Il client mostra un avviso sul certificato.** Fermati e controlla l’indirizzo HTTPS copiato e l’host previsto. Non ignorare un avviso inspiegato per far funzionare la connessione di produzione. Annota il messaggio da inviare all’assistenza privata.

**Il client indica che è riuscito, ma il file manca nella destinazione.** Controlla spazio attivo e cartella in entrambe le interfacce, aggiorna gli elenchi ed esamina il risultato del trasferimento. Verifica la destinazione effettiva e la copia scaricata, senza basarti solo sul messaggio di connessione o completamento.

Se il problema persiste, contatta l’[assistenza privata](https://app.dosya.dev/support) indicando client e versione, protocollo, operazione e messaggio. Negli screenshot che condividi non mostrare la chiave API completa, il campo password, le intestazioni di autorizzazione e i nomi privati.

## Domande frequenti

### Devo usare la password dell’account dosya?

No. Usa l’email come nome utente e la chiave API completa come password. La chiave deve consentire WebDAV.

### Posso caricare in Documents o Images?

Queste raccolte nella radice sono viste di sola lettura per una connessione ordinaria. Carica in **All** o in una cartella al suo interno.

### Posso limitare il client a una cartella?

Sì. Scegli spazio e cartella durante la creazione della chiave. La cartella diventa la radice; le raccolte dell’intero spazio non vengono mostrate.

### Anche il Vault è accessibile?

No. WebDAV espone file ordinari dello spazio di lavoro. Per i contenuti del Vault usa il flusso dedicato di dosya.

## Guide correlate

- [Gestione delle chiavi API](/developers/api-key)
- [Caricare file e cartelle](/uploading/files-and-folders)
- [Ripristinare una versione precedente](/files/version-history)
- [Riferimento del protocollo WebDAV](https://dosya.dev/developer/webdav/)
- [Cos’è WebDAV e quando usarlo](https://dosya.dev/blog/what-is-webdav/)
