---
{
  "articleId": "hc-mobile-backup-widget-android",
  "locale": "it",
  "revision": 1,
  "title": "Aggiungere il widget di copia di sicurezza dosya su Android",
  "summary": "Aggiungi il widget Android alla schermata Home e interpreta i formati piccolo e medio, i tempi di aggiornamento, i dati obsoleti, l’avviso di spazio e il comportamento al tocco.",
  "category": "files",
  "articleSlug": "mobile-backup-widget-android",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 con apps/mobile/modules/dosya-backup-status/android/src/main/AndroidManifest.xml, apps/mobile/modules/dosya-backup-status/android/src/main/res/xml/backup_widget_info.xml, apps/mobile/modules/dosya-backup-status/android/src/main/java/dev/dosya/backupstatus/BackupWidgetProvider.kt, apps/mobile/modules/dosya-backup-status/android/src/main/java/dev/dosya/backupstatus/WidgetRenderer.kt, apps/mobile/src/backup/statusBridge.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "widget copia di sicurezza mobile android",
    "stato copia di sicurezza mobile e widget",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "44764af822b2b9e05f5ea6dbf08a6ddc227db2724a17ed26d526a48af9f586c4"
}
---
Il widget Android per la schermata Home si chiama **dosya backup** e può essere ridimensionato in orizzontale o in verticale. Mostra il formato medio quando rileva una larghezza minima di almeno 180 dp; al di sotto di questa soglia mostra il formato piccolo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" alt="Widget Android: dosya backup nel selettore, widget piccolo o medio sulla schermata Home, avvio di una copia per impostare il nome dello spazio di lavoro e verifica nell’app quando nome e spazio di archiviazione possono differire." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procedura per il widget Android: posiziona **dosya backup**, avvia una copia per impostare il nome dello spazio di lavoro, confronta i dati dei formati piccolo e medio e verifica lo spazio corrente nell’app. <a class="workflow-map-full" href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

È un widget Android nativo, disponibile solo in una build di produzione o dev-client che include il modulo `dosya-backup-status`. Expo Go non può caricare questo modulo nativo.

## Passaggi

1. Tieni premuta un’area vuota della schermata Home di Android e apri il selettore **Widgets** del launcher.
2. Trova **dosya backup** sotto dosya e trascinalo sulla schermata Home.
3. Ridimensionalo come scheda piccola o allargalo ad almeno 180 dp per ottenere il formato medio.
4. Apri dosya e accedi. L’app può pubblicare subito un’istantanea, ma il nome dello spazio di lavoro resta vuoto finché non inizia una scansione della copia.
5. Avvia una piccola copia di sicurezza e confronta **Backing up**, l’avanzamento e velocità corrente con la schermata Copia di sicurezza.
6. Tocca il widget per aprire dosya e verificare lo spazio di lavoro attivo e il trasferimento; non basarti solo sul nome nel widget per confermare la destinazione.

### Cosa mostrano i due formati

La scheda piccola mostra **dosya.dev**, un anello che indica lo spazio di archiviazione, **Backing up** o **Protected** e, se disponibile, l’ora dell’ultima esecuzione. La scheda media aggiunge il nome dello spazio di lavoro, **Free**, **Used** e **Progress** con **Speed now** durante la copia oppure **Last backup** con **Last speed** a riposo.

L’anello di archiviazione assume il colore di avviso quando l’utilizzo raggiunge il 90%. Se i dati di archiviazione mancano, appare un trattino al posto della percentuale. Se non esiste un’istantanea, il widget mostra **Open dosya to see your backup**.

### Aggiornamento e dati obsoleti

I cambi di fase, dello spazio di lavoro attivo e del tema, così come il completamento di un’esecuzione vengono inviati subito. Le normali istantanee di avanzamento vengono inviate al massimo ogni 15 secondi. Cambiare spazio modifica la ricerca dei dati di archiviazione, ma non imposta `workspaceName`: il nome viene scritto solo all’avvio di una scansione e mantenuto quando l’esecuzione torna inattiva. Prima della prima esecuzione può essere vuoto; dopo un cambio a motore inattivo può essere obsoleto o non corrispondere all’archiviazione del nuovo spazio attivo. Android considera obsoleta anche un’istantanea non inattiva più vecchia di 3.600 secondi e la mostra come **Protected**, senza affermare che un trasferimento di un’ora prima sia ancora in corso.

Il widget segue il tema chiaro o scuro del telefono usando entrambe le palette del tema dosya attivo. Tocca un punto qualsiasi della scheda per aprire l’app; il widget non ha pulsanti per sospendere o riprovare.

## Risultato previsto

Il widget mostra l’ultima istantanea pubblicata della copia, l’archiviazione dello spazio attivo e dati in tempo reale o dell’ultima esecuzione. Conferma la destinazione in dosya quando il nome mostrato è vuoto o diverso dallo spazio attivo. Il widget si aggiorna dopo eventi significativi dell’app, cambia tema con il sistema e apre dosya quando lo tocchi.

## Guide correlate

- [Monitorare la copia di sicurezza mobile](/files/mobile-backup-progress)
- [Risolvere la copia in background in pausa](/troubleshooting/mobile-background-backup)
