---
{
  "articleId": "hc-download-retry-prepared-archive",
  "locale": "it",
  "revision": 1,
  "title": "Riprovare il download di un archivio dopo un errore",
  "summary": "Ricrea la selezione originale in File e avvia un nuovo download ZIP in streaming dopo un errore dell’archivio: dosya non conserva un’operazione preparata da riaprire prima della scadenza.",
  "category": "uploading",
  "articleSlug": "download-retry-prepared-archive",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente esaminato localmente il 2026-10-15; il comportamento in produzione non è stato provato per questa revisione. Verificato rispetto a: apps/web/src/lib/archive-download.ts; apps/web/src/pages/files.tsx; apps/web/src/pages/files.download.test.tsx; apps/api/src/pages/api/files/download-archive.ts.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "riprovare download archivio preparato",
    "preparazione e verifica download",
    "assistenza dosya",
    "caricamento file"
  ],
  "sourceRevision": 5,
  "sourceHash": "81b69200ece67f48f7fa7378ef7706ddb483fb6fc28828304fb1674e0b63977c"
}
---
dosya trasmette gli ZIP direttamente al browser. Non esiste un’operazione di preparazione salvata, una pagina di completamento riutilizzabile o un timer di scadenza dell’archivio. Se la scheda mostra un errore o il trasferimento nel browser non riesce, torna alla vista File corrente e invia la selezione corrente.

Le selezioni con più di 300 ID vengono suddivise in parti di massimo 300 ID. Una singola azione può avviare al massimo 20 download ZIP. Gli ID delle cartelle e quelli dei file vengono suddivisi separatamente, quindi il numero effettivo di parti può essere superiore al totale degli ID diviso per 300.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi per riprovare il download dell’archivio: errore annotato, selezione corrente ridotta, avvio automatico delle parti fino a 11,6 secondi e verifica dell’errore basata solo sui conteggi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Avvia un nuovo streaming da una selezione più piccola, lascia terminare la sequenza automatica e confronta i contenuti ZIP: il resoconto dell’errore indica solo i conteggi, non i gruppi. <a class="workflow-map-full" href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Chiudi la scheda di errore o annulla il trasferimento non riuscito nel browser, ma annota la risposta esatta prima di riprovare.
2. Torna in **File** e riapri la cartella originale, così la selezione riflette gli elementi ancora esistenti e visibili al tuo ruolo.
3. Scegli di nuovo le righe originali; se la risposta precedente indicava il limite di 10.000 elementi o 5 GiB, dividi il contenuto in cartelle o lotti più piccoli.
4. Scegli **Scarica ZIP** una volta. Se dosya rifiuta più di 20 download nel browser, scegli meno ID e ripeti dopo il completamento del lotto ridotto.
5. Se la selezione è suddivisa, lascia che il browser esegua la sequenza automatica: le parti iniziano a distanza di 400 millisecondi e il frame nascosto finale termina quattro secondi dopo il proprio avvio. Servono `(N - 1) × 400 ms + 4 s`, o circa 11,6 secondi per un massimo di 20 parti.
6. Controlla l’elenco dei download del browser, apri ogni ZIP completato e confronta il contenuto con la selezione. Se una parte non riesce, dosya riporta solo i conteggi; riprova con un sottoinsieme noto e più piccolo per identificare cosa manca.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Barra della selezione in File di dosya con due elementi e il pulsante Download ZIP per avviare un nuovo streaming dell'archivio." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Ricrea la selezione in File e usa <strong>Download ZIP</strong>; un precedente trasferimento del browser non è un'operazione di archivio dosya salvata. <a href="/screenshots/download-multi-select-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Ogni parte accettata appare come nuovo download del browser. Per una sola parte, la notifica indica **Il browser sta preparando il tuo ZIP.** Per più parti, indica **Too many items for one file - arriving as N ZIPs.**

**That selection would need N separate downloads, and 20 is the most one action will start** indica che il client ha rifiutato la richiesta: riduci le righe selezionate. **X of N downloads started** significa che una o più parti dell’archivio hanno mostrato un errore invece di diventare download, ma il resoconto non identifica il gruppo o gli ID originali coinvolti. Confronta il contenuto degli ZIP completati con la selezione originale oppure riprova con lotti noti più piccoli. Ricominciare può produrre un altro ZIP completo: rimuovi i duplicati locali solo dopo averli aperti e confrontati.

## Guide correlate

- [Avviare un nuovo download da File](/uploading/download-files)
- [Verificare un archivio ZIP dosya scaricato](/uploading/verify-downloaded-archive)
