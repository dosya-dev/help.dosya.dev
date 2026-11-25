---
{
  "articleId": "hc-rclone-limit-transfer-concurrency",
  "locale": "it",
  "revision": 1,
  "title": "Limitare i trasferimenti simultanei di rclone",
  "summary": "Riduci i file e i flussi di download paralleli di rclone, esegui una copia WebDAV controllata e usa i dati Retry-After per scegliere un livello stabile di simultaneità.",
  "category": "integrations",
  "articleSlug": "rclone-limit-transfer-concurrency",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-download.md, apps/api/src/pages/webdav/[...path].usage-placement.unit.test.ts e apps/api/src/lib/webdav/methods/get.ts. Nessun test di carico ha raggiunto la produzione.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone limitare trasferimenti simultanei",
    "dettagli automazione rclone",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ba34c926bdcf33183eb78cce71acb8ee83328a6ada195b44e7efb8131ca8a6d4"
}
---
Di norma rclone trasferisce quattro file in parallelo. I file grandi scaricati da remoto possono inoltre aprire quattro flussi di intervalli oltre la soglia di 256 MiB, quindi `--transfers 1` da solo non garantisce un solo download dosya attivo.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: verifica la direzione con una simulazione, limita trasferimenti e controlli, disabilita i flussi multithread e conserva Retry-After." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: verifica la direzione con una simulazione, limita trasferimenti e controlli, disabilita i flussi multithread e conserva Retry-After. <a class="workflow-map-full" href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Inizia con una cartella non riservata e annota comando attuale, versione rclone, direzione ed eventuali limiti di trasferimento della chiave API o del ruolo.
2. Simula gli stessi percorsi con `--dry-run`; cambiare la simultaneità non corregge origine e destinazione invertite.
3. Per caricamenti o copie ordinarie, inizia con `--transfers 1 --checkers 2`. Aumenta un solo valore alla volta e solo dopo un’esecuzione misurata senza errori.
4. Per i download da dosya al dispositivo locale, aggiungi `--multi-thread-streams 0` quando un file deve usare un solo flusso di intervalli: `rclone copy dosya-webdav:All/sample ./sample-download --transfers 1 --multi-thread-streams 0 --progress`.
5. Controlla eventuali HTTP `429` e conserva il valore `Retry-After`. Ridurre la simultaneità non aggira i limiti di traffico in uscita giornaliero, spazio, frequenza delle richieste o dimensione dei singoli file.
6. Registra tempo trascorso, errori finali e stato di uscita. Mantieni le impostazioni più basse che rispettano la scadenza dell’operazione senza ripetute limitazioni.

Ogni GET WebDAV in streaming, incluse le richieste di intervallo, occupa un proprio posto di utilizzo. Il traffico del protocollo evita i limiti di chiamate e simultaneità imposti dal piano, mentre restano applicabili i limiti espliciti della chiave e del ruolo. I caricamenti restano soggetti alle regole su spazio e file.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Riferimento per limitare i trasferimenti simultanei rclone: panoramica rclone di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per limitare i trasferimenti simultanei rclone: panoramica rclone di dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Il trasferimento controllato termina senza `429`, interruzioni per tempo scaduto o rifiuti di posti non spiegati; le opzioni registrate limitano sia i file paralleli sia, per i download, i flussi all’interno di un file grande.

Se il server indica un tempo di attesa, rispettalo invece di avviare esecuzioni sovrapposte. Una prova riuscita con bassa simultaneità seguita da errori a un valore più alto indica di tornare all’ultima impostazione stabile, senza aggiungere tentativi illimitati.

## Guide correlate

- [Usare rclone con dosya](/integrations/rclone)
- [Simulare una sincronizzazione rclone](/integrations/rclone-sync-dry-run)
