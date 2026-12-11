---
{
  "articleId": "hc-sftp-troubleshoot",
  "locale": "it",
  "revision": 2,
  "title": "Risolvere problemi di connessione o trasferimento SFTP",
  "summary": "Risolvi problemi SFTP di chiave host, password, restrizioni della chiave, ruolo, percorso, chiusura, dimensione, quota, frequenza e interruzioni.",
  "category": "troubleshooting",
  "articleSlug": "sftp",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Sorgenti esaminate il 2026-10-14 rispetto a apps/web/src/pages/integrations/sftp.tsx; apps/web/src/lib/integrations.ts; apps/ftp-server/src/config.ts; apps/ftp-server/src/sftp.ts; apps/ftp-server/src/api.ts; apps/ftp-server/src/access.ts; apps/ftp-server/src/vfs.ts; apps/ftp-server/src/memory-limit.ts; apps/ftp-server/src/sftp.ban.unit.test.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/upload/finalize-session.ts. Nessuna sessione SFTP reale verificata. L’impronta della chiave host di produzione (sftp.dosya.dev porta 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) è stata verificata il 2026-12-11 con ssh-keyscan sul gateway di produzione e corrisponde al file della chiave sul gateway. Correzione mirata controllata il 2026-10-23 rispetto a apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts e apps/api/src/lib/kv-cache.ts. Distinti i tempi di cache SFTP dalla propagazione della cache di autorizzazione API; precisate la latenza configurabile degli elenchi e la sostituzione delle versioni ove applicabile. Data e acquisizioni della revisione completa mantengono l’ambito originale. Nessuna azione in produzione.",
  "related": [
    "hc-sftp-connect",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "autenticazione SFTP dosya non riuscita",
    "permesso SFTP negato",
    "chiusura SFTP non riuscita",
    "chiave host SFTP cambiata"
  ],
  "sourceRevision": 8,
  "sourceHash": "83819bc888d84ecf9b8898534a576f812ea5c53b6d481f345312173912ea663d"
}
---
Individua se il problema si verifica prima dell’autenticazione, durante l’elenco dello spazio di lavoro, il trasferimento dei byte o la chiusura del file sul server. dosya conferma un caricamento SFTP a **CLOSE**: una barra al 100% non prova che il file sia stato accettato nel cloud.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-workflow-map-2026-10-14.webp" alt="Sequenza di recupero SFTP: verifica host SSH e password, elenco dello spazio di lavoro, trasferimento di prova, risposta CLOSE e verifica del file nel cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Un elenco dimostra accesso e disponibilità del percorso. Un file di prova è completo solo dopo il successo di CLOSE e la verifica dei byte scaricati dal cloud. <a class="workflow-map-full" href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

| Impostazione | Valore dosya |
| --- | --- |
| Protocollo | SFTP / SSH File Transfer Protocol |
| Host | `sftp.dosya.dev` |
| Porta | `2222` |
| Nome utente | Email dell’account proprietario della chiave API, rispettando maiuscole e minuscole |
| Autenticazione | Password |
| Password | Chiave API `dos_…` completa |
| Cartella iniziale | `/` |

Il gateway non accetta password dell’account dosya, token OAuth/MCP, chiavi pubbliche SSH, FTP o FTPS. Non offre una shell interattiva. In OpenSSH `-P 2222` maiuscola sceglie la porta; `-p` minuscola ha un altro significato.

Crea una chiave dedicata in **Profilo → Chiavi API**. Deve consentire **SFTP**, essere vincolata a uno spazio accessibile se limitata e usare **Read only** per elenchi e download oppure **Accesso completo** se servono scritture. Una chiave **Solo caricamento** non può effettuare gli elenchi necessari alla maggior parte dei client SFTP. Il gateway rifiuta chiavi vincolate a cartelle e restrizioni sugli IP consentiti; usa invece un vincolo allo spazio di lavoro. Restano valide scadenza, orari attivi e restrizioni esplicite di utilizzo.

## Verifica l’identità dell’host separatamente dalla password

