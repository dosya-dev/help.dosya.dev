---
{
  "articleId": "hc-sftp-retry-interrupted-transfer",
  "locale": "it",
  "revision": 1,
  "title": "Riprovare un trasferimento SFTP interrotto",
  "summary": "Recupera un trasferimento SFTP interrotto riprendendo solo un download invariato, riavviando i caricamenti dal byte zero e verificando tutti i byte.",
  "category": "integrations",
  "articleSlug": "sftp-retry-interrupted-transfer",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/streaming-writer.ts, apps/ftp-server/src/sftp.stale-read.unit.test.ts, packages/test-harness/tests/sftp.int.test.ts e apps/help/src/content/articles/sftp-resume-transfer.md. Nessun trasferimento di produzione è stato interrotto. Correzione circoscritta verificata sul codice il 2026-10-23 rispetto a apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts e apps/api/src/lib/kv-cache.ts. Distinti i TTL della cache SFTP dalla propagazione separata della cache di autorizzazione API; precisate, dove applicabile, la latenza configurabile degli elenchi e la sostituzione delle versioni. La data di revisione dell’intero articolo e le immagini mantengono l’ambito originale. Nessuna azione di produzione è stata eseguita.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "riprovare trasferimento sftp interrotto",
    "dettagli affidabilità connessione SFTP",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "9b8945d5dc1d53631311e990ef3fb5d4ddca142854a50b49b1551f83b99a97ec"
}
---
Il recupero di download e caricamenti è diverso nel gateway SFTP attuale. Le letture accettano offset, quindi un client può riprendere un download remoto invariato. Gli handle di scrittura partono vuoti e sono completati solo a CLOSE; il server non ricarica un prefisso esistente, quindi Resume, Append, `reput` e `put -a` per il caricamento possono produrre byte con prefisso mancante e non vanno usati.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" alt="Procedura in quattro passaggi: distinguere il trasferimento interrotto, riprendere solo un download invariato, riavviare un caricamento incompleto e verificare risposta CLOSE e byte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procedura in quattro passaggi: distinguere il trasferimento interrotto, riprendere solo un download invariato, riavviare un caricamento incompleto e verificare risposta CLOSE e byte. <a class="workflow-map-full" href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Un caricamento interrotto che non ha raggiunto un CLOSE riuscito normalmente non lascia un file remoto completato. Se il client ha perso la risposta dopo il completamento, potrebbe già esistere un file completo o una nuova versione; controlla dosya prima di ripetere l’operazione per evitare una sostituzione non necessaria.

## Passaggi

1. Annota se l’operazione fallita era un caricamento o download, i percorsi di origine e destinazione, l’ultimo messaggio del client e le dimensioni visibili su entrambi i lati. Non premere ancora un generico pulsante **Resume**.
2. Per un download, verifica che nome, dimensione in byte e versione remoti non siano cambiati dall’inizio della copia locale parziale. Se un valore è cambiato, elimina o isola il file locale parziale e ricomincia dal byte zero.
3. Riprendi un download invariato con la funzione di lettura a offset del client, poi confronta dimensione finale e checksum locale con una fonte attendibile. dosya serve le letture grandi da una cache a intervalli limitati per file di almeno 64 MiB.
4. Per un caricamento, controlla la cartella di destinazione in **File** di dosya ed elencala di nuovo su SFTP. Conserva una destinazione già completa; altrimenti riavvia l’intero file locale dall’offset zero con un nome temporaneo univoco.
5. Attendi la risposta CLOSE finale del caricamento riavviato, poi confronta nome e dimensione nell’elenco remoto e scaricalo per un controllo del checksum. Solo dopo la verifica sostituisci o rimuovi un’altra copia.
6. Se il nuovo tentativo restituisce API 429, rispetta l’attesa indicata; se CLOSE è ambiguo dopo un errore di rete o 5xx, controlla di nuovo la destinazione prima di un’altra scrittura. Conserva entrambi i file se i contenuti sono diversi.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Panoramica SFTP di dosya con la scheda Transfer che mostra put e get, le due direzioni da distinguere prima del recupero." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Panoramica SFTP di dosya con la scheda Transfer che mostra put e get, le due direzioni da distinguere prima del recupero. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Un caricamento completo su un nome esistente segue il percorso di scrittura con versioni di dosya e può sostituire i byte correnti conservando una versione precedente secondo le regole di conservazione. Riavviare con un nuovo nome evita di cambiare i byte correnti del file esistente prima del completamento della verifica. Il gateway attuale non completa i caricamenti vuoti.

Il limite di caricamento distribuito è 352 MiB e regole dello spazio di lavoro, spazio di archiviazione residuo o limiti di ruolo o credenziale possono rifiutare un file più piccolo. Un errore oltre il limite attivo richiede un altro metodo di caricamento supportato, non tentativi con offset.

## Risultato previsto

Un download invariato riprende fino a ottenere un file locale completo e verificato, oppure un caricamento riparte dal byte zero e crea esattamente una copia remota verificata. Nessun prefisso parziale è considerato un caricamento dosya valido.

## Guide correlate

- [Connettere un client SFTP](/integrations/sftp-connect)
- [Risolvere problemi SFTP](/troubleshooting/sftp)
