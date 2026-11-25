---
{
  "articleId": "hc-sftp-verify-host-key-change",
  "locale": "it",
  "revision": 1,
  "title": "Verificare una modifica della chiave host SFTP",
  "summary": "Verifica una chiave host SFTP cambiata tramite un canale dosya attendibile, sostituisci quella salvata solo se corrisponde esattamente e riconnettiti con fiducia.",
  "category": "integrations",
  "articleSlug": "sftp-verify-host-key-change",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/status/src/probes/sftp.ts e apps/help/src/content/articles/sftp-connect.md. L’impronta di produzione e una rotazione reale non sono state verificate.",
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
  "sourceRevision": 5,
  "sourceHash": "5a36b9186a8c80a0cc4eb602eca9131636303a4e93388df054ade725335abafb"
}
---
**REMOTE HOST IDENTIFICATION HAS CHANGED!** indica che la chiave presentata dal server è diversa da quella salvata dal client per host e porta. Può seguire una rotazione legittima, un alias non aggiornato o una connessione al server sbagliato; può anche indicare un’intercettazione. Non eliminare il record salvato finché un confronto attendibile non spiega il cambiamento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" alt="Procedura in quattro passaggi: annullare la sessione con chiave cambiata, richiedere separatamente l’impronta di produzione, confrontare ogni carattere e sostituire solo il record verificato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procedura in quattro passaggi: annullare la sessione con chiave cambiata, richiedere separatamente l’impronta di produzione, confrontare ogni carattere e sostituire solo il record verificato. <a class="workflow-map-full" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

La destinazione documentata di dosya è `sftp.dosya.dev` sulla porta `2222`. I record degli host noti per porte non standard sono spesso identificati da nome host e porta, quindi verifica quale voce viene contestata dal client. Il repository contiene la configurazione di avvio del server ma nessuna impronta di produzione certificata.

## Passaggi

1. Annulla la connessione prima di inviare la password della chiave API associata all’email dell’account. Salva testo dell’avviso, algoritmo e impronta presentati, nome host, porta, versione del client e ora.
2. Controlla nel sito salvato eventuali alias, indirizzi IP diretti, proxy o porta 22. Correggere un endpoint errato è più sicuro che modificare la fiducia per l’host sbagliato.
3. Richiedi l’impronta di produzione attuale all’assistenza dosya o all’amministratore tramite un canale separato da questa connessione SFTP. Chiedi se è avvenuta una rotazione pianificata e quale tipo di chiave dovrebbe essere presentato.
4. Confronta l’impronta attendibile carattere per carattere con il nuovo valore. Un algoritmo diverso o un solo carattere cambiato significa verifica fallita: mantieni il vecchio record di fiducia e la connessione chiusa.
5. Solo dopo una corrispondenza esatta, rimuovi o sostituisci la singola voce salvata per `sftp.dosya.dev:2222` con il gestore delle chiavi host del client. Non cancellare l’intero archivio degli host noti né attivare la fiducia automatica.
6. Riconnettiti, verifica che la richiesta mostri la chiave confermata, autenticati con la chiave API dedicata ed esegui un elenco di sola lettura dello spazio di lavoro. Segnala subito un eventuale secondo cambiamento.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Panoramica SFTP di dosya con l’endpoint documentato sulla porta 2222 da controllare prima di modificare un record della chiave host salvato." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Panoramica SFTP di dosya con l’endpoint documentato sulla porta 2222 da controllare prima di modificare un record della chiave host salvato. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Cambiare il record della chiave host SSH non influisce su validità e permessi della chiave API, vincolo allo spazio di lavoro o permessi del ruolo. Viceversa, revocare una chiave API non aggiorna il record di fiducia SSH. Sono controlli di identità indipendenti.

Non inviare all’assistenza il segreto `dos_…`, la configurazione completa del client o l’archivio privato degli host noti. Le vecchie e nuove impronte pubbliche, l’algoritmo, l’endpoint, data e ora e il nome del client bastano per decidere la verifica.

## Risultato previsto

La voce di fiducia salvata cambia solo dopo che la nuova impronta corrisponde a un valore dosya confermato separatamente. La connessione successiva raggiunge `sftp.dosya.dev:2222`, presenta la chiave verificata e completa un elenco innocuo dello spazio di lavoro.

## Guide correlate

- [Connettere un client SFTP](/integrations/sftp-connect)
- [Risolvere problemi SFTP](/troubleshooting/sftp)