Alla prima connessione confronta nome host, porta, tipo di chiave e impronta con il valore che pubblichiamo: `sftp.dosya.dev` sulla porta `2222`, ED25519, `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Verifica che corrisponda carattere per carattere prima di accettare. Se è diversa, non connetterti e non inviare la chiave API; scrivi a security@dosya.dev indicando l’impronta che hai visto, l’ora e la rete che stavi usando.

Se il client segnala **REMOTE HOST IDENTIFICATION HAS CHANGED!**, fermati. Confronta la nuova impronta con il valore pubblicato prima di modificare `known_hosts`; annunciamo in anticipo ogni cambio di chiave nel centro assistenza e nel white paper sulla sicurezza. Sostituire la chiave API non risolve una chiave host non corrispondente; disattivare la verifica elimina la protezione offerta dall’avviso.

## Risolvi gli errori di autenticazione

Controlla email esatta, chiave completa, scelta del protocollo SFTP, vincolo allo spazio di lavoro e scadenza. Cinque password errate dallo stesso indirizzo di origine nella finestra di controllo possono bloccarlo per 15 minuti. Smetti di tentare, correggi la credenziale e attendi la scadenza del blocco prima di riprovare una volta.

Per impostazione predefinita il server interrompe una connessione non autenticata dopo 30 secondi. Un errore temporaneo di verifica API non conta come password errata: annota l’ora del client e riprova una volta invece di sostituire subito una chiave valida.

Le cache degli accessi SFTP riusciti e dei permessi dei ruoli durano ciascuna fino a 60 secondi. L’autorizzazione API usa cache separate: questo intervallo non garantisce la revoca completa. Dopo una revoca o modifica del ruolo, verifica il rifiuto con una nuova connessione e un’operazione innocua, una volta propagata l’invalidazione. Un canale già aperto non prova che un’operazione successiva possa ancora essere confermata.

## Interpreta messaggi di percorso e permesso

- **Il tuo ruolo non consente di usare SFTP** indica che il ruolo nello spazio di lavoro attivo non dispone di `access_sftp`; chiedi a un proprietario o amministratore di modificarlo.
- **access to that workspace is not permitted for this credential** (stato 3) indica che appartenenza, vincolo allo spazio o ruolo non coprono il percorso.
- **no such file or directory** (stato 2) può indicare un nome digitato male o una risorsa nascosta alla credenziale. Riparti da `/` e usa un nome o slug di spazio restituito lì.
- **the parent directory does not exist or is not writable by this credential** richiede una destinazione esistente e il permesso di creare o caricare.
- **this server supports open for reading or writing, not append or read-write** indica che il client ha scelto una modalità di aggiunta o ripresa non supportata.

La radice elenca gli spazi di lavoro consentiti; non contiene la raccolta WebDAV **All**. Non puoi creare spazi di lavoro tramite SFTP. Le richieste `chmod` e `chown` vengono accettate senza modificare i permessi dosya; i link simbolici non sono supportati.

## Diagnostica il completamento del caricamento

Il limite attualmente distribuito è **352 MiB (369.098.752 byte)** per caricamento SFTP; una distribuzione può annunciare un valore attivo inferiore. Regole sui file dello spazio di lavoro, spazio cloud disponibile e limiti di chiave e ruolo possono rifiutare file più piccoli.

| Risultato | Cosa fare |
| --- | --- |
| **write past the 352 MB per-file limit** (o altro valore mostrato) | Usa un metodo dosya adatto al file completo. Scrivere a un altro offset non aggira il limite. |
| **close failed: API 403 …** | Leggi il motivo di permesso o regola allegato; il successo di WRITE non ha confermato il file nel cloud. |
| **close failed: API 429 (rate limited - back off and retry) …** | Ferma i trasferimenti paralleli, attendi e riprova l’intero file quando si libera la quota o lo slot applicabile. |
| **access to this workspace was revoked while the upload was in flight** | Ripristina appartenenza o ruolo autorizzati oppure scegli un’altra destinazione consentita; non riprendere l’handle parziale. |
| `SSH_FX_FAILURE` generico | Annota operazione e messaggio limitato del server. API 403 corrisponde a permesso negato, 404 a file inesistente e gli altri errori allo stato 4. |

I caricamenti sono mantenuti temporaneamente durante la sessione SFTP e confermati alla chiusura. Un caricamento vuoto attualmente non crea un file. Le scritture interrotte non hanno una ripresa persistente sul server: evita **Riprendi**, **Append**, `reput` o `put -a`. Riparti dall’offset zero, preferibilmente con un nuovo nome di prova, perché riaprire non carica la parte precedente.

Sostituire un percorso esistente può aggiungere una versione del file dosya e cambiarne i byte correnti. `rm` e l’eliminazione di cartelle spostano i contenuti idonei nel cestino e revocano i link associati. La conservazione è di sette giorni per i piani gratuiti e 30 giorni per gli altri; l’eliminazione definitiva è irreversibile.

## Risultato previsto

1. Connettiti ed esegui `pwd` e `ls` in `/`.
2. Inserisci il nome dello spazio di lavoro restituito dal server ed elenca una cartella esistente.
3. Scarica un file noto e innocuo e confrontane i byte localmente.
4. Se consentito, carica un file di prova non vuoto con nome unico e attendi il risultato finale della chiusura.
5. Aggiorna **File** in dosya, confronta nome e dimensione, poi scarica la copia cloud e verifica il suo SHA-256.

Le modifiche alle cartelle tramite un altro protocollo possono apparire solo alla scadenza della cache configurata, che per impostazione predefinita è di 10 secondi. Attendi l’intervallo applicabile e aggiorna l’elenco prima di segnalare una vista non aggiornata.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Finestra dosya delle restrizioni della chiave API per controllare permesso SFTP, spazio vincolato, ambito, scadenza e restrizioni incompatibili di cartella o IP." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Controlla la chiave esatta usata come password SFTP: un segreto valido può comunque essere rifiutato per restrizioni di ambito o accesso. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Per l’assistenza includi client e versione, host e porta, operazione, spazio di lavoro e percorso con nomi privati oscurati, stato e messaggio, dimensione, ora e fuso orario e fase del problema: accesso, WRITE o CLOSE. Non allegare mai la chiave API, il contenuto della richiesta di password o i byte di file privati.

## Guide correlate

- [Connettere SFTP](/integrations/sftp-connect)
- [Revocare una chiave](/developers/revoke-api-key)
