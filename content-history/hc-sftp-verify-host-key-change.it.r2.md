---
{
  "articleId": "hc-sftp-verify-host-key-change",
  "locale": "it",
  "revision": 2,
  "title": "Verificare una modifica della chiave host SFTP",
  "summary": "Confronta una chiave host SFTP cambiata con l’impronta che pubblichiamo, sostituisci quella salvata solo se corrisponde esattamente e riconnettiti con fiducia.",
  "category": "integrations",
  "articleSlug": "sftp-verify-host-key-change",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/status/src/probes/sftp.ts e apps/help/src/content/articles/sftp-connect.md. Una rotazione reale non è stata provata. L’impronta della chiave host di produzione (sftp.dosya.dev porta 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) è stata verificata il 2026-12-11 con ssh-keyscan sul gateway di produzione e corrisponde al file della chiave sul gateway.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "verificare cambio chiave host sftp",
    "dettagli affidabilità connessione SFTP",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "980b0e32f2559aa853cd44dca9a9b60645a7247577a174ac5836c25129525b6f"
}
---
**REMOTE HOST IDENTIFICATION HAS CHANGED!** indica che la chiave presentata dal server è diversa da quella salvata dal client per host e porta. Può seguire una rotazione legittima, un alias non aggiornato o una connessione al server sbagliato; può anche indicare un’intercettazione. Non eliminare la voce salvata finché la nuova impronta non corrisponde al valore che pubblichiamo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" alt="Procedura in quattro passaggi: interrompere la connessione con la chiave cambiata, controllare l’endpoint, confrontare ogni carattere con l’impronta pubblicata e sostituire la voce salvata solo dopo la verifica." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procedura in quattro passaggi: interrompere la connessione con la chiave cambiata, controllare l’endpoint, confrontare ogni carattere con l’impronta pubblicata e sostituire la voce salvata solo dopo la verifica. <a class="workflow-map-full" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

La destinazione documentata di dosya è `sftp.dosya.dev` sulla porta `2222`, con una chiave host ED25519 la cui impronta è `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Pubblichiamo questo valore nel centro assistenza e nel nostro white paper sulla sicurezza e, se un giorno cambieremo la chiave, entrambi lo annunceranno in anticipo. I record degli host noti per porte non standard sono spesso identificati da nome host e porta, quindi verifica quale voce viene contestata dal client.

## Passaggi

1. Annulla la connessione prima di inviare la password della chiave API associata all’email dell’account. Salva testo dell’avviso, algoritmo e impronta presentati, nome host, porta, versione del client e ora.
2. Controlla nel sito salvato eventuali alias, indirizzi IP diretti, proxy o porta 22. Correggere un endpoint errato è più sicuro che modificare la fiducia per l’host sbagliato.
3. Confronta la nuova impronta carattere per carattere con il valore pubblicato: ED25519, `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Per vedere quale chiave arriva attraverso la tua rete, esegui `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -`. La scansione da sola non prova nulla: la prova è il confronto.
4. Se anche un solo carattere o il tipo di chiave non corrisponde al valore pubblicato, la verifica non è superata. Lascia com’è la vecchia voce salvata, tieni chiusa la connessione, non inviare la chiave API e scrivi a security@dosya.dev indicando l’impronta che hai visto, l’ora e la rete che stavi usando.
5. Solo quando il nuovo valore corrisponde all’impronta pubblicata, rimuovi o sostituisci la singola voce salvata per `sftp.dosya.dev:2222` con il gestore delle chiavi host del client. Non cancellare l’intero archivio degli host noti né attivare la fiducia automatica.
6. Riconnettiti, verifica che la richiesta mostri la chiave confermata, autenticati con la chiave API dedicata ed esegui un elenco di sola lettura dello spazio di lavoro. Segnala subito un eventuale secondo cambiamento.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Panoramica SFTP di dosya con l’endpoint documentato sulla porta 2222 da controllare prima di modificare un record della chiave host salvato." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Panoramica SFTP di dosya con l’endpoint documentato sulla porta 2222 da controllare prima di modificare un record della chiave host salvato. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Cambiare il record della chiave host SSH non influisce su validità e permessi della chiave API, vincolo allo spazio di lavoro o permessi del ruolo. Viceversa, revocare una chiave API non aggiorna il record di fiducia SSH. Sono controlli di identità indipendenti.

Non inviarci il segreto `dos_…`, la configurazione completa del client o l’archivio privato degli host noti. Per indagare su una mancata corrispondenza ci bastano le impronte pubbliche vecchia e nuova, l’algoritmo, l’endpoint, data e ora, la rete e il nome del client.

## Risultato previsto

La voce salvata per l’host cambia solo quando la nuova impronta corrisponde al valore pubblicato in questo centro assistenza. La connessione successiva raggiunge `sftp.dosya.dev:2222`, presenta la chiave verificata e completa un elenco innocuo dello spazio di lavoro.

## Guide correlate

- [Connettere un client SFTP](/integrations/sftp-connect)
- [Risolvere problemi SFTP](/troubleshooting/sftp)
