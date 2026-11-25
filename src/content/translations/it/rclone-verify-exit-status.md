---
{
  "articleId": "hc-rclone-verify-exit-status",
  "locale": "it",
  "revision": 1,
  "title": "Verificare lo stato di uscita di un’automazione rclone",
  "summary": "Acquisisci subito lo stato del processo rclone, conserva gli errori finali e confronta i byte di destinazione prima che l’automazione registri il trasferimento come riuscito.",
  "category": "integrations",
  "articleSlug": "rclone-verify-exit-status",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-download.md, apps/api/src/lib/webdav/methods/get.ts e apps/api/src/lib/webdav/methods/put.ts. La gestione dell’uscita è stata documentata senza un trasferimento in produzione.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone verificare stato uscita",
    "dettagli automazione rclone",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e762cef8cc557fe63084afede6f878882108761d5fe2c829e4b9833f052818a"
}
---
Acquisisci lo stato di rclone subito dopo il comando, prima che un altro comando della shell lo sovrascriva. L’uscita `0` indica che l’esecuzione non segnala errori residui; può anche significare che non c’era nulla da trasferire e non prova la corrispondenza dei contenuti.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: esegui una copia con registro, acquisisci subito lo stato, confronta separatamente i byte e richiedi che entrambi gli stati siano zero." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: esegui una copia con registro, acquisisci subito lo stato, confronta separatamente i byte e richiedi che entrambi gli stati siano zero. <a class="workflow-map-full" href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Esegui la copia pianificata o manuale con un registro duraturo e statistiche, specificando origine e destinazione.
2. Nelle shell POSIX assegna `status=$?` alla riga successiva; in PowerShell assegna `$status = $LASTEXITCODE` prima di elencare o verificare altro.
3. Conserva il riepilogo finale del trasferimento e tutti gli errori precedenti. Un errore su più file può lasciare salvati correttamente i file precedenti.
4. Se `status` è diverso da zero, segna l’operazione come non riuscita e controlla la destinazione prima di riprovare. Non cancellare il registro né ripetere automaticamente l’intero gruppo.
5. Se lo stato della copia è zero, esegui un confronto separato in sola lettura, ad esempio `rclone check SOURCE DESTINATION --download`; acquisisci lo stato di quel comando separatamente.
6. Segnala il successo solo se entrambi gli stati sono zero e i byte rappresentativi della destinazione corrispondono. Conserva con la ricevuta ora di esecuzione, percorsi, versione rclone e conteggi.

Con dosya WebDAV, un PUT riuscito con lo stesso nome crea una nuova versione del file. Un errore successivo non annulla quella versione. Analogamente, `copy` lascia i file presenti solo nella destinazione; la loro presenza non dimostra che questa esecuzione abbia elaborato l’origine.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Riferimento per verificare lo stato di uscita di un’automazione rclone: panoramica rclone di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per verificare lo stato di uscita di un’automazione rclone: panoramica rclone di dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

L’automazione registra il successo solo dopo che sia il processo di trasferimento sia il confronto indipendente terminano correttamente, con registri che identificano la singola esecuzione. Uno stato diverso da zero conserva le prove e blocca le azioni successive legate al successo.

Una pipeline della shell può nascondere il codice di rclone dietro un altro processo se il suo stato non viene acquisito correttamente. Prova lo script con un’origine volutamente mancante prima di fidarti degli avvisi, poi rimuovi quel percorso di prova.

## Guide correlate

- [Usare rclone con dosya](/integrations/rclone)
- [Simulare una sincronizzazione rclone](/integrations/rclone-sync-dry-run)
