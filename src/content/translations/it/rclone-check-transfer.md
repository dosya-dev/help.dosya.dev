---
{
  "articleId": "hc-rclone-check-transfer",
  "locale": "it",
  "revision": 1,
  "title": "Verificare un trasferimento rclone con le somme di controllo",
  "summary": "Confronta i byte scaricati dopo un trasferimento rclone WebDAV, annota i percorsi mancanti o diversi e considera l’uscita corretta del comando come una delle verifiche.",
  "category": "integrations",
  "articleSlug": "rclone-check-transfer",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/help/src/content/articles/rclone-download.md, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/xml.ts e apps/api/src/lib/webdav/methods/get.content-headers.unit.test.ts. I comandi non sono stati eseguiti sullo spazio di archiviazione in produzione.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone verifica trasferimento",
    "flussi avanzati rclone",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b72881067502cf714f3c1a07cbb2bf1ef5bc1b06b1b9930ee8b2a61a5e4e6f69"
}
---
Un riepilogo di copia riuscita non confronta i byte. Per il flusso dosya WebDAV disponibile, usa una destinazione locale separata e `rclone check --download`, affinché il backend generico `other` legga i contenuti senza presumere un hash remoto compatibile.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: conserva entrambi i percorsi, confronta i byte scaricati, registra lo stato delle differenze e verifica un file scaricato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: conserva entrambi i percorsi, confronta i byte scaricati, registra lo stato delle differenze e verifica un file scaricato. <a class="workflow-map-full" href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Salva l’origine e la destinazione esatte del trasferimento completato, incluso se un collegamento remoto ordinario richiede il prefisso `All/` o se uno vincolato espone direttamente la propria cartella.
2. Elenca ricorsivamente entrambe le strutture e conserva i risultati prima della verifica: `rclone lsf ./sample-source --recursive` e `rclone lsf dosya-webdav:All/rclone-checks --recursive`.
3. Esegui un confronto in sola lettura: `rclone check ./sample-source dosya-webdav:All/rclone-checks --download`.
4. Aggiungi `--one-way` solo quando sono previsti file presenti solo nella destinazione e non devono contare come errori. Non usarlo per nascondere i file di origine mancanti nella destinazione.
5. Leggi ogni percorso mancante, diverso o illeggibile, poi acquisisci subito lo stato del processo con `echo $?` o `$LASTEXITCODE` di PowerShell.
6. Verifica un file scaricato prima di rimuovere l’originale locale. Il controllo `--download` rilegge i byte remoti e consuma la quota disponibile.

dosya WebDAV può esporre date, ETag e una proprietà SHA-256 memorizzata, ma il backend generico `other` non garantisce un confronto completo con hash compatibili. Il confronto esplicito tramite download non modifica nessuna delle due strutture.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Riferimento per verificare un trasferimento rclone con somme di controllo: panoramica rclone di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per verificare un trasferimento rclone con somme di controllo: panoramica rclone di dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

La verifica termina correttamente solo quando ogni percorso di origine richiesto ha byte corrispondenti nella destinazione. Gli elementi previsti solo nella destinazione sono ignorati solo se hai scelto `--one-way`; tutte le differenze restano registrate per la correzione.

Gli errori HTTP `401`, `403`, `404`, `423` e `429` sono errori di verifica, non contenuti corrispondenti. Risolvi problemi di credenziali, permessi, percorso, blocco o Retry-After prima di ripetere la verifica.

## Guide correlate

- [Copiare con rclone](/integrations/rclone)
- [Scaricare con rclone](/integrations/rclone-download)
