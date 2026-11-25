---
{
  "articleId": "hc-sftp-host-key-warning",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere un avviso sulla chiave host SFTP",
  "summary": "Fermati alla richiesta della chiave host SFTP, verifica l’impronta del server tramite un canale dosya attendibile e connettiti senza aggirare i controlli di identità SSH.",
  "category": "integrations",
  "articleSlug": "sftp-host-key-warning",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/help/src/content/articles/sftp-connect.md e apps/status/src/probes/sftp.ts. Non erano disponibili localmente un’impronta di produzione certificata o una richiesta live della chiave host.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "avviso chiave host sftp",
    "operazioni client SFTP",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d918ae14151998b6d8bec0d6023d37ed9aa92e85406bcd9dc27685deb539f482"
}
---
Un avviso sulla chiave host SSH riguarda l’identità del server, non la password dosya o la chiave API. Fermati prima dell’autenticazione se la richiesta è inattesa, indica un altro host o porta oppure segnala che una chiave salvata è cambiata. Ruotare la credenziale `dos_…` non risolve una chiave host non corrispondente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" alt="Procedura in quattro passaggi: annullare l’avviso della chiave host, confermare l’endpoint dosya, ottenere separatamente l’impronta attendibile e accettare solo una corrispondenza esatta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procedura in quattro passaggi: annullare l’avviso della chiave host, confermare l’endpoint dosya, ottenere separatamente l’impronta attendibile e accettare solo una corrispondenza esatta. <a class="workflow-map-full" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

La destinazione di produzione nell’app è `sftp.dosya.dev` sulla porta `2222`. Il server carica la propria chiave host all’avvio, ma questo repository non contiene un’impronta di produzione certificata che la guida possa pubblicare in sicurezza. `ssh-keyscan` può raccogliere la chiave presentata sullo stesso percorso di rete; da solo non prova che appartenga a dosya.

## Passaggi

1. Annulla la connessione senza accettare la chiave mostrata né inserire la password della chiave API. Conserva nome host, porta, algoritmo della chiave, impronta, nome del client e ora esatti della richiesta.
2. Verifica che il sito salvato punti a `sftp.dosya.dev:2222`. Un avviso per porta 22, indirizzo IP diretto, nome host di un proxy, FTP o FTPS non riguarda l’endpoint SFTP dosya documentato.
3. Verifica se è la prima connessione, un nuovo dispositivo senza record di fiducia o **REMOTE HOST IDENTIFICATION HAS CHANGED!** per un record esistente. Considera più rischioso il caso di chiave cambiata.
4. Ottieni l’impronta attuale dall’assistenza dosya o da un amministratore tramite un canale attendibile separato. Confronta ogni carattere dell’impronta e il tipo di chiave; non usare la finestra di avviso come fonte della propria conferma.
5. Se i valori corrispondono, accetta la chiave nel client originale e continua con l’autenticazione tramite password. Se differiscono o non è disponibile un valore attendibile, mantieni chiusa la connessione e invia all’assistenza i dettagli non segreti raccolti.
6. Dopo l’accettazione, connettiti con l’email esatta dell’account e la chiave API dedicata, elenca lo spazio di lavoro previsto ed esegui un test di sola lettura. Non attivare mai una soluzione permanente che accetti qualsiasi chiave host o `StrictHostKeyChecking=no`.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Panoramica SFTP di dosya con il comando da terminale sulla porta 2222: nome host e porta devono corrispondere alla richiesta della chiave host." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Panoramica SFTP di dosya con il comando da terminale sulla porta 2222: nome host e porta devono corrispondere alla richiesta della chiave host. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Una richiesta al primo utilizzo può essere normale perché il client non ha un record di fiducia salvato. Un avviso di chiave cambiata può seguire anche una rotazione legittima del server, ma eliminare il vecchio record prima di una verifica indipendente rimuove la protezione offerta dall’avviso. Un’intercettazione di rete e la connessione all’host salvato sbagliato producono lo stesso sintomo, quindi la sola richiesta non permette di distinguerli.

Non incollare chiavi API, file degli host salvati o registri di debug completi in una richiesta pubblica di assistenza. Host, porta, algoritmo, impronta, data e ora e versione del client bastano per verificare l’identità.

## Risultato previsto

Il client salva una chiave host solo dopo che un’impronta fornita indipendentemente corrisponde al valore mostrato, poi si autentica su `sftp.dosya.dev:2222`. Qualsiasi mancata corrispondenza lascia la sessione chiusa e le credenziali non inviate.

## Guide correlate

- [Connettere un client SFTP](/integrations/sftp-connect)
- [Connettersi con SFTP usando una chiave limitata](/integrations/sftp-restricted-key)
