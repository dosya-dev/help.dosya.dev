---
{
  "articleId": "hc-rclone-write-safe-job-logs",
  "locale": "it",
  "revision": 1,
  "title": "Scrivere log sicuri per attività rclone",
  "summary": "Registra tempi, conteggi, stato di uscita ed errori rclone utili, mantenendo chiavi API, segreti di configurazione e percorsi di file riservati fuori dai log condivisi.",
  "category": "integrations",
  "articleSlug": "rclone-write-safe-job-logs",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Revisione locale per “Scrivere log sicuri per attività rclone” rispetto all’implementazione rilasciata il 2026-10-14: `apps/web/src/pages/integrations/rclone.tsx`, `apps/web/src/lib/integrations.ts`, `packages/prod-smoke/src/lanes/rclone.ts`, `packages/prod-smoke/src/rclone-config.ts`. La superficie di produzione resta gestita da `apps/web/src/router.tsx` e dai relativi handler API; non viene descritto comportamento non rilasciato.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "scrivere log sicuri rclone",
    "dettagli automazione rclone",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "7319952e365df4898e0fc3aa27001a2aff9362f82a06f45891e06185ae073eab"
}
---
La pagina rclone rilasciata da dosya configura una connessione nativa `dosya:` con chiave API, ID dello spazio di lavoro e `https://api.dosya.dev`. Un log utile registra cosa è accaduto senza copiare quella credenziale o l’intero file di configurazione in ticket, chat o output CI.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi per log rclone sicuri: verifica limiti della chiave dedicata, cartella dello spazio di lavoro e protocollo. Esegui un controllo lsf innocuo con timeout limitati e registra versione e stato di uscita. Oscura chiavi, URL firmati e percorsi riservati, conservando tempi ed errori. Cerca segreti di autenticazione nel log finale e conserva conteggi e stato utili." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra come scrivere log rclone sicuri: verifica i limiti della chiave dedicata, la cartella dello spazio di lavoro e il protocollo; esegui un controllo lsf innocuo con timeout limitati e registra versione e stato di uscita; oscura chiavi, URL firmati e percorsi riservati conservando tempi ed errori; cerca infine segreti di autenticazione nel log e conserva conteggi e stato utili. <a class="workflow-map-full" href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Usa una chiave API dedicata con permesso, spazio di lavoro, cartella, protocollo, intervallo IP, orari attivi e scadenza adatti a questa automazione. Il modulo web mostra il segreto una sola volta e la configurazione rclone rilasciata lo salva come `api_key`; tratta sia la chiave sia il file di configurazione come segreti.

Lo strumento di verifica rapida in produzione del repository usa limiti verificati: timeout di connessione `15s`, timeout dell’operazione `60s`, una ripetizione di alto livello, due ripetizioni di basso livello e un limite del processo di `120s`. Questi valori rendono finito un errore senza supervisione e lasciano uno stato di uscita da registrare.

## Passaggi

1. Apri **Profilo → Chiavi API**, crea o individua la chiave limitata per questa attività e verifica il suo ambito di accesso a spazio di lavoro e cartella prima di eseguire rclone.
2. Conserva la credenziale nella configurazione rclone protetta restituita da `rclone config file`; non inserire `dos_…`, un segreto S3 o il contenuto della configurazione nella riga di comando o nell’intestazione del log.
3. Esegui un controllo `rclone lsf dosya:` innocuo con la configurazione dell’attività e timeout per interrompere rapidamente gli errori, poi registra ora iniziale UTC, versione rclone, verbo del comando e codice di uscita.
4. Inserisci `--` prima degli operandi file affinché un nome valido come `-x.bin` non venga interpretato come opzione e registra etichette di origine e destinazione depurate anziché percorsi completi riservati.
5. Acquisisci stdout o stderr necessari alla diagnosi, ma sostituisci chiavi API, stringhe bearer, URL firmati, password, token e nomi riservati prima che il log lasci l’archivio ad accesso limitato.
6. Verifica che il registro contenga durata, conteggi trasferiti o controllati, stato di uscita finale e primo errore utile, mentre una ricerca di `dos_`, `secret_access_key` e `Authorization` non restituisce risultati.

<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Riferimento per log rclone sicuri: pagina panoramica rclone di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per log rclone sicuri: pagina panoramica rclone di dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il log indica quando è stata eseguita l’attività rclone, quale modalità sicura ha usato, cosa ha tentato e perché è riuscita o fallita. Contiene tempi e conteggi sufficienti a riprodurre il problema, senza materiale di autenticazione o nomi protetti.

Se rclone non termina, applica limiti di timeout e tentativi prima di raccogliere un’altra esecuzione. Se il log indica che manca la configurazione, usa `rclone config file` e verifica i permessi; la versione Snap con confinamento rigoroso non può necessariamente leggere percorsi nascosti o temporanei.

## Guide correlate

- [Usare rclone con dosya](/integrations/rclone)
- [Eseguire una simulazione rclone sync](/integrations/rclone-sync-dry-run)
