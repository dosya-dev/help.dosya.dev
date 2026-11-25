---
{
  "articleId": "hc-rclone-schedule-copy-job",
  "locale": "it",
  "revision": 1,
  "title": "Pianificare una copia con rclone",
  "summary": "Pianifica una copia rclone verificata con percorsi assoluti, configurazione protetta, registri duraturi e acquisizione esplicita dello stato di uscita; verifica la prima esecuzione automatica.",
  "category": "integrations",
  "articleSlug": "rclone-schedule-copy-job",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-copy-vs-sync.md, apps/web/src/pages/integrations/webdav.tsx e apps/api/src/lib/webdav/auth.ts. Il comportamento in produzione per “Schedule an rclone copy job” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone pianificare copia",
    "dettagli automazione rclone",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9bd706ffd82233559a7a83025a12972acf31a1a8ab71dc6b5aabc5c5c31ae3f3"
}
---
Pianifica solo un comando `rclone copy` già verificato. `copy` aggiunge senza rimuovere i percorsi presenti solo nella destinazione, ma può comunque sostituire un file dosya con lo stesso nome creando una nuova versione: isola la destinazione e conserva i registri.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: verifica una copia manuale, usa percorsi assoluti protetti, crea una pianificazione senza sovrapposizioni e controlla la prima esecuzione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: verifica una copia manuale, usa percorsi assoluti protetti, crea una pianificazione senza sovrapposizioni e controlla la prima esecuzione. <a class="workflow-map-full" href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Esegui manualmente il comando esatto con `--dry-run`, poi senza su un file innocuo. Verifica la destinazione prima di usare un pianificatore.
2. Trova i percorsi assoluti dell’eseguibile rclone, dell’origine, del file di configurazione e della cartella dei registri. Il pianificatore può avere PATH, home e cartella di lavoro diversi dal terminale.
3. Inserisci il comando verificato in uno script protetto con percorsi assoluti per rclone, origine, destinazione remota, configurazione e file di registro.
4. Evita sovrapposizioni con l’esecuzione precedente tramite il blocco o la funzione a istanza singola della piattaforma. Conserva la chiave API nella configurazione con accesso limitato, non nel crontab o nella cronologia dei comandi.
5. Aggiungi la voce cron POSIX o l’azione dell’Utilità di pianificazione Windows sotto l’account di servizio desiderato, con il percorso assoluto dello script e una cartella di lavoro scelta intenzionalmente.
6. Avvia subito la pianificazione una volta. Acquisisci lo stato di uscita, leggi il nuovo registro, elenca la destinazione dosya e confronta un campione scaricato prima di attendere l’intervallo normale.

Uno script POSIX può eseguire `/usr/local/bin/rclone copy /srv/export dosya-webdav:All/nightly --config /etc/rclone/dosya.conf --log-file /var/log/rclone/nightly.log --log-level INFO`.

Una chiave limitata a una cartella o spazio di lavoro riduce l’ambito di accesso del pianificatore, ma non può superare i permessi del membro. Revocarla interrompe le esecuzioni future senza eliminare i file già copiati. Sostituire un file omonimo aggiunge una versione alla cronologia e usa spazio.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Riferimento per pianificare una copia rclone: panoramica rclone di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per pianificare una copia rclone: panoramica rclone di dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

La prima esecuzione automatica usa configurazione e percorsi desiderati, produce un registro duraturo e una destinazione verificata e registra un errore se il trasferimento o il comando di verifica non riesce.

`Unknown remote`, `config file not found` e gli errori dell’origine locale indicano spesso un ambiente diverso per l’account di servizio. Correggi quell’ambiente invece di copiare il segreto in una posizione leggibile da tutti.

## Guide correlate

- [Usare rclone con dosya](/integrations/rclone)
- [Simulare una sincronizzazione rclone](/integrations/rclone-sync-dry-run)
