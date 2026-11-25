---
{
  "articleId": "hc-large-folder-download",
  "locale": "it",
  "revision": 1,
  "title": "Suddividi il download di una cartella cloud di grandi dimensioni",
  "summary": "Verifica i limiti di 10.000 file e 5 GiB per archivio per una cartella dosya di grandi dimensioni, suddividila in sicurezza e risolvi i problemi se si avviano solo alcuni download ZIP.",
  "category": "uploading",
  "articleSlug": "large-folder-download",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificati lo streaming, i limiti per archivio, i tempi di avvio delle diverse parti e i messaggi di errore esatti in apps/web/src/lib/archive-download.ts, apps/api/src/pages/api/files/download-archive.ts e apps/api/src/lib/archive-stream.ts. Solo dati dal repository locale; nessuna richiesta in produzione.",
  "related": [
    "hc-download-folder-archive",
    "hc-slow-transfer"
  ],
  "keywords": [
    "download cartella di grandi dimensioni",
    "download ZIP suddiviso",
    "limite archivio 5 GiB",
    "esportazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "fcf238ac655988e0f588c7d77912518dc3d0d1cfcefa99b74ccaa53a657fa5b3"
}
---
dosya trasferisce gli ZIP delle cartelle direttamente al browser in streaming, quindi i dati dell'archivio non si accumulano nella pagina File prima del salvataggio. Per le cartelle di grandi dimensioni valgono comunque due limiti per archivio: **10.000 file inclusi** e **5 GiB** di dati originali.

Il limite di cinque gibibyte viene verificato prima dello streaming. Il browser può richiedere più spazio sul disco perché servono sia lo ZIP sia l'eventuale copia estratta. Controlla lo spazio disponibile sul dispositivo prima di un'esportazione di grandi dimensioni.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" alt="Cartella dosya di grandi dimensioni suddivisa in gruppi più piccoli di sottocartelle, ognuno con meno di 10.000 file e 5 GiB." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa le sottocartelle come gruppi stabili quando la cartella principale non entra in un solo archivio. <a class="workflow-map-full" href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **File**, trova la cartella principale e controlla **Info** se ti servono dimensioni o numero di elementi visualizzati.
2. Dal menu della cartella, scegli **Scarica**.
3. Controlla l'elenco dei download del browser. L'archivio viene trasferito in streaming come `dosya-download.zip`; per verificare che sia completo, controlla l'avanzamento nel browser.
4. Una volta completato il download dello ZIP, aprilo e verifica la struttura delle cartelle prima di crearne un'altra copia.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Selezione in File di dosya pronta per scaricare sottocartelle di grandi dimensioni come archivi ZIP separati." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Scegli le sottocartelle separatamente: ogni ZIP avrà i propri limiti di dimensione e numero di elementi. <a href="/screenshots/download-multi-select-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Suddividi una cartella che supera i limiti

Se la scheda temporanea della risposta mostra **“Archive too large (max 5 GiB)”**, torna alla cartella principale e scarica separatamente le sottocartelle. Se compare **“Too many files to archive at once (max 10000)”**, suddividi il download per sottocartella finché ogni gruppo contiene al massimo 10.000 file scaricabili.

Se una cartella contiene molti file singoli, selezionali in gruppi gestibili e usa **Scarica ZIP**. Il browser inserisce al massimo **300 ID selezionati** in ogni richiesta. Può avviare fino a **20 ZIP** con una selezione multipla; se servono più parti, la richiesta viene rifiutata prima dell'avvio di qualsiasi download.

Annota i nomi delle sottocartelle o gli intervalli selezionati. Il server assegna a tutti gli archivi il nome `dosya-download.zip`, quindi rinomina le copie locali in base al gruppo originale solo dopo che il browser indica il completamento di ogni download.

## Avanzamento dei download in più parti

Per una selezione multipla che richiede più ZIP, dosya avvia i download a intervalli e indica subito il numero previsto: **“Too many items for one file - arriving as N ZIPs.”** La notifica di successo indica che le richieste sono state avviate, non che i contenuti degli ZIP siano stati salvati completamente.

Se una parte restituisce una pagina di errore invece di un allegato, **Problema con il download** indica alla fine quanti download previsti sono iniziati e quanti non è stato possibile preparare. Non specifica gli ID interessati. Riprendi la lista originale in gruppi più piccoli, poi confronta i percorsi negli ZIP completati per distinguere le eventuali copie locali duplicate.

## Risolvi altri problemi

- **No items found**: aggiorna la cartella. Questa risposta generica può indicare contenuti rimossi, inaccessibili, nascosti o bloccati.
- **Messaggio di cartella vuota**: non ci sono dati di file nella cartella richiesta o nelle sue sottocartelle; scarica un'altra sottocartella invece di riprovare la stessa.

## Risultato previsto

Ogni gruppo della lista ha uno ZIP completo al di sotto di entrambi i limiti dell'archivio. Crea una cartella principale sul dispositivo ed estrai ogni gruppo al suo interno. Confronta i percorsi delle sottocartelle scaricate con quelli in dosya e controlla i nomi numerati per conflitto o gli avvisi `MISSING - <original filename>.txt`. Conserva gli originali nel cloud finché ogni gruppo non si apre e un campione di ogni ramo estratto è leggibile.

## Guide correlate

- [Scaricare una cartella come ZIP](/uploading/download-folder-archive)
- [Risolvere un trasferimento lento](/troubleshooting/slow-transfer)
