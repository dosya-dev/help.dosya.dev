---
{
  "articleId": "hc-sftp-connect",
  "locale": "it",
  "revision": 2,
  "title": "Collegare un client SFTP",
  "summary": "Configura host, porta e password SFTP, verifica la chiave host SSH e prova i trasferimenti entro i limiti del gateway.",
  "category": "integrations",
  "articleSlug": "sftp-connect",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Esaminato il 2026-10-14 rispetto a apps/web/src/pages/integrations/sftp.tsx; apps/web/src/lib/integrations.ts; apps/web/src/components/api-keys/create-key-dialog.tsx; src/pages/developer/sftp.astro; apps/ftp-server/src/sftp.ts; apps/ftp-server/src/api.ts; apps/ftp-server/src/vfs.ts; apps/ftp-server/src/config.ts; apps/ftp-server/src/access.ts; apps/ftp-server/src/memory-limit.ts; apps/ftp-server/src/streaming-writer.ts; apps/ftp-server/dosya-sftp.service; apps/api/src/middleware.ts; apps/api/src/middleware.sftp-metering.unit.test.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/upload/open.ts; apps/api/src/lib/upload/finalize-session.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/files/[id]/index.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/pages/api/internal/files/trim-versions.ts. Mappa e connessione derivate dai sorgenti, senza certificazione con client reale. L’impronta della chiave host di produzione (sftp.dosya.dev porta 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) è stata verificata il 2026-12-11 con ssh-keyscan sul gateway di produzione e corrisponde al file della chiave sul gateway. Esaminati OPEN/CLOSE: gli handle di scrittura iniziano vuoti, CLOSE a zero byte salta il caricamento e il gateway attuale non supporta riprese persistenti. Riferimenti ufficiali: https://man.openbsd.org/sftp.1; https://man.openbsd.org/ssh_config.5. Correzione mirata verificata il 2026-10-23 rispetto a apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts e apps/api/src/lib/kv-cache.ts. Distinti tempi delle cache SFTP dalla propagazione separata dell’autorizzazione API; precisate latenza configurabile degli elenchi e sostituzione delle versioni. Revisione completa e acquisizioni mantengono data e ambito originali. Nessuna azione in produzione.",
  "related": [
    "hc-api-key-protocols",
    "hc-api-key-folder"
  ],
  "keywords": [
    "connessione SFTP",
    "host SFTP",
    "credenziale SFTP",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 8,
  "sourceHash": "4f6c993d0ef4f90039c09d23ab38269ba18f5e5dd73778ca53b40cc92c361555"
}
---
Connettiti a **sftp.dosya.dev**, porta **2222**, con **SFTP su SSH**. Il nome utente è l’email dell’account dosya e la password è una chiave API completa. Il servizio offre solo operazioni sui file: non è FTP, FTPS né una shell SSH interattiva.

## Crea credenziali utilizzabili dal client

Nell’app web scegli lo spazio di lavoro e apri **Integrazioni → SFTP**. Se appare **Il tuo ruolo non consente di usare SFTP**, chiedi accesso al proprietario o amministratore prima di creare un profilo nel client. Accesso SFTP e permessi di caricamento, download ed eliminazione sono decisioni separate del ruolo.

Apri **Profilo → Chiavi API → Crea una chiave API**. In **A cosa serve?** dai alla chiave un nome per questo computer e scegli **Sola lettura** per elenchi e download o **Accesso completo** per caricamento e gestione. Scegli **Restrizioni e scadenza → Quale ambito di accesso ha? → Protocolli → Solo quelli che scelgo**, seleziona **SFTP** e il vincolo **Spazio di lavoro** adatto. Generala e conserva il segreto mostrato una sola volta in privato.

Non scegliere **Scegli cartella…** per una credenziale SFTP: il protocollo rifiuta chiavi vincolate a cartelle. I vincoli a spazi di lavoro sono supportati. Una chiave **Solo caricamento** non può eseguire gli elenchi richiesti da questa guida. Evita anche restrizioni sugli IP consentiti: il gateway contatta l’API per tuo conto, quindi l’API non può verificare l’indirizzo originale e rifiuta la chiave limitata per IP. Restano valide scadenza, orari attivi e restrizioni d’uso applicabili.

## Configura la connessione

| Impostazione client | Valore dosya |
| --- | --- |
| Protocollo | SFTP / SSH File Transfer Protocol |
| Host | `sftp.dosya.dev` |
| Porta | `2222` |
| Nome utente | Email dell’account proprietario della chiave, rispettando maiuscole e minuscole |
| Autenticazione | Password |
| Password | Chiave API `dos_…` completa |
| Cartella iniziale | `/` per l’elenco degli spazi di lavoro |

Il server supporta l’autenticazione con password, non con chiave pubblica SSH. L’email non è un nome di spazio di lavoro e qui non si accede con la password dell’account. Salva la chiave solo nell’archivio privato delle credenziali del client.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-connect-process-2026-10-14.webp" data-light-href="/screenshots/sftp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-connect-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-connect-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-connect-process-2026-10-14.webp" alt="Connessione SFTP con host sftp.dosya.dev, porta 2222, verifica chiave host, scelta dello spazio di lavoro e confronto dei byte di prova." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa l’autenticazione con password per la chiave API, poi scegli lo spazio di lavoro prima di trasferire un campione. <a class="workflow-map-full" href="/screenshots/sftp-connect-process-2026-10-14.webp" data-light-href="/screenshots/sftp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-connect-process-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Per OpenSSH tieni separata l’email dall’host usando l’opzione utente SSH:

```sh
sftp -P 2222 -o User=you@example.com -o PreferredAuthentications=password -o PubkeyAuthentication=no sftp.dosya.dev
```

Sostituisci l’email di esempio con la tua. Inserisci la chiave API solo alla richiesta di password; comandi, script salvati e cronologia della shell non devono contenere segreti. `-P` seleziona la porta SFTP; `-p` minuscola ha un altro significato. Il client deve essere installato sul computer.

## Controlla l’host prima dell’autenticazione

Alla prima connessione il client ti mostra l’impronta della chiave host SSH del server e ti chiede se fidarti. La chiave host identifica il server, mentre la chiave API identifica il tuo account. Pubblichiamo la chiave di produzione qui nel centro assistenza, tramite HTTPS, e nel nostro white paper sulla sicurezza: entrambi i canali sono indipendenti dalla connessione SSH.

| Host e porta | Tipo di chiave | Impronta |
| --- | --- | --- |
| `sftp.dosya.dev`, porta `2222` | ED25519 | `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw` |

Prima di accettare, confronta carattere per carattere l’impronta mostrata dal client con questo valore. OpenSSH la mostra esattamente in questo formato, con il prefisso `SHA256:`. Per visualizzarla prima di connetterti, esegui `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -`. La scansione ti dice solo quale chiave arriva attraverso la tua rete; l’identità la dimostra il confronto con il valore pubblicato.

Se l’impronta è diversa, non connetterti e non inviare la chiave API. Scrivi a security@dosya.dev indicando l’impronta che hai visto, l’ora e la rete che stavi usando. Se un giorno cambieremo questa chiave, il centro assistenza e il white paper lo annunceranno in anticipo.

Se appare **REMOTE HOST IDENTIFICATION HAS CHANGED!**, fermati e confronta la nuova impronta con il valore pubblicato prima di modificare l’elenco degli host noti. Non impostare `StrictHostKeyChecking=no` come soluzione abituale. La fiducia salvata è indipendente dalla password del client: sostituire la chiave API non risolve una chiave host diversa.

## Passaggi: naviga e verifica un trasferimento

1. Connettiti e usa `pwd` e `ls`. In `/`, SFTP elenca gli spazi disponibili alla chiave e al ruolo. Non espone le raccolte All o viste intelligenti di WebDAV.
2. Usa `cd "My Workspace"`, sostituendo l’esempio con un nome elencato. Funziona anche lo slug dello spazio. Usa di nuovo `ls` per vedere cartelle e file effettivi.
3. Entra in una cartella esistente o creane una di prova con `mkdir "sftp-check"`, se consentito. Non puoi creare spazi dalla radice SFTP.
4. Carica un file locale di prova non vuoto con nome unico usando `put sample.txt sftp-check-20261014.txt`. Attendi il completamento e l’eventuale risposta finale di chiusura. Il gateway conferma al momento della chiusura: il 100% può precedere il completamento nel cloud.
5. Verifica nome e dimensione in **File** di dosya nello stesso spazio e cartella. Scarica con `get sftp-check-20261014.txt ./sftp-check-downloaded.txt` e confronta byte o SHA-256 con l’originale.
6. Riconnettiti e ripeti l’elenco per confermare la posizione salvata. Le modifiche da un altro client possono apparire con ritardo; la cache delle cartelle è di 10 secondi per impostazione predefinita, mentre le assenze sono ricontrollate.

Chi ha sola lettura può verificare un campione remoto noto con `get`. I download ordinari possono leggere a offset; le letture grandi da 64 MiB in su usano intervalli limitati, quindi tempo al primo byte e velocità possono variare. Non è disponibile un comando hash sul server né una shell: calcola gli hash localmente sull’origine e sulla copia scaricata.

## Risultato previsto

Il percorso dello spazio elenca i file previsti e un campione scaricato completo corrisponde all’originale. Un campione caricato diventa un normale file in File di dosya solo dopo la conferma nel cloud; non è un link pubblico.

## Operazioni supportate e limiti

Il gateway gestisce elenco/stat, `get`, `put`, `mkdir`, rinomina/spostamento, `rm` e `rmdir`. Le richieste di attributi `chmod`/`chown` sono accettate senza cambiare i permessi dello spazio dosya. Link simbolici e shell/exec SSH non sono supportati. Un client che cerca una shell deve continuare in modalità solo SFTP.

La configurazione distribuita imposta un limite di caricamento di **352 MiB (369.098.752 byte)**. Una distribuzione può impostarne uno inferiore; l’errore indica il valore attivo in MB. Questo limite è indipendente dallo spazio totale del piano. Regole su dimensioni ed estensioni, spazio residuo e limiti espliciti di credenziale o ruolo possono rifiutare file più piccoli. Account gratuiti e a pagamento possono usare SFTP; i limiti del piano su richieste e simultaneità non si applicano al protocollo, ma restano validi traffico in uscita giornaliero e limiti espliciti. Inizia con un trasferimento e riduci la simultaneità se il servizio segnala limitazioni.

I caricamenti restano temporaneamente nella sessione SFTP fino a CLOSE; quelli vuoti attualmente non creano file. Un caricamento interrotto non è riprendibile in modo persistente. **Non usare Resume, Append, `reput` o `put -a` per il caricamento**: il server attuale non ricarica la parte precedente quando apre una scrittura. Ricomincia dall’offset zero, preferibilmente con un nuovo nome.

Caricare un file completo con un nome esistente passa l’ID esistente al percorso di caricamento con versioni di dosya. Può sostituire i byte correnti e aggiungere una versione; la cronologia è predefinita a 10, salvo configurazione diversa, ed è soggetta a conservazione e rimozione. Conserva originali indipendenti prima di sostituire. `rm` e l’eliminazione di cartelle spostano i contenuti idonei nel cestino e revocano i link. Il cestino conserva sette giorni per proprietari gratuiti o 30 per gli altri; l’eliminazione definitiva è irreversibile. Ripristinare contenuti non riattiva un vecchio URL revocato.

## Diagnostica i rifiuti

| Messaggio o stato | Azione |
| --- | --- |
| Autenticazione con password fallita | Controlla maiuscole nell’email, chiave completa, protocollo SFTP, vincolo allo spazio, scadenza e restrizioni di cartella o IP. Tentativi ripetuti possono bloccare temporaneamente l’IP. |
| **Il tuo ruolo non consente di usare SFTP** | Chiedi accesso allo spazio di lavoro; cambiare client non aggira il controllo del ruolo. |
| **access to that workspace is not permitted for this credential** (stato SFTP 3) | Verifica appartenenza e permesso SFTP del ruolo. |
| **no such file or directory** (stato 2) | Controlla nome e percorso elencati; risorse non visibili possono risultare assenti. |
| **the parent directory does not exist or is not writable by this credential** | Entra in uno spazio o cartella esistente e verifica i permessi di creazione e caricamento. |
| **write past the 352 MB per-file limit** (o altro valore attivo) | Usa il caricamento web o un protocollo adatto per un file oltre il limite; non dividere gli offset per aggirarlo. |
| **close failed: API 403 …** o **close failed: API 429 (rate limited - back off and retry) …** | Esamina il dettaglio di permesso o regola oppure attendi. WRITE riuscito non prova che CLOSE abbia confermato. |
| **access to this workspace was revoked while the upload was in flight** | La conferma finale è rifiutata; contatta il proprietario senza riprendere la scrittura parziale. |

SFTP traduce API 403 in permesso negato, 404 in file inesistente e altri errori nello stato 4; un client può mostrare solo questi nomi generici. I dettagli del server sono limitati a 180 caratteri e oscurano segreti simili a chiavi. Annota operazione, errore e ora senza esporre credenziali.

## Disconnetti e revoca

Usa `bye` o disconnetti il client. Rimuovi separatamente le credenziali salvate e revoca la chiave dedicata in **Profilo → Chiavi API** quando l’accesso deve terminare. Le cache degli accessi SFTP riusciti e dei permessi di ruolo durano ciascuna fino a 60 secondi, ma l’autorizzazione API ha cache separate: 60 secondi non garantiscono la revoca completa. Dopo la propagazione dell’invalidazione, riconnettiti e verifica che l’azione richiesta venga rifiutata. Una connessione già aperta non prova che una chiave revocata possa ancora confermare operazioni. Revocare credenziali non elimina i file esistenti.

## Guide correlate

- [Recuperare un trasferimento SFTP interrotto](/integrations/sftp-resume-transfer)
- [Configurazione e restrizioni delle chiavi API](/developers/api-key)
