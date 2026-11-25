---
{
  "articleId": "hc-sftp-disconnect-safely",
  "locale": "it",
  "revision": 1,
  "title": "Disconnettere un client SFTP in sicurezza",
  "summary": "Completa ogni trasferimento SFTP in coda, attendi la risposta finale di chiusura, disconnetti la sessione e rimuovi o revoca in sicurezza la chiave API salvata.",
  "category": "integrations",
  "articleSlug": "sftp-disconnect-safely",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/web/src/components/api-keys/api-keys-section.tsx e apps/help/src/content/articles/sftp-connect.md. Nessuna sessione SFTP di produzione è stata disconnessa e nessuna credenziale revocata. Correzione circoscritta verificata sul codice il 2026-10-23 rispetto a apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts e apps/api/src/lib/kv-cache.ts. Distinti i TTL della cache SFTP dalla propagazione separata della cache di autorizzazione API; precisate, dove applicabile, la latenza configurabile degli elenchi e la sostituzione delle versioni. La data di revisione dell’intero articolo e le immagini mantengono l’ambito originale. Nessuna azione di produzione è stata eseguita.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "disconnettere sftp in sicurezza",
    "dettagli affidabilità connessione SFTP",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "e55d92ff90b1fae31d48b3f7164eeacc0d64fcddbbfd2903f061ec5cf13e0c45"
}
---
Un trasferimento non è concluso in sicurezza quando l’indicatore raggiunge per la prima volta il 100%. dosya mantiene i caricamenti SFTP nel buffer finché il client non chiude l’handle del file; solo una risposta CLOSE riuscita conferma il completamento del caricamento nel cloud. Chiudere prima la connessione può lasciare il file remoto assente, mentre un download interrotto può lasciare una copia locale incompleta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" alt="Procedura in quattro passaggi: attendere la chiusura dei trasferimenti in coda, disconnettere gli handle SFTP aperti, rimuovere la credenziale salvata sul dispositivo e revocare la chiave dedicata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procedura in quattro passaggi: attendere la chiusura dei trasferimenti in coda, disconnettere gli handle SFTP aperti, rimuovere la credenziale salvata sul dispositivo e revocare la chiave dedicata. <a class="workflow-map-full" href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Prima di disconnetterti, verifica se la coda contiene caricamenti, download o solo elementi completati. Un caricamento può ancora fallire al CLOSE se l’accesso allo spazio di lavoro è cambiato, lo spazio di archiviazione o un criterio hanno rifiutato il file oppure il servizio ha restituito un errore API. Un download è completo solo quando il client locale ha scritto il numero di byte previsto.

## Passaggi

1. Smetti di aggiungere operazioni alla coda SFTP e attendi che ogni trasferimento necessario non sia più attivo o in ripetizione. Conserva eventuali messaggi di errore che indicano `close`, `read`, `write`, stato 2, 3 o 4.
2. Per un caricamento, aggiorna o elenca di nuovo la destinazione e confronta nome e dimensione remoti con l’origine locale. Per un download, confronta la dimensione locale o calcola un checksum locale rispetto a una copia attendibile.
3. Chiudi gli editor remoti e gli handle dei file aperti prima di terminare la sessione. Nel prompt OpenSSH usa `bye`; in un client grafico scegli il normale comando di disconnessione invece di terminare il processo.
4. Verifica che il client non mostri trasferimenti in coda né sessioni dosya attive. Se si riconnette automaticamente, disattiva la sincronizzazione in background del sito salvato o rimuovilo dall’elenco di avvio del client.
5. Rimuovi la password `dos_…` dall’archivio privato delle credenziali del client se questo computer non deve più connettersi. Eliminare una password salvata non invalida copie della stessa chiave API conservate altrove.
6. Per interrompere l’accesso, apri **Profilo → Chiavi API**, scegli la chiave dedicata e seleziona **Revoca**. La conferma è **Chiave revocata**; SFTP conserva nella cache gli accessi riusciti fino a 60 secondi, mentre l’autorizzazione API ha cache separate. Dopo il completamento dell’invalidazione, riconnettiti e prova un’operazione innocua per verificare il rifiuto; 60 secondi non sono un limite totale della revoca.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Panoramica SFTP di dosya con le fasi Get API Key, Connect sulla porta 2222 e Transfer visibili prima di terminare la sessione del client." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Panoramica SFTP di dosya con le fasi Get API Key, Connect sulla porta 2222 e Transfer visibili prima di terminare la sessione del client. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Revocare la chiave impedisce le operazioni successive ma non elimina i file già trasferiti. Terminare una sessione non annulla neppure una modifica nel cloud che ha già ricevuto una risposta CLOSE riuscita; verifica la destinazione prima di decidere se serve pulizia.

Se la coda è bloccata, conserva il nome dell’operazione e il messaggio limitato del server. dosya associa API 403 a **Permission denied**, API 404 a **No such file** e gli altri errori allo stato 4; il testo simile a una chiave viene oscurato e i messaggi sono limitati a 180 caratteri.

## Risultato previsto

Il client non ha handle dei file attivi né trasferimenti in coda, i byte finali dei file necessari sono stati verificati e la sessione è chiusa. Una credenziale rimossa localmente è assente dal dispositivo, mentre una chiave revocata viene rifiutata a una nuova connessione o operazione autenticata dopo il completamento dell’invalidazione della cache.

## Guide correlate

- [Connettere un client SFTP](/integrations/sftp-connect)
- [Risolvere problemi SFTP](/troubleshooting/sftp)
