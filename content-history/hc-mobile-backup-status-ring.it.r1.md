---
{
  "articleId": "hc-mobile-backup-status-ring",
  "locale": "it",
  "revision": 1,
  "title": "Come leggere l’anello di stato della copia di sicurezza mobile",
  "summary": "Interpreta gli stati della copia di sicurezza mobile: protetti, in attesa, non riusciti, saltati, in pausa e filtrati. Scopri anche come si aggiorna l’anello ogni tre secondi.",
  "category": "files",
  "articleSlug": "mobile-backup-status-ring",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 con apps/mobile/app/(tabs)/backup.tsx, apps/mobile/src/backup/coverage.ts, apps/mobile/src/backup/ui/CoverageRing.tsx, apps/mobile/src/backup/ui/CoverageFigures.tsx, apps/mobile/src/backup/ui/coverageScope.ts, apps/mobile/src/backup/ui/engineStatus.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "anello stato copia di sicurezza mobile",
    "stato copia di sicurezza mobile e widget",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "e65e5cb86aca471fde934751d522110aed4e80959a465dcf1ef0eb64833686fd"
}
---
L’anello della copia di sicurezza misura le foto e i video idonei in base ai filtri correnti. Non misura lo spazio di archiviazione e non si basa solo sulle righe già scansionate nel registro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" alt="Stato della copia di sicurezza mobile: frazione protetta, conteggi degli elementi inclusi e in attesa, errori, elementi troppo grandi, ambito e stati del comando nell’anello." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Stato della copia di sicurezza mobile: leggi prima la frazione protetta e l’ambito, confronta le tre colonne dei conteggi, apri gli elementi non riusciti o troppo grandi e interpreta l’azione e lo stato di pausa dell’anello. <a class="workflow-map-full" href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Se il permesso per la libreria foto consente il conteggio, il testo principale è **_uploaded_ di _total_ protetti**. L’arco rappresenta questa frazione. Durante una copia di sicurezza in corso, i conteggi del registro si aggiornano ogni 3 secondi e il tempo trascorso ogni secondo.

## Passaggi

1. Apri **Copia di sicurezza** e leggi il testo nell’anello prima di interpretarne l’arco.
2. Leggi la riga dell’ambito, ad esempio **Solo foto**, **3 cartelle** o **Dal 17 set 2025**; toccala per modificare il relativo filtro.
3. Confronta **Inclusi**, **In attesa** e **Operazione non riuscita.** sotto l’anello; sotto gli errori può comparire una riga separata **_N_ troppo grandi**.
4. Se la colonna degli errori contiene errori o elementi saltati per dimensione, toccala per aprire **Non riusciti** e vedere nomi e messaggi.
5. Leggi il centro e la didascalia dell’anello: **Avvia la copia di sicurezza**, **Continua**, **Tocca per interrompere**, **Tocca per riprovare** o **Scegli uno spazio di lavoro**.
6. Quando l’anello indica **Protetto**, verifica il completamento in **File** nel cloud; l’anello descrive la copertura della libreria, non indica se un file specifico nel cloud si apre.

### Come vengono calcolati i conteggi

**Inclusi** è il numero di caricamenti nel registro, limitato al numero corrente di elementi idonei nella libreria. **In attesa** si ottiene sottraendo dagli elementi idonei della libreria le righe caricate, saltate per dimensione e con errore. I trasferimenti in coda restano in attesa: così una libreria grande non sembra quasi completa solo perché nel registro è stata inserita una finestra di scansione limitata.

Se il totale della libreria non è disponibile, dosya usa i conteggi del registro: gli elementi caricati corrispondono ai completamenti e sia `pending` sia `queued` contribuiscono a **In attesa**. Un permesso limitato per le foto può quindi rendere il denominatore non disponibile o inferiore al totale della libreria del telefono.

### Stati dell’anello

- **Scansione…** indica che dosya sta individuando i contenuti idonei.
- **Copia di sicurezza in corso** mostra un centro verde attivo; la didascalia può aggiungere velocità, tempo residuo stimato e tempo trascorso.
- **In pausa: in attesa del Wi-Fi**, **Pausa: attesa del caricabatterie** o **In pausa: offline** indicano una pausa che termina automaticamente quando la condizione si risolve.
- **In raffreddamento…** indica che è attiva la regolazione termica; la copia riprende automaticamente.
- **In pausa** nel colore di errore, con **Tocca per riprovare**, indica un errore bloccante, non una sospensione dovuta alle impostazioni.
- **Protetto** compare quando la copia di sicurezza automatica è attiva e non ci sono operazioni bloccanti; **Pronto** compare quando è disattivata.

## Risultato previsto

La frazione protetta corrisponde ai tipi di contenuti, alle cartelle e alla data iniziale scelti. Gli elementi in attesa diminuiscono quando quelli idonei raggiungono un esito definitivo; quelli non riusciti o troppo grandi restano gestibili separatamente. La didascalia indica se un tocco avvia, interrompe, continua o riprova.

## Guide correlate

- [Monitorare la copia di sicurezza mobile](/files/mobile-backup-progress)
- [Risolvere la copia in background in pausa](/troubleshooting/mobile-background-backup)
