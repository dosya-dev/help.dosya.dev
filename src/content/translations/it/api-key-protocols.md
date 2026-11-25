---
{
  "articleId": "hc-api-key-protocols",
  "locale": "it",
  "revision": 1,
  "title": "Limitare una chiave API ai protocolli scelti",
  "summary": "Limita una chiave API alle interfacce REST, WebDAV, SFTP o S3 scelte, prova un accesso consentito e uno negato ed evita combinazioni che il server non può applicare.",
  "category": "developers",
  "articleSlug": "api-key-protocols",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/web/src/lib/api-keys.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/access/gate.ts, apps/api/src/lib/access/credential.ts, apps/api/src/middleware.ts, apps/ftp-server/src/access.ts e apps/ftp-server/src/sftp.ts. Stato produzione: la matrice di compatibilità dei protocolli attende conferma sul servizio attivo.",
  "related": [
    "hc-api-key",
    "hc-webdav-connect",
    "hc-rclone-copy"
  ],
  "keywords": [
    "chiave limitata ai protocolli",
    "chiave WebDAV",
    "chiave S3",
    "chiave SFTP",
    "chiave REST API",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "a528b89d1ae7935e55e12000baaa152927711e80fad42efaf82102aff5273a89"
}
---
I controlli sui protocolli stabiliscono quali accessi di rete accettano un segreto. Operano con permessi, ambito di accesso dello spazio di lavoro, controlli del ruolo, condizioni di origine e limiti di utilizzo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" alt="Quattro pannelli mostrano la scelta dei protocolli necessari, la preparazione di credenziali S3 separate e l’accesso del ruolo, una prova di accesso consentito e la verifica del rifiuto JSON, DAV, S3 o del client per un protocollo non scelto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano la scelta dei protocolli necessari, la preparazione di credenziali S3 separate e l’accesso del ruolo, una prova di accesso consentito e la verifica del rifiuto JSON, DAV, S3 o del client per un protocollo non scelto. <a class="workflow-map-full" href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Interfacce disponibili

In **Restrizioni e scadenza** → **Quale ambito di accesso ha?**, scegli **Tutti i protocolli** o **Solo quelli che scelgo**. Le interfacce selezionabili sono **WebDAV**, **SFTP**, **Gateway S3** e **API REST**.

Se scegli singoli protocolli, selezionane almeno uno. Il modulo di creazione non invia restrizioni se non ne selezioni nessuno; il server salva la chiave con accesso senza restrizioni a tutte le interfacce.

## Passaggi

1. Verifica quale interfaccia usa il client, senza dedurla dal nome del prodotto.
2. Apri **Crea una chiave API**, scegli il permesso operativo minimo ed espandi **Restrizioni e scadenza**.
3. Scegli **Solo quelli che scelgo** e seleziona ogni interfaccia necessaria, lasciando deselezionate le altre.
4. Controlla l’ambito dello spazio di lavoro e non combinare un ancoraggio a cartella con REST o SFTP; una credenziale ancorata è utilizzabile solo tramite WebDAV e S3, anche se hai selezionato altre caselle.
5. Genera e conserva la chiave. Per S3, scegli separatamente **Attiva** in **Credenziali S3** e copia l’ID della chiave di accesso e il segreto, mostrati una sola volta, insieme al punto di accesso e alla regione.
6. Esegui una richiesta innocua tramite un’interfaccia selezionata, poi provane una non selezionata e verifica che venga rifiutata come previsto dal protocollo.

## Regole di compatibilità

Scegliere un’interfaccia non concede permessi di lettura o scrittura. Una chiave **Read only** non può modificare dati tramite un protocollo attivato e **Solo caricamento** non permette di elencare i dati. Il ruolo attuale richiede anche `access_webdav`, `access_sftp` o `access_s3` per i rispettivi gateway; le richieste REST applicano i propri permessi di ruolo.

Gli ancoraggi a cartella si applicano solo a WebDAV e S3; aggiungere REST o SFTP non rende utilizzabile quella combinazione. S3 non usa il valore `dos_…` mostrato per l’autenticazione: richiede l’ID della chiave di accesso e la chiave di accesso segreta, attivati separatamente. Una chiave con **Intervalli IP consentiti** non può usare SFTP perché il server SFTP si connette per conto dell’utente. Il messaggio di rifiuto spiega che l’indirizzo di origine non può essere verificato e invita a usare un altro protocollo o a rimuovere il limite IP.

Il contenuto delle risposte di rifiuto dipende dall’interfaccia. REST restituisce JSON come `This API key is not permitted to use the api surface`; WebDAV restituisce un errore XML DAV con il messaggio di testo; S3 restituisce XML `AccessDenied`; SFTP mostra nel client un errore di autenticazione o di operazione invece di JSON REST.

Per cambiare l’accesso ai protocolli serve una nuova chiave, perché le credenziali salvate non possono essere modificate. Verifica il nuovo accesso prima di revocare definitivamente la vecchia chiave.

## Risultato previsto

L’autenticazione riesce tramite ogni interfaccia scelta necessaria al client; un accesso escluso restituisce un errore 403 specifico del protocollo o un errore del client. La scelta dei protocolli non amplia i permessi operativi della credenziale.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Pannello delle restrizioni della chiave API dosya con protocolli selezionabili e controlli sulla posizione." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Una chiave limitata alle interfacce scelte riduce l'impatto di un riutilizzo accidentale. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Guide correlate

- [Creare e gestire una chiave API](/developers/api-key)
- [Connettersi con WebDAV](/integrations/webdav)
- [Usare rclone](/integrations/rclone)
