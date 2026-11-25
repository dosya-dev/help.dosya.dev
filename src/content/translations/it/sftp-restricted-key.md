---
{
  "articleId": "hc-sftp-restricted-key",
  "locale": "it",
  "revision": 1,
  "title": "Connettersi con SFTP usando una chiave limitata",
  "summary": "Crea una chiave API dosya riservata a SFTP, connettiti sulla porta 2222 con l’email dell’account e scopri quali restrizioni bloccano l’autenticazione SFTP.",
  "category": "integrations",
  "articleSlug": "sftp-restricted-key",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/access/anchor.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts e apps/ftp-server/src/sftp.ts. Nessun accesso SFTP di produzione è stato tentato. Correzione circoscritta verificata sul codice il 2026-10-23 rispetto a apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts e apps/api/src/lib/kv-cache.ts. Distinti i TTL della cache SFTP dalla propagazione separata della cache di autorizzazione API; precisate, dove applicabile, la latenza configurabile degli elenchi e la sostituzione delle versioni. La data di revisione dell’intero articolo e le immagini mantengono l’ambito originale. Nessuna azione di produzione è stata eseguita.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "chiave sftp limitata",
    "chiave API solo SFTP",
    "sftp.dosya.dev porta 2222",
    "trasferimento sicuro archiviazione cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "1e52d2795ef343b02f7359d5ea8d8008d71912d99f472d64415ed573749e2db3"
}
---
SFTP di dosya usa l’autenticazione con password tramite una chiave API. Non usa una chiave privata SSH: l’email dell’account dosya è il nome utente e la chiave API `dos_…` completa va inserita alla richiesta della password.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" alt="Procedura con credenziale solo SFTP: restrizione del protocollo, eventuale vincolo allo spazio di lavoro, accesso con email, porta 2222 ed elenco degli spazi consentiti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Limita la credenziale a SFTP, lascia disattivate le restrizioni incompatibili di cartella e IP, poi verifica che lo spazio di lavoro desiderato sia elencabile. <a class="workflow-map-full" href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Creare un insieme di restrizioni compatibile

In **Profilo → Chiavi API**, crea una credenziale dedicata e apri **Restrizioni e scadenza**:

1. In **Quale ambito di accesso ha? → Protocolli**, scegli **Solo quelli che scelgo**, poi seleziona solo **SFTP**. Il modulo spiega che ogni protocollo non selezionato rifiuta la chiave.
2. Usa **Spazio di lavoro** per vincolare la credenziale a uno spazio di lavoro quando serve. SFTP supporta questo vincolo e impedisce alla chiave di raggiungere altri spazi di lavoro.
3. Non scegliere un ancoraggio **Cartella**. Le credenziali ancorate a una cartella funzionano solo su WebDAV e gateway S3 e sono volutamente rifiutate da SFTP.
4. Lascia vuoti **Intervalli IP consentiti**. Il modulo avverte esplicitamente **SFTP non funzionerà più con questa chiave** perché il server SFTP si collega all’API per tuo conto e non può presentare l’indirizzo del client.
5. **Orari attivi:** una finestra settimanale facoltativa si applica alla credenziale. Fuori da quella finestra autenticazione o operazioni possono essere rifiutate.
6. Scegli **Solo lettura** per elencare e scaricare. Usa **Accesso completo** solo per un client che deve caricare, creare cartelle, rinominare, spostare o eliminare e ricorda che il ruolo dello spazio di lavoro può comunque negare queste azioni.

Il tuo ruolo in ogni spazio di lavoro visibile deve consentire `access_sftp`. La pagina dell’integrazione mostra **Il tuo ruolo non consente di usare SFTP** quando lo spazio di lavoro attuale lo nega. Un proprietario o amministratore deve modificare il ruolo; un’altra chiave non può superare quel permesso.

## Passaggi

1. Da un terminale avvia la connessione `sftp` documentata:

   ```sh
   sftp -P 2222 your-email@example.com@sftp.dosya.dev
   ```

2. Inserisci la chiave API `dos_…` alla richiesta della password. Non inserirla nella riga di comando: cronologia della shell e output dei processi potrebbero esporla.
3. Al prompt `sftp>`, esegui `ls` per vedere le radici degli spazi di lavoro consentiti dalla credenziale e dalle tue appartenenze.
4. Entra nello spazio di lavoro vincolato o desiderato, elenca un percorso noto e scarica un file di prova innocuo con `get`.
5. Se la chiave ha accesso completo e servono scritture, carica un piccolo file sacrificabile con `put`, verificalo in File di dosya e rimuovi il file di prova tramite un percorso approvato.

Per una scorciatoia OpenSSH salvata, usa:

```text
Host dosya
    HostName sftp.dosya.dev
    Port 2222
    User your-email@example.com
```

Poi esegui `sftp dosya` e fornisci la chiave API in modo interattivo.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Panoramica dell’integrazione SFTP dosya con host sftp.dosya.dev, porta 2222, email come nome utente e chiave API come password." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa esattamente i valori dell’integrazione SFTP: host `sftp.dosya.dev`, porta `2222`, email del proprietario della chiave come nome utente e chiave API completa come password. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risoluzione dei problemi

- Un rifiuto immediato della password può indicare chiave invalida o revocata, nome utente diverso dall’email del proprietario, protocollo SFTP escluso, ancoraggio di cartella, restrizione IP o finestra oraria inattiva.
- Cinque credenziali rifiutate dallo stesso indirizzo entro **1 minuto** attivano un blocco IP temporaneo di **15 minuti**. Correggi la credenziale invece di ripetere tentativi a caso.
- Un accesso riuscito seguito dal rifiuto di un percorso indica che lo spazio di lavoro è fuori dal vincolo della chiave o dalla tua appartenenza limitata, oppure che manca il permesso SFTP del ruolo.
- Una chiave di sola lettura può connettersi e scaricare, ma le scritture falliscono. Concedere **Accesso completo** non aggira i permessi di caricamento o eliminazione dello spazio di lavoro né i blocchi del contenuto.
- dosya espone solo il sottosistema SFTP. I canali shell e di esecuzione remota sono rifiutati, quindi comandi come `ssh host command` non sono test di connessione supportati.
- SFTP conserva nella cache gli accessi riusciti fino a **60 secondi** e l’autorizzazione API ha cache separate. Non è un limite totale della revoca; dopo il completamento dell’invalidazione verifica il rifiuto con una nuova connessione e un’operazione innocua. Anche le operazioni esistenti ricontrollano l’accesso allo spazio di lavoro nei punti sensibili.

Revocare o lasciare scadere questa chiave API interrompe gli accessi futuri, ma non elimina i file già trasferiti. Un’eliminazione eseguita in una sessione consentita con accesso completo modifica davvero il cloud e deve essere recuperata tramite il percorso di conservazione dosya applicabile, se disponibile.

## Risultato previsto

Il client si autentica su `sftp.dosya.dev:2222`, elenca solo gli spazi di lavoro consentiti dal vincolo della chiave e dall’accesso attuale del membro e permette solo le operazioni consentite sia dai permessi della chiave API sia dal ruolo dello spazio di lavoro.

## Guide correlate

- [Connettersi con WebDAV](/integrations/webdav)
- [Limitare l’accesso ai protocolli](/developers/api-key-protocols)
