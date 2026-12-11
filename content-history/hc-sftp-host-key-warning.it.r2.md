---
{
  "articleId": "hc-sftp-host-key-warning",
  "locale": "it",
  "revision": 2,
  "title": "Risolvere un avviso sulla chiave host SFTP",
  "summary": "Fermati quando il client ti chiede di accettare la chiave host SFTP, confronta l’impronta del server con il valore che pubblichiamo e connettiti senza saltare la verifica dell’identità SSH.",
  "category": "integrations",
  "articleSlug": "sftp-host-key-warning",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/help/src/content/articles/sftp-connect.md e apps/status/src/probes/sftp.ts. Non è stata provata una richiesta live della chiave host in un client. L’impronta della chiave host di produzione (sftp.dosya.dev porta 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) è stata verificata il 2026-12-11 con ssh-keyscan sul gateway di produzione e corrisponde al file della chiave sul gateway.",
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
  "sourceRevision": 6,
  "sourceHash": "3048475d536d0fa83243a0f407c747bfbce6d1bb82e8c196f19d1c40cebe0a5c"
}
---
Un avviso sulla chiave host SSH riguarda l’identità del server, non la password dosya o la chiave API. Fermati prima dell’autenticazione se la richiesta è inattesa, indica un altro host o porta oppure segnala che una chiave salvata è cambiata. Ruotare la credenziale `dos_…` non risolve una chiave host non corrispondente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" alt="Procedura in quattro passaggi: interrompere la connessione quando compare l’avviso sulla chiave host, verificare l’endpoint di dosya, confrontare l’impronta con il valore pubblicato e accettare la chiave solo se corrisponde esattamente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procedura in quattro passaggi: interrompere la connessione quando compare l’avviso sulla chiave host, verificare l’endpoint di dosya, confrontare l’impronta con il valore pubblicato e accettare la chiave solo se corrisponde esattamente. <a class="workflow-map-full" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

La destinazione di produzione nell’app è `sftp.dosya.dev` sulla porta `2222`. La chiave host è di tipo ED25519, con impronta `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Pubblichiamo questo valore qui nel centro assistenza, tramite HTTPS, e nel nostro white paper sulla sicurezza: canali indipendenti dalla connessione SSH. Il comando `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -` mostra la chiave che ti arriva attraverso la tua rete, ma da solo non dimostra che sia di dosya: lo dimostra il confronto con il valore pubblicato.

## Passaggi

1. Annulla la connessione senza accettare la chiave mostrata né inserire la password della chiave API. Conserva nome host, porta, algoritmo della chiave, impronta, nome del client e ora esatti della richiesta.
2. Verifica che il sito salvato punti a `sftp.dosya.dev:2222`. Un avviso per porta 22, indirizzo IP diretto, nome host di un proxy, FTP o FTPS non riguarda l’endpoint SFTP dosya documentato.
3. Verifica se è la prima connessione, un nuovo dispositivo senza record di fiducia o **REMOTE HOST IDENTIFICATION HAS CHANGED!** per un record esistente. Considera più rischioso il caso di chiave cambiata.
4. Confronta il tipo di chiave e ogni carattere dell’impronta mostrata con il valore pubblicato qui sopra. OpenSSH la presenta proprio in questo formato, con il prefisso `SHA256:`. Non usare la finestra di avviso come fonte della propria conferma.
5. Se i valori corrispondono, accetta la chiave nel client originale e continua con l’autenticazione tramite password. Se differiscono, mantieni chiusa la connessione, non inviare la chiave API e scrivi a security@dosya.dev indicando l’impronta che hai visto, l’ora e la rete che stavi usando. Se un giorno cambieremo la chiave, il centro assistenza e il white paper lo annunceranno in anticipo.
6. Dopo l’accettazione, connettiti con l’email esatta dell’account e la chiave API dedicata, elenca lo spazio di lavoro previsto ed esegui un test di sola lettura. Non attivare mai una soluzione permanente che accetti qualsiasi chiave host o `StrictHostKeyChecking=no`.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Panoramica SFTP di dosya con il comando da terminale sulla porta 2222: nome host e porta devono corrispondere alla richiesta della chiave host." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Panoramica SFTP di dosya con il comando da terminale sulla porta 2222: nome host e porta devono corrispondere alla richiesta della chiave host. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Una richiesta al primo utilizzo può essere normale perché il client non ha un record di fiducia salvato. Un avviso di chiave cambiata può seguire anche una rotazione legittima del server, ma eliminare il vecchio record prima di una verifica indipendente rimuove la protezione offerta dall’avviso. Un’intercettazione di rete e la connessione all’host salvato sbagliato producono lo stesso sintomo, quindi la sola richiesta non permette di distinguerli.

Non incollare chiavi API, file degli host salvati o registri di debug completi in una segnalazione. Host, porta, algoritmo, impronta, data e ora, rete e versione del client bastano per verificare l’identità.

## Risultato previsto

Il client salva la chiave host solo se l’impronta mostrata corrisponde al valore pubblicato in questo centro assistenza, poi esegue l’autenticazione su `sftp.dosya.dev:2222`. Qualsiasi mancata corrispondenza lascia la sessione chiusa e le credenziali non inviate.

## Guide correlate

- [Connettere un client SFTP](/integrations/sftp-connect)
- [Connettersi con SFTP usando una chiave limitata](/integrations/sftp-restricted-key)
