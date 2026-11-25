---
{
  "articleId": "hc-mobile-backup-widget-ios",
  "locale": "it",
  "revision": 1,
  "title": "Aggiungere il widget di copia di sicurezza dosya su iPhone",
  "summary": "Aggiungi il widget su iPhone, scegli una dimensione supportata, consulta i dati in tempo reale e dell’ultima copia e scopri come funzionano aggiornamenti, tema e Live Activity.",
  "category": "files",
  "articleSlug": "mobile-backup-widget-ios",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 con apps/mobile/targets/backup-widget/index.swift, apps/mobile/modules/dosya-backup-status/ios/DosyaBackupStatusModule.swift, apps/mobile/src/backup/statusBridge.ts, apps/mobile/app.config.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "widget copia di sicurezza mobile iOS",
    "stato copia di sicurezza mobile e widget",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "7f3fd9b4919f8994bf21ff14d6f7b583e1e2fe252950340727cfc2ae0ff9b6f8"
}
---
L’estensione iOS di dosya offre **Backup status** nelle dimensioni system-small e system-medium. Lo stesso target offre anche una Live Activity per una copia di sicurezza in corso sulle versioni iOS supportate.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" alt="Widget su iPhone: aggiunta del widget di stato della copia, impostazione del nome dello spazio di lavoro durante una copia e verifica nell’app quando il nome salvato può non corrispondere allo spazio di archiviazione attivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procedura per il widget su iPhone: aggiungi **Backup status**, avvia una copia per impostare il nome dello spazio di lavoro, verifica lo spazio attivo in dosya e controlla la Live Activity durante la copia. <a class="workflow-map-full" href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il widget richiede una build firmata di produzione o sviluppo contenente il target **BackupWidget** e l’App Group condiviso. Non è disponibile in Expo Go.

## Passaggi

1. Tieni premuta la schermata Home di iPhone, scegli **Edit** e **Add Widget**, poi cerca dosya.
2. Scegli **Backup status** e la dimensione piccola o media; non sono previste le dimensioni extra-large e per la schermata di blocco.
3. Apri dosya e accedi. L’app può inizializzare subito l’istantanea condivisa, ma il nome dello spazio di lavoro resta vuoto finché non inizia una scansione della copia.
4. Avvia una piccola copia e confronta lo stato **Backing up** del widget con l’avanzamento mostrato in dosya.
5. Controlla la schermata di blocco o Dynamic Island per vedere la Live Activity, se iOS 16.2 o una versione successiva consente le Live Activities.
6. Completa la copia, riapri il widget e controlla i dati dell’ultima copia, poi apri dosya per verificare lo spazio di lavoro attivo: quando il widget è inattivo, il nome mostrato è quello conservato dall’ultima scansione.

### Dati nei widget piccolo e medio

Il widget piccolo mostra **dosya.dev**, lo spazio libero nell’anello, **Backing up** o **Protected** e l’ora dell’ultima copia. Il widget medio indica lo spazio di lavoro e mostra la percentuale usata, **Free**, **Used** e **Progress** con **Speed now**, oppure **Last backup** con **Last speed**.

Quando lo spazio usato raggiunge il 90%, l’anello e il valore dello spazio libero assumono il colore di avviso. I dati di archiviazione o dell’ultima copia non disponibili appaiono come trattini. Il widget usa le palette chiare e scure del tema dosya attivo, scegliendo quella corrispondente all’aspetto di iPhone.

### Tempi di aggiornamento e Live Activity

dosya chiede a WidgetKit un aggiornamento immediato quando cambiano fase, tema o spazio di lavoro attivo, oppure quando termina una copia. Gli altri aggiornamenti dell’avanzamento sono limitati a uno ogni 15 secondi; la timeline ne programma uno di riserva dopo 30 minuti. I valori di archiviazione provengono dalla query dello spazio attivo, ma `workspaceName` viene impostato solo all’avvio di una scansione e resta invariato quando la copia diventa inattiva. Il nome può essere vuoto prima di una copia o restare precedente dopo un cambio a motore inattivo, mentre i dati di archiviazione si riferiscono allo spazio attivo.

La Live Activity si avvia solo se il numero totale di elementi di una copia è positivo, si aggiorna al massimo ogni 3 secondi salvo cambi di fase e termina quando la copia finisce. iOS può disabilitare le Live Activities: la loro assenza non indica da sola che la copia si sia fermata; verifica nell’app.

## Risultato previsto

Il widget sulla schermata Home mostra l’ultima istantanea condivisa nella dimensione e nel tema scelti. Per verificare lo spazio di lavoro di destinazione attivo, fai riferimento a dosya. Durante una copia in corso supportata, la Live Activity mostra separatamente l’avanzamento; al termine il widget passa ai dati di protezione e dell’ultima copia.

## Guide correlate

- [Monitorare la copia di sicurezza mobile](/files/mobile-backup-progress)
- [Risolvere la copia in background in pausa](/troubleshooting/mobile-background-backup)
