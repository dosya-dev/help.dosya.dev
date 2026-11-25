---
{
  "articleId": "hc-zapier-retry-without-duplicates",
  "locale": "it",
  "revision": 1,
  "title": "Riprovare uno Zap senza effetti duplicati",
  "summary": "Controlla dosya dopo un errore Zapier dall’esito incerto, riconosci i tentativi di caricamento idempotenti ed evita di ripetere azioni che possono creare link duplicati.",
  "category": "integrations",
  "articleSlug": "zapier-retry-without-duplicates",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-23, incluso il limite di caricamento diretto di 50 MiB (52.428.800 byte), rispetto a apps/zapier/src/lib/files.js, apps/zapier/src/creates/upload-file.js, apps/zapier/src/creates/create-share-link.js, apps/api/src/pages/api/upload/file.ts, apps/zapier/test/acceptance.dedupe.test.js. Il comportamento in produzione per “Retry a Zap without duplicate side effects” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "zapier riprovare senza duplicati",
    "affidabilità dei flussi Zapier",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "7389457efea6e524489fc92d3ca74412a09edc37ec5a86d98c8b388f00fc3f71"
}
---
Un’attività Zapier non riuscita non significa sempre che dosya abbia rifiutato la scrittura. Se la rete si interrompe dopo l’accettazione, ripetere può duplicare un’azione non idempotente. La scelta sicura dipende dall’operazione dosya specifica.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la registrazione dell’errore, la ricerca di un risultato esistente, la ripetizione dello stesso caricamento idempotente e la prevenzione di link duplicati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano la registrazione dell’errore, la ricerca di un risultato esistente, la ripetizione dello stesso caricamento idempotente e la prevenzione di link duplicati. <a class="workflow-map-full" href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri l’esecuzione non riuscita e registra ID dell’esecuzione, passaggio dosya, file di input o ID di destinazione, ora, stato ed errore oscurato. Non riprovare ancora l’intero Zap.
2. Controlla lo spazio di lavoro di destinazione per il risultato atteso. Confronta ID stabile del file, nome, cartella di destinazione o URL di condivisione restituito, non solo il nome, nell’intervallo dell’esecuzione non riuscita.
3. Per **Upload File**, la ripetizione della stessa esecuzione Zap è protetta da un UUID deterministico `Idempotency-Key`; il percorso di caricamento in un’unica richiesta recupera lo stesso risultato senza creare un’altra versione.
4. Non applicare questa garanzia a una nuova esecuzione Zap o a **Create Share Link**. La creazione della condivisione non ha una protezione di idempotenza equivalente per l’esecuzione Zap, quindi una prima richiesta dall’esito incerto potrebbe aver già creato un link attivo.
5. Se il risultato esiste già, prosegui con il suo ID o URL registrato invece di ripetere la creazione. Se non esiste e l’errore dimostra il rifiuto, riprova solo il passaggio non riuscito.
6. Dopo il recupero, verifica un solo elemento previsto e controlla che non ci siano extra. Revoca ogni link di condivisione indesiderato; non eliminare un file duplicato prima di verificare che nessun passaggio successivo usi il suo ID.

L’azione diretta **Upload File** è limitata a 50 MiB (52.428.800 byte); input più grandi falliscono indicando di usare **Upload File From URL**. Un rifiuto per dimensione è definitivo e correggibile in sicurezza; un tempo scaduto dopo una scrittura resta ambiguo.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Riferimento per riprovare uno Zap senza effetti duplicati: panoramica dell’integrazione Zapier di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per riprovare uno Zap senza effetti duplicati: panoramica dell’integrazione Zapier di dosya. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Il flusso recuperato produce un solo effetto previsto. I tentativi Upload File della stessa esecuzione riusano la chiave di idempotenza; creazioni di condivisioni incerte e scritture di nuove esecuzioni vengono controllate in dosya prima di ripeterle manualmente.

## Guide correlate

- [Collegare dosya a Zapier](/integrations/zapier)
- [Risolvere i problemi di Zapier](/troubleshooting/zapier)
